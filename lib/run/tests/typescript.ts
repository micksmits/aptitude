import "server-only"

import type { TestResult } from "@/lib/run/tests/types"

const marker = "@@aptitude-check "

/**
 * Goes behind the learner's code, so checks can use everything in it. Each
 * check can use `assert`, which is Node's strict one.
 */
export function getTypeScriptTests(tests: string[]) {
  const functions = tests.map((code) => `async () => {\n${code}\n}`)
  return `
;await (async () => {
  const { default: assert } = await import("node:assert/strict")
  const { inspect: __inspect } = await import("node:util")
  const { writeSync: __write } = await import("node:fs")
  const __checks = [${functions.join(",\n")}]
  for (const [__index, __check] of __checks.entries()) {
    const __result = { index: __index, passed: true, message: undefined }
    try {
      await __check()
    } catch (__error) {
      __result.passed = false
      const __show = (value) => __inspect(value, { depth: 6, breakLength: 60 })
      __result.message =
        __error?.code === "ERR_ASSERTION" && __error.generatedMessage && __error.operator !== "=="
          ? "Got:      " + __show(__error.actual) + "\\nExpected: " + __show(__error.expected)
          : __error?.code === "ERR_ASSERTION" && __error.generatedMessage
            ? undefined
            : String(__error?.message ?? __error)
    }
    __write(1, "\\n${marker}" + JSON.stringify(__result) + "\\n")
  }
})()
`
}

export function parseTypeScriptTests(
  output: string,
  count: number
): TestResult[] {
  const results = new Map<number, TestResult>()
  for (const line of output.split("\n")) {
    if (!line.startsWith(marker)) continue
    const { index, passed, message } = JSON.parse(line.slice(marker.length))
    results.set(index, { passed, message })
  }
  return Array.from(
    { length: count },
    (_, index) => results.get(index) ?? { passed: false }
  )
}
