export type Check = { label: string; passed: boolean; message?: string }

export type RunResult = {
  status: "success" | "compile-error" | "runtime-error" | "stopped"
  /** Compiler errors, or everything the program printed. */
  output: string
  /** Why the run ended, when the output doesn't say so. */
  message?: string
  durationMs: number
  /** Only for a challenge, and only if the program itself ran fine. */
  checks?: Check[]
}

/** Whether a run finishes the challenge. */
export function hasPassed({ checks }: RunResult) {
  return checks !== undefined && checks.every(({ passed }) => passed)
}
