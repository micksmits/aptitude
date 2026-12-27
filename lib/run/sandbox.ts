import "server-only"

import { execFile, spawn } from "node:child_process"
import { readdir, readFile, stat } from "node:fs/promises"
import path from "node:path"
import { promisify } from "node:util"

import type { Language } from "@/lib/tracks"

const exec = promisify(execFile)
const profiles = path.join(process.cwd(), "lib/run/profiles")

/** Only in the container. On a Mac, everything runs as you. */
const isContainer = process.platform === "linux"

/**
 * In the container, every language has a user for its compiler and one for the
 * learner's programs. So a program can't touch the compiler's cache, and
 * stopping it is a matter of ending everything that user runs.
 */
export function getUsers(language: Language) {
  if (!isContainer) return
  const index = ["rust", "go", "blood", "typescript"].indexOf(language)
  return { compiler: 2000 + index, program: 3000 + index }
}

export async function giveTo(user: number | undefined, ...folders: string[]) {
  if (user === undefined) return
  for (const folder of folders) {
    if ((await stat(folder)).uid !== user) {
      await exec("/bin/chown", ["-R", `${user}:${user}`, folder])
    }
    await exec("/bin/chmod", ["700", folder])
  }
}

async function findProcesses(user: number) {
  const ids = (await readdir("/proc")).filter((name) => /^\d+$/.test(name))
  const owned = await Promise.all(
    ids.map(async (id) => {
      const info = await stat(`/proc/${id}`).catch(() => null)
      return info?.uid === user ? [Number(id)] : []
    })
  )
  return owned.flat()
}

/** Also ends processes that left their process group. */
async function endProcesses(user: number) {
  for (let round = 0; round < 20; round++) {
    const ids = await findProcesses(user)
    if (ids.length === 0) return
    for (const id of ids) {
      try {
        process.kill(id, "SIGKILL")
      } catch {
        // It already ended.
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
}

async function userMemoryMb(user: number) {
  let kb = 0
  for (const id of await findProcesses(user)) {
    const status = await readFile(`/proc/${id}/status`, "utf8").catch(() => "")
    kb += Number(/^VmRSS:\s+(\d+)/m.exec(status)?.[1] ?? 0)
  }
  return kb / 1024
}

export type SandboxOptions = {
  profile: "compile" | "run"
  /** Who runs it, in the container. */
  user?: number
  command: [string, ...string[]]
  /** The only folder the process can write to, besides the cache. */
  work: string
  cache: string
  toolchain: string
  env?: Record<string, string>
  timeoutMs: number
  memoryMb: number
  outputBytes: number
  signal: AbortSignal
}

export type SandboxResult = {
  exitCode: number | null
  output: string
  /** Set when a limit or the learner ended the process. */
  stopped?: string
}

/** Memory used by a process group. macOS has no hard limit for this. */
async function groupMemoryMb(group: number) {
  const { stdout } = await exec("/bin/ps", ["-axo", "pgid=,rss="])
  let kb = 0
  for (const line of stdout.split("\n")) {
    const [pgid, rss] = line.trim().split(/\s+/).map(Number)
    if (pgid === group) kb += rss
  }
  return kb / 1024
}

/**
 * Runs a command with limits. On a Mac, sandbox-exec keeps it away from the
 * network and your files. In the container there is nothing to keep it away
 * from: that has no network, no secrets, and only its own user's files.
 */
export function runInSandbox({
  profile,
  user,
  command,
  work,
  cache,
  toolchain,
  env,
  timeoutMs,
  memoryMb,
  outputBytes,
  signal,
}: SandboxOptions): Promise<SandboxResult> {
  return new Promise((resolve, reject) => {
    // ulimit is a second line of defense: CPU seconds, and for programs also
    // the size of files they write (in blocks of 512 bytes).
    const limits = [
      `ulimit -t ${Math.ceil(timeoutMs / 1000) * 8}`,
      profile === "run" ? "ulimit -f 20480" : "",
    ]
      .filter(Boolean)
      .join("; ")

    const jail = [
      "/usr/bin/sandbox-exec",
      ...["-D", `WORK=${work}`],
      ...["-D", `CACHE=${cache}`],
      ...["-D", `TOOLCHAIN=${toolchain}`],
      ...["-D", `BIN=${command[0]}`],
      ...["-f", path.join(profiles, `${profile}.sb`)],
    ]
    if (isContainer && user === undefined) {
      throw new Error("Code needs its own user in the container.")
    }

    const child = spawn(
      "/bin/sh",
      [
        "-c",
        `${limits}; exec "$@"`,
        "sh",
        ...(isContainer ? [] : jail),
        ...command,
      ],
      {
        cwd: work,
        ...(user !== undefined && { uid: user, gid: user }),
        // Its own process group, so stopping it also stops its children.
        detached: true,
        stdio: ["ignore", "pipe", "pipe"],
        // Never the app's own environment: that can hold secrets.
        env: {
          NODE_ENV: process.env.NODE_ENV,
          PATH: "/usr/bin:/bin",
          HOME: work,
          TMPDIR: work,
          NO_COLOR: "1",
          ...env,
        },
      }
    )

    const chunks: Buffer[] = []
    let size = 0
    let stopped: string | undefined

    function stop(reason: string) {
      if (stopped !== undefined || child.pid === undefined) return
      stopped = reason
      try {
        process.kill(-child.pid, "SIGKILL")
      } catch {
        // It already ended.
      }
      if (user !== undefined) void endProcesses(user)
    }

    function collect(chunk: Buffer) {
      const room = outputBytes - size
      if (room > 0) chunks.push(chunk.subarray(0, room))
      size += chunk.length
      if (size > outputBytes) stop("Stopped: it printed too much output.")
    }

    const onAbort = () => stop("Stopped.")
    const timeout = setTimeout(
      () => stop(`Stopped: it took longer than ${timeoutMs / 1000} seconds.`),
      timeoutMs
    )
    const memory = setInterval(async () => {
      if (child.pid === undefined) return
      const used = await (
        user === undefined ? groupMemoryMb(child.pid) : userMemoryMb(user)
      ).catch(() => 0)
      if (used > memoryMb) {
        stop(`Stopped: it used more than ${memoryMb} MB of memory.`)
      }
    }, 150)

    function cleanUp() {
      clearTimeout(timeout)
      clearInterval(memory)
      signal.removeEventListener("abort", onAbort)
    }

    signal.addEventListener("abort", onAbort)
    if (signal.aborted) onAbort()

    child.stdout.on("data", collect)
    child.stderr.on("data", collect)
    child.on("error", (error) => {
      cleanUp()
      reject(error)
    })
    child.on("close", async (exitCode) => {
      cleanUp()
      if (user !== undefined) await endProcesses(user).catch(() => {})
      resolve({
        exitCode,
        output: Buffer.concat(chunks).toString("utf8"),
        stopped,
      })
    })
  })
}
