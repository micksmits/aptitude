"use client"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai/ui"
import { SquarePenIcon } from "lucide-react"
import * as React from "react"

import { Chat } from "@/components/chat/chat"
import { Workspace } from "@/components/lab/workspace"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import type { RunResult } from "@/lib/run/types"
import type { Track } from "@/lib/tracks"
import type { Lab as LabState, TutorMessage } from "@/lib/tutor/tools"

const transport = new DefaultChatTransport<TutorMessage>({ api: "/api/chat" })

function loadMessages(key: string): TutorMessage[] {
  try {
    const messages = JSON.parse(localStorage.getItem(key) ?? "[]")
    return Array.isArray(messages) ? messages : []
  } catch {
    return []
  }
}

/** The last title the tutor gave the session. */
function getTitle(messages: TutorMessage[]) {
  let title = "New session"
  for (const { parts } of messages) {
    for (const part of parts) {
      if (part.type === "tool-setTitle" && part.state === "output-available") {
        title = part.input.title
      }
    }
  }
  return title
}

type LabProps = {
  track: Track
  /** Shown on the right side of the header. */
  actions?: React.ReactNode
}

/** Only render this in the browser: it reads what is stored there. */
function LoadedLab({ track, actions }: LabProps) {
  const storageKey = `lab-chat-${track.slug}`
  const [initialMessages] = React.useState(() => loadMessages(storageKey))
  const {
    messages,
    setMessages,
    sendMessage,
    regenerate,
    stop,
    status,
    error,
    clearError,
  } = useChat<TutorMessage>({
    id: storageKey,
    messages: initialMessages,
    transport,
    throttle: 50,
  })

  const codeRef = React.useRef("")
  const lastRunRef = React.useRef<{ code: string; result: RunResult }>(null)

  React.useEffect(() => {
    if (status === "streaming") return
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages))
    } catch {
      // Storage is full. The chat still works until the page closes.
    }
  }, [messages, status, storageKey])

  // Leaving the lab also stops the answer, and any code it runs.
  const stopOnLeave = React.useEffectEvent(() => void stop())
  React.useEffect(() => () => stopOnLeave(), [])

  /** What the tutor's tools can see, as it is when you send a message. */
  function getRequestOptions() {
    const lastRun = lastRunRef.current
    const lab: LabState = {
      code: codeRef.current,
      lastRun: lastRun
        ? { ...lastRun.result, outdated: lastRun.code !== codeRef.current }
        : undefined,
    }
    return { body: { track: track.slug, lab } }
  }

  async function startOver() {
    if (!confirm("Start a new session? This chat will be deleted.")) return
    await stop()
    clearError()
    setMessages([])
  }

  return (
    <>
      <PageHeader
        title={getTitle(messages)}
        backHref={`/roadmap/${track.slug}`}
        backLabel="Back to roadmap"
      >
        {actions}
        {messages.length > 0 && (
          <Button
            size="icon"
            variant="ghost"
            aria-label="New session"
            title="New session"
            onClick={startOver}
          >
            <SquarePenIcon />
          </Button>
        )}
      </PageHeader>
      <main className="grid min-h-0 flex-1 gap-3 p-3 md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
        <Workspace
          track={track}
          onCodeChange={(code) => {
            codeRef.current = code
          }}
          onRunEnd={(code, result) => {
            lastRunRef.current = { code, result }
          }}
        />
        <Chat
          messages={messages}
          status={status}
          error={error}
          onSend={(text) => sendMessage({ text }, getRequestOptions())}
          onStop={stop}
          onRetry={() => regenerate(getRequestOptions())}
          className="lab-chat h-[80svh] md:h-auto"
        />
      </main>
    </>
  )
}

const subscribe = () => () => {}

export function Lab(props: LabProps) {
  const isBrowser = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  return isBrowser ? <LoadedLab {...props} /> : null
}
