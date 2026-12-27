import "server-only"

import { mkdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import { runners, sandbox } from "@/lib/run/languages"
import { runInSandbox } from "@/lib/run/sandbox"
import type { RunResult } from "@/lib/run/types"
import { languages, type Language } from "@/lib/tracks"

// Each language reuses one folder, because compilers cache by path. So runs
// wait for each other: the tutor can run code while the learner does too. It's
// global, because Next.js can load this file separately for each API route.
const shared = globalThis as typeof globalThis & {
  runQueue?: Map<Language, Promise<unknown>>
}
const queue = (shared.runQueue ??= new Map())

export function runCode(
  language: Language,
  code: string,
  signal: AbortSignal
): Promise<RunResult> {
  const previous = queue.get(language) ?? Promise.resolve()
  const run = previous.then(() => execute(language, code, signal))
  queue.set(
    language,
    run.catch(() => {})
  )
  return run
}

async function execute(
  language: Language,
  code: string,
  signal: AbortSignal
): Promise<RunResult> {
  const start = performance.now()
  const work = path.join(sandbox, language, "work")
  const cache = path.join(sandbox, language, "cache")
  const runner = await runners[language]({ work, cache })

  await rm(work, { recursive: true, force: true })
  await mkdir(work, { recursive: true })
  await mkdir(cache, { recursive: true })
  const files = { ...runner.files, [languages[language].fileName]: code }
  for (const [name, content] of Object.entries(files)) {
    await writeFile(path.join(work, name), content)
  }

  const finish = (
    status: RunResult["status"],
    output: string,
    message?: string
  ): RunResult => ({
    status,
    output: (runner.clean?.(output) ?? output)
      .replaceAll(`file://${work}/`, "")
      .replaceAll(`${work}/`, ""),
    message,
    durationMs: Math.round(performance.now() - start),
  })

  if (runner.compile) {
    const compiled = await runInSandbox({
      profile: "compile",
      ...runner.compile,
      work,
      cache,
      timeoutMs: 60_000,
      memoryMb: 4096,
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

  const ran = await runInSandbox({
    profile: "run",
    ...runner.run,
    work,
    cache,
    timeoutMs: 10_000,
    memoryMb: 512,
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
