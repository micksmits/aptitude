import "server-only"

export type TestResult = { passed: boolean; message?: string }

/** The learner's file stays the main one, so line numbers don't change. */
export const rustTestSuffix = "\n#[cfg(test)]\nmod tests;\n"

export function getRustTests(tests: string[]) {
  const functions = tests.map(
    (code, index) => `#[test]\nfn test_${index}() {\n    ${code}\n}\n`
  )
  return `use super::*;\n\n${functions.join("\n")}`
}

/** Reads what Rust's test runner printed. */
export function parseRustTests(output: string, count: number): TestResult[] {
  return Array.from({ length: count }, (_, index) => {
    const name = `tests::test_${index}`
    if (output.includes(`test ${name} ... ok`)) return { passed: true }
    const [, details = ""] = output.split(`---- ${name} stdout ----\n`)
    const message = /panicked at [^\n]*:\n([\s\S]*?)(?:\nnote: |\n\n|$)/
      .exec(details)?.[1]
      .replace(/^assertion `left == right` failed(: )?/, "")
      .replace(/^ +left: /m, "Got:      ")
      .replace(/^ +right: /m, "Expected: ")
      .trim()
    return { passed: false, message }
  })
}
