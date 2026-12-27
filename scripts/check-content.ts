/**
 * Runs all the code in the roadmaps: lessons have to compile (or not, if they
 * say so), solutions have to pass, and starting code shouldn't pass yet.
 *
 * Checks everything, or only some of it: check:content rust go/errors
 * With --print it also shows what every lesson step prints.
 */
import { mkdtemp, realpath, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"

import { roadmaps } from "@/lib/roadmaps"
import type { Item } from "@/lib/roadmaps/types"
import { runChallenge, runCode } from "@/lib/run/run-code"
import { tracks, type Language } from "@/lib/tracks"

const { signal } = new AbortController()
const args = process.argv.slice(2)
const print = args.includes("--print")
const only = args.filter((arg) => !arg.startsWith("--"))

// Its own folder, so this can run next to the app and next to itself. The
// sandbox needs the real path, and macOS has a link in it.
const folder = await realpath(
  await mkdtemp(path.join(tmpdir(), "aptitude-check-"))
)
process.env.APTITUDE_RUN_DIR = folder

async function findProblems(language: Language, item: Item) {
  const problems: string[] = []

  if (item.kind === "lesson") {
    for (const [index, { code, fails, focus }] of item.steps.entries()) {
      const { status, output } = await runCode(language, code, signal)
      if (status !== (fails ? "compile-error" : "success")) {
        problems.push(`Step ${index + 1}: ${status}\n${output}`)
      }
      if (print) console.log(`--- ${item.slug}, step ${index + 1}\n${output}`)
      if (focus?.some((line) => !code.split("\n")[line - 1]?.trim())) {
        problems.push(`Step ${index + 1}: focuses on an empty line`)
      }
    }
    return problems
  }

  const { starter, solution, checks } = item
  const solved = await runChallenge(language, solution, checks, signal)
  if (!solved.checks?.length || solved.checks.some(({ passed }) => !passed)) {
    problems.push(`Solution: ${JSON.stringify(solved, null, 2)}`)
  }
  if (print) console.log(`--- ${item.slug}, solution\n${solved.output}`)
  const started = await runChallenge(language, starter, checks, signal)
  if (print) {
    const failures = started.checks?.map(({ passed, message }) =>
      passed ? "passed" : (message ?? "failed without a message")
    )
    console.log(`--- ${item.slug}, start\n${started.output}`, failures ?? "")
  }
  if (started.checks?.every(({ passed }) => passed)) {
    problems.push("The starting code already passes")
  }
  return problems
}

let failed = false
for (const { slug, language } of tracks) {
  for (const topic of roadmaps[slug] ?? []) {
    if (
      only.length > 0 &&
      !only.some((name) => name === slug || name === `${slug}/${topic.slug}`)
    ) {
      continue
    }
    for (const item of topic.items) {
      const problems = await findProblems(language, item)
      if (problems.length > 0) failed = true
      console.log(
        `${problems.length > 0 ? "✗" : "✓"} ${slug} / ${topic.title} / ${item.title}`
      )
      for (const problem of problems) console.log(problem)
    }
  }
}
await rm(folder, { recursive: true, force: true })
process.exit(failed ? 1 : 0)
