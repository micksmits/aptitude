import "server-only"

import type { TestResult } from "@/lib/run/tests/types"

/** In the same namespace, so checks can use everything in the learner's file. */
export function getBloodTests(tests: string[]) {
  const blocks = tests.map(
    (code, index) => `test "check ${index}" {\n    ${code}\n}\n`
  )
  return `namespace lab\n\n${blocks.join("\n")}`
}

type Report = {
  choices?: {
    name: string
    refusal?: string
    observation?: { stop: string; detail: string } | null
  }[]
}

/** Reads the report of `blood test --json`. */
export function parseBloodTests(output: string, count: number): TestResult[] {
  let report: Report = {}
  for (const line of output.split("\n")) {
    if (!line.startsWith('{"route"')) continue
    try {
      report = JSON.parse(line)
    } catch {
      // It was cut off, so the checks count as failed.
    }
  }
  return Array.from({ length: count }, (_, index) => {
    const name = `lab.check ${index}`
    const choice = report.choices?.find((choice) => choice.name === name)
    const observation = choice?.observation
    if (observation?.stop === "Complete") return { passed: true }
    if (choice?.refusal) {
      const message = `This check doesn't fit your code. Did a function change?\n${choice.refusal}`
      return { passed: false, message }
    }
    const message = observation?.detail
      .replace(/^backtrace:[\s\S]*/m, "")
      .replace(/^blood failure: assert failed in [^\n]*\n?/, "")
      .replace(/^blood (?:trap|failure): /, "")
      .replace(/ in lab:lab\.check \d+ at [\w.]+:\d+/, "")
      .replace(
        /^test lab\.check \d+ returned error ([\w.]+).*/,
        "It failed with $1"
      )
      .replace(
        /^([\s\S]*?) != ([\s\S]*)$/,
        (_, got: string, expected: string) =>
          // Text of several lines starts on its own line.
          `${got}${expected}`.trim().includes("\n")
            ? `Got:\n${got.trim()}\nExpected:\n${expected.trim()}`
            : `Got:      ${got}\nExpected: ${expected}`
      )
      .trim()
    return { passed: false, message: message || undefined }
  })
}
