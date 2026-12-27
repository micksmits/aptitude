import "server-only"

import { tool, type InferUITools, type UIMessage } from "ai"
import { z } from "zod"

import type { Session } from "@/lib/roadmaps"
import { runChallenge, runCode } from "@/lib/run/run-code"
import type { RunResult } from "@/lib/run/types"

/** What is in the lab at the moment the learner sends a message. */
export const labSchema = z.object({
  code: z.string().max(100_000),
  /** The learner's own last run. Outdated if the code changed after it. */
  lastRun: z
    .object({
      status: z.enum(["success", "compile-error", "runtime-error", "stopped"]),
      output: z.string(),
      message: z.string().optional(),
      checks: z
        .array(
          z.object({
            label: z.string(),
            passed: z.boolean(),
            message: z.string().optional(),
          })
        )
        .optional(),
      outdated: z.boolean(),
    })
    .optional(),
})

export type Lab = z.infer<typeof labSchema>

// Enough to understand any normal output, without paying for a flood of it.
const MAX_OUTPUT_LENGTH = 6000

function shorten(output: string) {
  return output.length > MAX_OUTPUT_LENGTH
    ? `${output.slice(0, MAX_OUTPUT_LENGTH)}\n[The rest is left out]`
    : output
}

function report({
  status,
  output,
  message,
  checks,
}: Omit<RunResult, "durationMs">) {
  return { status, output: shorten(output), message, checks }
}

export function createTools(
  { track, challenge }: Session,
  lab: Lab,
  signal: AbortSignal
) {
  return {
    readCode: tool({
      description:
        "Read the code that is in the learner's editor now, and the result of their own last run.",
      inputSchema: z.object({}),
      execute: async () => ({
        code: lab.code,
        lastRun: lab.lastRun && {
          ...report(lab.lastRun),
          outdated: lab.lastRun.outdated,
        },
      }),
    }),
    runCode: tool({
      description:
        "Compile and run the code that is in the learner's editor now, unchanged. In a challenge, this also runs its checks.",
      inputSchema: z.object({}),
      execute: async () =>
        report(
          challenge
            ? await runChallenge(
                track.language,
                lab.code,
                challenge.checks,
                signal
              )
            : await runCode(track.language, lab.code, signal)
        ),
    }),
    testCode: tool({
      description:
        "Compile and run a complete program that you write. Use it to test the learner's functions with your own cases, or to check an example before you show it. The learner's editor doesn't change.",
      inputSchema: z.object({
        program: z
          .string()
          .max(100_000)
          .describe("A complete program in one file, that prints its results."),
      }),
      execute: async ({ program }) =>
        report(await runCode(track.language, program, signal)),
    }),
    setTitle: tool({
      description: "Set the title of this session.",
      inputSchema: z.object({
        title: z.string().describe("The subject, in 2 to 5 words."),
      }),
      execute: async () => "The title is set.",
    }),
  }
}

export type TutorMessage = UIMessage<
  never,
  never,
  InferUITools<ReturnType<typeof createTools>>
>
