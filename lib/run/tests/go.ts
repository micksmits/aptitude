import "server-only"

import type { TestResult } from "@/lib/run/tests/types"

/** Packages that checks can use without importing them. */
const packages: Record<string, string> = {
  bytes: "bytes",
  cmp: "cmp",
  context: "context",
  errors: "errors",
  fmt: "fmt",
  io: "io",
  iter: "iter",
  json: "encoding/json",
  maps: "maps",
  math: "math",
  runtime: "runtime",
  slices: "slices",
  sort: "sort",
  strconv: "strconv",
  strings: "strings",
  sync: "sync",
  atomic: "sync/atomic",
  time: "time",
}

const helpers = `package main

import (
	"fmt"
	"reflect"
	"strings"
	"testing"
)

func describeValue(value any) string {
	switch value := value.(type) {
	case string, []string:
		return fmt.Sprintf("%q", value)
	case error:
		return value.Error()
	}
	return strings.ReplaceAll(fmt.Sprintf("%+v", value), "main.", "")
}

func expectEqual(t *testing.T, got, want any) {
	t.Helper()
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("Got:      %s\\nExpected: %s", describeValue(got), describeValue(want))
	}
}

func expect(t *testing.T, ok bool, message string) {
	t.Helper()
	if !ok {
		t.Fatal(message)
	}
}

func catchPanic(t *testing.T) {
	if problem := recover(); problem != nil {
		t.Fatalf("Panic: %v", problem)
	}
}
`

/** Each check gets `t`, and can use `expectEqual` and `expect`. */
export function getGoTests(tests: string[]) {
  const code = tests.join("\n")
  const imports = Object.entries(packages)
    .filter(([name]) => new RegExp(`\\b${name}\\.[A-Z]`).test(code))
    .map(([, path]) => `\t"${path}"\n`)
  const functions = tests.map(
    (code, index) =>
      `func TestCheck${index}(t *testing.T) {\n\tdefer catchPanic(t)\n\t${code}\n}\n`
  )
  return {
    "helpers_test.go": helpers,
    "checks_test.go": `package main\n\nimport (\n\t"testing"\n${imports.join("")})\n\n${functions.join("\n")}`,
  }
}

/** Reads what Go's test runner printed. */
export function parseGoTests(output: string, count: number): TestResult[] {
  return Array.from({ length: count }, (_, index) => {
    const name = `TestCheck${index}`
    if (new RegExp(`^\\s*--- PASS: ${name} `, "m").test(output)) {
      return { passed: true }
    }
    // Go prints the messages between the start and the result of a test.
    const [, details = ""] = output.split(`=== RUN   ${name}\n`)
    const [own] = details.split(/^=== RUN /m)
    const message = /_test\.go:\d+: ([\s\S]*?)(?:\n--- FAIL|$)/
      .exec(own)?.[1]
      .replace(/^ {4,8}/gm, "")
      .trim()
    const crash = /^(?:panic|fatal error): (.*)$/m.exec(own)?.[1]
    return { passed: false, message: message ?? crash }
  })
}
