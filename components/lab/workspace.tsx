"use client"

import { PlayIcon, SquareIcon } from "lucide-react"
import * as React from "react"

import { CodeEditor } from "@/components/lab/code-editor"
import { Output, type RunState } from "@/components/lab/output"
import { Button } from "@/components/ui/button"
import type { RunResult } from "@/lib/run/types"
import { languages, type Track } from "@/lib/tracks"

async function requestRun(
  track: string,
  code: string,
  signal: AbortSignal
): Promise<RunState> {
  try {
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ track, code }),
      signal,
    })
    const body: RunResult | { error: string } = await response.json()
    return "error" in body
      ? { status: "failed", message: body.error }
      : { status: "finished", result: body }
  } catch {
    return signal.aborted
      ? { status: "stopped" }
      : { status: "failed", message: "The app didn't respond." }
  }
}

/** The editor, and the output of running what is in it. */
export function Workspace({
  track,
  onCodeChange,
  onRunEnd,
}: {
  track: Track
  /** Also called with the code the editor starts with. */
  onCodeChange: (code: string) => void
  onRunEnd: (code: string, result: RunResult) => void
}) {
  const { fileName, starter } = languages[track.language]
  const storageKey = `lab-code-${track.slug}`

  const [run, setRun] = React.useState<RunState>({ status: "idle" })
  const running = run.status === "running"
  const codeRef = React.useRef("")
  const abortRef = React.useRef<AbortController>(null)

  React.useEffect(() => () => abortRef.current?.abort(), [])

  async function toggleRun() {
    if (running) {
      abortRef.current?.abort()
      return
    }
    const controller = new AbortController()
    abortRef.current = controller
    setRun({ status: "running" })
    const code = codeRef.current
    const next = await requestRun(track.slug, code, controller.signal)
    setRun(next)
    if (next.status === "finished") onRunEnd(code, next.result)
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-col gap-3">
      <section
        aria-label="Editor"
        className="lab-code flex h-96 min-h-0 flex-col overflow-hidden rounded-lg border focus-within:border-ring md:h-auto md:flex-3"
      >
        <div className="flex shrink-0 items-center justify-between border-b py-1.5 pr-1.5 pl-3">
          <h2 className="font-mono text-xs text-muted-foreground">
            {fileName}
          </h2>
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label={running ? "Stop" : "Run"}
            title={running ? "Stop (⌘↵)" : "Run (⌘↵)"}
            onClick={toggleRun}
          >
            {running ? <SquareIcon /> : <PlayIcon />}
          </Button>
        </div>
        <CodeEditor
          language={track.language}
          initialCode={() => {
            codeRef.current = localStorage.getItem(storageKey) ?? starter
            onCodeChange(codeRef.current)
            return codeRef.current
          }}
          onChange={(code) => {
            codeRef.current = code
            localStorage.setItem(storageKey, code)
            onCodeChange(code)
          }}
          onRun={toggleRun}
          // On small screens, scrolling past the end scrolls the page.
          className="flex-1 md:[&_.cm-scroller]:overscroll-none"
        />
      </section>
      <Output state={run} className="lab-output h-56 md:h-auto md:flex-2" />
    </div>
  )
}
