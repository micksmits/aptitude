/**
 * Runs all the code in the roadmaps: lessons have to compile (or not, if they
 * say so), solutions have to pass, and starting code shouldn't pass yet.
 */
import { roadmaps } from "@/lib/roadmaps"
import type { Item } from "@/lib/roadmaps/types"
import { runChallenge, runCode } from "@/lib/run/run-code"
import { tracks, type Language } from "@/lib/tracks"

const { signal } = new AbortController()

async function findProblems(language: Language, item: Item) {
  const problems: string[] = []

  if (item.kind === "lesson") {
    for (const [index, { code, fails, focus }] of item.steps.entries()) {
      const { status, output } = await runCode(language, code, signal)
      if (status !== (fails ? "compile-error" : "success")) {
        problems.push(`Step ${index + 1}: ${status}\n${output}`)
      }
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
  const started = await runChallenge(language, starter, checks, signal)
  if (started.checks?.every(({ passed }) => passed)) {
    problems.push("The starting code already passes")
  }
  return problems
}

let failed = false
for (const { slug, language } of tracks) {
  for (const topic of roadmaps[slug] ?? []) {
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
process.exit(failed ? 1 : 0)
