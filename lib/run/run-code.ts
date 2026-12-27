import "server-only"

import type { Checks } from "@/lib/roadmaps/types"
import { execute, type Run } from "@/lib/run/execute"
import { executeRemotely, hasRunner } from "@/lib/run/remote"
import type { Check, RunResult } from "@/lib/run/types"
import type { Language } from "@/lib/tracks"

// Each language reuses one folder, because compilers cache by path. So runs
// wait for each other: the tutor can run code while the learner does too. It's
// global, because Next.js can load this file separately for each API route.
const shared = globalThis as typeof globalThis & {
  runQueue?: Map<Language, Promise<unknown>>
}
const queue = (shared.runQueue ??= new Map())

function enqueue(
  language: Language,
  code: string,
  signal: AbortSignal,
  tests?: string[]
): Promise<Run> {
  const previous = queue.get(language) ?? Promise.resolve()
  const run = previous.then(() =>
    hasRunner
      ? executeRemotely(language, code, signal, tests)
      : execute(language, code, signal, tests)
  )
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
  const firstFailed = run.tests?.findIndex(({ passed }) => !passed) ?? 0
  tests.forEach(({ label }, index) => {
    const result = run.tests?.[index] ?? { passed: false }
    checks.push({
      label,
      ...result,
      // The same for every check, so only show it once.
      message: result.message ?? (index === firstFailed ? problem : undefined),
    })
  })
  return {
    ...program,
    checks,
    durationMs: program.durationMs + run.durationMs,
  }
}
