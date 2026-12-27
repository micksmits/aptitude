import "./output.css"

import { CheckIcon, XIcon } from "lucide-react"

import { hasPassed, type Check, type RunResult } from "@/lib/run/types"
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
  const { status, durationMs, checks } = state.result
  if (checks) {
    const passed = checks.filter(({ passed }) => passed).length
    return passed === checks.length
      ? "All checks passed"
      : `${passed} of ${checks.length} checks passed`
  }
  return `${labels[status]} in ${(durationMs / 1000).toFixed(1)}s`
}

function Checks({ checks }: { checks: Check[] }) {
  return (
    <ul aria-label="Checks" className="mb-3 flex flex-col gap-1.5">
      {checks.map(({ label, passed, message }) => (
        <li key={label} className="flex gap-2 font-sans text-sm">
          {passed ? (
            <CheckIcon
              aria-label="Passed"
              className="mt-0.5 size-4 shrink-0 text-emerald-500"
            />
          ) : (
            <XIcon
              aria-label="Failed"
              className="mt-0.5 size-4 shrink-0 text-destructive"
            />
          )}
          <div className="min-w-0">
            {label}
            {message && (
              <pre className="font-mono text-[13px] leading-relaxed text-muted-foreground">
                {message}
              </pre>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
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
    state.status === "failed" ||
    (result &&
      (result.status !== "success" || (result.checks && !hasPassed(result))))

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
          <div
            tabIndex={0}
            role="region"
            aria-label="Program output"
            className="size-full scroll-fade scrollbar-thin overflow-auto px-3 pb-3 font-mono text-[13px] leading-relaxed whitespace-pre outline-none md:overscroll-none"
          >
            {result?.checks && <Checks checks={result.checks} />}
            {result?.output}
            {message && (
              <span className="block text-muted-foreground">{message}</span>
            )}
            {result?.status === "success" && !result.output && (
              <span className="text-muted-foreground">
                The program didn&apos;t print anything.
              </span>
            )}
          </div>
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
