import "server-only"

import { execFile, spawn } from "node:child_process"
import path from "node:path"
import { promisify } from "node:util"

const exec = promisify(execFile)
const profiles = path.join(process.cwd(), "lib/run/profiles")

export type SandboxOptions = {
  profile: "compile" | "run"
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

/** Runs a command under macOS's sandbox-exec, with limits. */
export function runInSandbox({
  profile,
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

    const child = spawn(
      "/bin/sh",
      [
        "-c",
        `${limits}; exec "$@"`,
        "sh",
        "/usr/bin/sandbox-exec",
        ...["-D", `WORK=${work}`],
        ...["-D", `CACHE=${cache}`],
        ...["-D", `TOOLCHAIN=${toolchain}`],
        ...["-D", `BIN=${command[0]}`],
        ...["-f", path.join(profiles, `${profile}.sb`)],
        ...command,
      ],
      {
        cwd: work,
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
      const used = await groupMemoryMb(child.pid).catch(() => 0)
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
    child.on("close", (exitCode) => {
      cleanUp()
      resolve({
        exitCode,
        output: Buffer.concat(chunks).toString("utf8"),
        stopped,
      })
    })
  })
}
