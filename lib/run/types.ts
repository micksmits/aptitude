export type RunResult = {
  status: "success" | "compile-error" | "runtime-error" | "stopped"
  /** Compiler errors, or everything the program printed. */
  output: string
  /** Why the run ended, when the output doesn't say so. */
  message?: string
  durationMs: number
}
