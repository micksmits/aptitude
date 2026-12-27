import "server-only"

import { mkdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import { getUsers, giveTo, runInSandbox } from "@/lib/run/sandbox"
import { runners, sandbox } from "@/lib/run/languages"
import type { TestResult } from "@/lib/run/tests/types"
import type { RunResult } from "@/lib/run/types"
import { languages, type Language } from "@/lib/tracks"

export type Run = RunResult & { tests?: TestResult[] }

// Compilers can need a lot, but the container for running code has 1.5 GB.
const COMPILER_MEMORY_MB = process.platform === "linux" ? 1200 : 4096

/** Compiles and runs a program on this machine, or in this container. */
export async function execute(
  language: Language,
  code: string,
  signal: AbortSignal,
  tests?: string[]
): Promise<Run> {
  const start = performance.now()
  const folder = path.join(process.env.APTITUDE_RUN_DIR ?? sandbox, language)
  const work = path.join(folder, "work")
  const cache = path.join(folder, "cache")
  const runner = await runners[language]({ work, cache, tests })

  await rm(work, { recursive: true, force: true })
  await mkdir(work, { recursive: true })
  await mkdir(cache, { recursive: true })
  const files = {
    ...runner.files,
    [languages[language].fileName]: code + (runner.suffix ?? ""),
  }
  for (const [name, content] of Object.entries(files)) {
    await writeFile(path.join(work, name), content)
  }
  const users = getUsers(language)
  await giveTo(users?.compiler, work, cache)

  const finish = (
    status: RunResult["status"],
    output: string,
    message?: string
  ): Run => ({
    status,
    tests: tests && runner.parseTests(output, tests.length),
    output: (runner.clean?.(output) ?? output)
      .replaceAll(`file://${work}/`, "")
      .replaceAll(`${work}/`, ""),
    message,
    durationMs: Math.round(performance.now() - start),
  })

  if (runner.compile) {
    const compiled = await runInSandbox({
      profile: "compile",
      user: users?.compiler,
      ...runner.compile,
      work,
      cache,
      timeoutMs: 60_000,
      memoryMb: COMPILER_MEMORY_MB,
      outputBytes: 64 * 1024,
      signal,
    })
    if (compiled.stopped) {
      return finish("stopped", compiled.output, compiled.stopped)
    }
    if (compiled.exitCode !== 0) {
      return finish("compile-error", compiled.output)
    }
  }

  const { compiles, ...run } = runner.run
  if (!compiles) await giveTo(users?.program, work)
  const ran = await runInSandbox({
    profile: compiles ? "compile" : "run",
    user: compiles ? users?.compiler : users?.program,
    ...run,
    work,
    cache,
    timeoutMs: compiles ? 60_000 : 10_000,
    memoryMb: compiles ? COMPILER_MEMORY_MB : 512,
    outputBytes: 64 * 1024,
    signal,
  })
  if (ran.stopped) return finish("stopped", ran.output, ran.stopped)
  if (ran.exitCode !== 0) {
    return finish(
      "runtime-error",
      ran.output,
      ran.exitCode === null
        ? "The program crashed."
        : `The program ended with exit code ${ran.exitCode}.`
    )
  }
  return finish("success", ran.output)
}
