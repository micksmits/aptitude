import "./output.css"

import type { RunResult } from "@/lib/run/types"
import { cn } from "@/lib/utils"

export type RunState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "stopped" }
  | { status: "failed"; message: string }
  | { status: "finished"; result: RunResult }

const labels: Record<RunResult["status"], string> = {
  success: "Finished",
  "compile-error": "Didn't compile",
  "runtime-error": "Failed",
  stopped: "Stopped",
}

function getStatus(state: RunState) {
  if (state.status === "idle") return ""
  if (state.status === "running") return "Running"
  if (state.status === "stopped") return "Stopped"
  if (state.status === "failed") return "Couldn't run"
  const { status, durationMs } = state.result
  return `${labels[status]} in ${(durationMs / 1000).toFixed(1)}s`
}

export function Output({
  state,
  className,
}: {
  state: RunState
  className?: string
}) {
  const running = state.status === "running"
  const result = state.status === "finished" ? state.result : undefined
  const message = state.status === "failed" ? state.message : result?.message
  const hasOutput = state.status === "finished" || state.status === "failed"
  const isError =
    state.status === "failed" || (result && result.status !== "success")

  return (
    <section
      aria-label="Output"
      className={cn(
        "flex min-h-0 min-w-0 flex-col rounded-lg border",
        className
      )}
    >
      <div className="flex shrink-0 items-center gap-2 px-3 py-2 text-sm">
        <h2 className="font-medium">Output</h2>
        <span
          role="status"
          className={cn(
            "text-muted-foreground",
            running && "shimmer motion-reduce:shimmer-none",
            isError && "text-destructive"
          )}
        >
          {getStatus(state)}
        </span>
      </div>
      {/* A new key for each state, so every run starts the scan again. */}
      <div
        key={state.status}
        className="relative min-h-0 flex-1 overflow-hidden rounded-b-lg"
      >
        <div className={cn("size-full", hasOutput && "scan-reveal")}>
          <pre
            tabIndex={0}
            aria-label="Program output"
            className="size-full scroll-fade scrollbar-thin overflow-auto px-3 pb-3 font-mono text-[13px] leading-relaxed outline-none md:overscroll-none"
          >
            {result?.output}
            {message && (
              <span className="block text-muted-foreground">{message}</span>
            )}
            {result?.status === "success" && !result.output && (
              <span className="text-muted-foreground">
                The program didn&apos;t print anything.
              </span>
            )}
          </pre>
        </div>
        {(running || hasOutput) && (
          <div
            aria-hidden
            data-state={running ? "waiting" : "sweeping"}
            className={cn(
              "scan-line",
              running && "text-muted-foreground",
              hasOutput && (isError ? "text-destructive" : "text-emerald-500")
            )}
          />
        )}
      </div>
    </section>
  )
}
