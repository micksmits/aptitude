import "server-only"

import { mkdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import type { Checks } from "@/lib/roadmaps/types"
import { RunError, runners, sandbox } from "@/lib/run/languages"
import type { TestResult } from "@/lib/run/rust-tests"
import { runInSandbox } from "@/lib/run/sandbox"
import type { Check, RunResult } from "@/lib/run/types"
import { languages, type Language } from "@/lib/tracks"

// Each language reuses one folder, because compilers cache by path. So runs
// wait for each other: the tutor can run code while the learner does too. It's
// global, because Next.js can load this file separately for each API route.
const shared = globalThis as typeof globalThis & {
  runQueue?: Map<Language, Promise<unknown>>
}
const queue = (shared.runQueue ??= new Map())

type Run = RunResult & { tests?: TestResult[] }

function enqueue(
  language: Language,
  code: string,
  signal: AbortSignal,
  tests?: string[]
): Promise<Run> {
  const previous = queue.get(language) ?? Promise.resolve()
  const run = previous.then(() => execute(language, code, signal, tests))
  queue.set(
    language,
    run.catch(() => {})
  )
  return run
}

export function runCode(
  language: Language,
  code: string,
  signal: AbortSignal
): Promise<RunResult> {
  return enqueue(language, code, signal)
}

/** Runs the program, and if that goes well also the checks of a challenge. */
export async function runChallenge(
  language: Language,
  code: string,
  { output, tests = [] }: Checks,
  signal: AbortSignal
): Promise<RunResult> {
  const program = await runCode(language, code, signal)
  if (program.status !== "success") return program

  const checks: Check[] = []
  if (output !== undefined) {
    const passed = program.output.trim() === output.trim()
    checks.push({
      label: "Prints the right text",
      passed,
      message: passed ? undefined : `Expected:\n${output}`,
    })
  }
  if (tests.length === 0) return { ...program, checks }

  const testCodes = tests.map(({ code }) => code)
  const run = await enqueue(language, code, signal, testCodes)
  const problem =
    run.status === "compile-error"
      ? `The checks don't fit your code. Did a function change?\n${run.output}`
      : run.status === "stopped"
        ? run.message
        : undefined
  tests.forEach(({ label }, index) => {
    const result = run.tests?.[index] ?? { passed: false }
    checks.push({
      label,
      ...result,
      // The same for every check, so only show it once.
      message: result.message ?? (index === 0 ? problem : undefined),
    })
  })
  return {
    ...program,
    checks,
    durationMs: program.durationMs + run.durationMs,
  }
}

async function execute(
  language: Language,
  code: string,
  signal: AbortSignal,
  tests?: string[]
): Promise<Run> {
  const start = performance.now()
  const work = path.join(sandbox, language, "work")
  const cache = path.join(sandbox, language, "cache")
  const runner = await runners[language]({ work, cache, tests })

  if (tests && !runner.parseTests) {
    throw new RunError("This language can't check challenges yet.")
  }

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

  const finish = (
    status: RunResult["status"],
    output: string,
    message?: string
  ): Run => ({
    status,
    tests: tests && runner.parseTests?.(output, tests.length),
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
