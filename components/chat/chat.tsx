"use client"

import type { ChatStatus } from "ai"

import { Activity, type ActivityProps } from "@/components/chat/activity"
import { Composer } from "@/components/chat/composer"
import { Markdown } from "@/components/chat/markdown"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Trace } from "@/components/ui/trace"
import type { TutorMessage as ChatMessage } from "@/lib/tutor/tools"
import { cn } from "@/lib/utils"

type Part = ChatMessage["parts"][number]

const activityKinds = {
  "tool-readCode": "read",
  "tool-runCode": "run",
  "tool-testCode": "test",
} as const

type ActivityPart = Extract<Part, { type: keyof typeof activityKinds }>

function getActivity(part: ActivityPart): ActivityProps {
  const kind = activityKinds[part.type]
  if (part.state === "output-error") {
    return { kind, status: "error", output: part.errorText }
  }
  if (part.state !== "output-available") return { kind, status: "running" }
  if (part.type === "tool-readCode") return { kind, status: "done" }
  const { output, message } = part.output
  return {
    kind,
    status: "done",
    output: [output.trimEnd(), message].filter(Boolean).join("\n\n"),
  }
}

/**
 * What to show of a message: texts, and activities. Activities that follow
 * each other are one group, shown as one Trace.
 */
function getGroups(parts: Part[], isActive: boolean) {
  const groups: (string | ActivityProps[])[] = []

  function addActivity(activity: ActivityProps) {
    const last = groups.at(-1)
    if (Array.isArray(last)) last.push(activity)
    else groups.push([activity])
  }

  for (const part of parts) {
    if (part.type === "text") {
      if (part.text.trim()) groups.push(part.text)
    } else if (
      part.type === "tool-readCode" ||
      part.type === "tool-runCode" ||
      part.type === "tool-testCode"
    ) {
      const activity = getActivity(part)
      // An answer that was stopped can leave a tool call unfinished.
      if (isActive || activity.status !== "running") addActivity(activity)
    }
  }

  // When nothing else moves, show that the tutor isn't done.
  const lastPart = parts.at(-1)
  const isWriting = lastPart?.type === "text" && lastPart.text.trim() !== ""
  const lastGroup = groups.at(-1)
  const isUsingTool =
    Array.isArray(lastGroup) && lastGroup.at(-1)?.status === "running"
  if (isActive && !isWriting && !isUsingTool) {
    addActivity({ kind: "think", status: "running" })
  }
  return groups
}

function LearnerMessage({ message }: { message: ChatMessage }) {
  return (
    <Message align="end">
      <MessageContent>
        <Bubble align="end" variant="muted">
          <BubbleContent className="whitespace-pre-wrap">
            {message.parts.map((part) => part.type === "text" && part.text)}
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

function TutorMessage({
  parts,
  isActive,
}: {
  parts: Part[]
  /** Whether the tutor is still working on this message. */
  isActive: boolean
}) {
  return (
    <Message>
      <MessageContent className="gap-3">
        {getGroups(parts, isActive).map((group, index) =>
          Array.isArray(group) ? (
            <Trace key={index}>
              {group.map((activity, index) => (
                <Activity key={index} {...activity} />
              ))}
            </Trace>
          ) : (
            <Markdown key={index}>{group}</Markdown>
          )
        )}
      </MessageContent>
    </Message>
  )
}

export function Chat({
  assignment,
  messages,
  status,
  error,
  onSend,
  onStop,
  onRetry,
  className,
}: {
  /** Markdown, shown above the messages. */
  assignment?: string
  messages: ChatMessage[]
  status: ChatStatus
  error?: Error
  onSend: (text: string) => void
  onStop: () => void
  onRetry: () => void
  className?: string
}) {
  const busy = status === "submitted" || status === "streaming"

  return (
    <section
      aria-label="Chat"
      className={cn(
        "flex min-h-0 min-w-0 flex-col gap-3 rounded-lg border p-3",
        className
      )}
    >
      <MessageScrollerProvider autoScroll defaultScrollPosition="end">
        <MessageScroller className="flex-1">
          <MessageScrollerViewport className="overscroll-none">
            <MessageScrollerContent className="p-1">
              {assignment && (
                <MessageScrollerItem messageId="assignment">
                  <Message>
                    <MessageContent>
                      <Markdown>{assignment}</Markdown>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              )}
              {!assignment && messages.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  What do you want to learn? You can also ask the tutor to
                  suggest something.
                </p>
              )}
              {messages.map((message, index) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  {message.role === "user" ? (
                    <LearnerMessage message={message} />
                  ) : (
                    <TutorMessage
                      parts={message.parts}
                      isActive={busy && index === messages.length - 1}
                    />
                  )}
                </MessageScrollerItem>
              ))}
              {busy && messages.at(-1)?.role === "user" && (
                <MessageScrollerItem messageId="pending">
                  <TutorMessage parts={[]} isActive />
                </MessageScrollerItem>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center gap-2 text-sm text-destructive"
                >
                  {error?.message || "The tutor couldn't answer."}
                  <Button size="sm" variant="outline" onClick={onRetry}>
                    Try again
                  </Button>
                </div>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <Composer busy={busy} onSend={onSend} onStop={onStop} />
    </section>
  )
}
