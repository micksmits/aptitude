"use client"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai/ui"
import { ArrowRightIcon, SquarePenIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { Chat } from "@/components/chat/chat"
import { Workspace } from "@/components/lab/workspace"
import { PageHeader } from "@/components/page-header"
import { Button, buttonVariants } from "@/components/ui/button"
import type { NextItem } from "@/lib/next-item"
import { hasPassed, type RunResult } from "@/lib/run/types"
import { getLatest, remember, save, type SavedSession } from "@/lib/session"
import type { Track } from "@/lib/tracks"
import type { Lab as LabState, TutorMessage } from "@/lib/tutor/tools"
import { cn } from "@/lib/utils"

const transport = new DefaultChatTransport<TutorMessage>({ api: "/api/chat" })

/** Free practice was saved in the browser before. */
function loadOldPractice(track: string): Partial<SavedSession> {
  try {
    return {
      code: localStorage.getItem(`lab-code-${track}`) ?? undefined,
      messages: JSON.parse(localStorage.getItem(`lab-chat-${track}`) ?? "[]"),
    }
  } catch {
    return {}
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
  /** Of the session. */
  id: string
  track: Track
  /** Without one, this is free practice. */
  challenge?: { title: string; assignment: string }
  starter: string
  saved: SavedSession
  /** Where to go once the challenge is done. */
  next?: NextItem
}

/** Only render this in the browser: it reads what is stored there. */
function LoadedLab({ id, track, challenge, starter, saved, next }: LabProps) {
  const router = useRouter()
  const [initial] = React.useState(() => {
    const latest = getLatest(id, saved)
    const old = challenge ? {} : loadOldPractice(track.slug)
    return {
      code: latest.code ?? old.code ?? starter,
      messages: latest.messages ?? old.messages ?? [],
      done: latest.done,
    }
  })
  const [done, setDone] = React.useState(initial.done)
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
    id,
    messages: initial.messages,
    transport,
    throttle: 50,
  })

  const codeRef = React.useRef(initial.code)
  const lastRunRef = React.useRef<{ code: string; result: RunResult }>(null)

  const savedMessagesRef = React.useRef(messages)
  React.useEffect(() => {
    // Opening a session doesn't start it, so only save what changed.
    if (status === "streaming" || messages === savedMessagesRef.current) return
    savedMessagesRef.current = messages
    save(id, { messages })
  }, [messages, status, id])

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
    return { body: { id, lab } }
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
        title={challenge?.title ?? getTitle(messages)}
        backHref={`/roadmap/${track.slug}`}
        backLabel="Back to roadmap"
      >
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
        {done && next && (
          <Link
            href={next.href}
            transitionTypes={[next.transitionType]}
            className={cn(
              buttonVariants({ size: "sm" }),
              "animate-in duration-200 fade-in motion-reduce:animate-none"
            )}
          >
            {next.label}
            <ArrowRightIcon />
          </Link>
        )}
      </PageHeader>
      <main className="grid min-h-0 flex-1 gap-3 p-3 md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
        <Workspace
          id={id}
          language={track.language}
          initialCode={initial.code}
          onCodeChange={(code) => {
            codeRef.current = code
            save(id, { code })
          }}
          onRunEnd={(code, result) => {
            lastRunRef.current = { code, result }
            if (!hasPassed(result)) return
            remember(id, { done: true })
            setDone(true)
            // So the roadmap shows it too, also with the browser's back button.
            router.refresh()
          }}
        />
        <Chat
          assignment={challenge?.assignment}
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
