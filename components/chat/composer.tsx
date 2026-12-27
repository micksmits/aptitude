"use client"

import { ArrowUpIcon, SquareIcon } from "lucide-react"
import * as React from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

export function Composer({
  busy,
  onSend,
  onStop,
}: {
  /** While the tutor answers, you can type but not send. */
  busy: boolean
  onSend: (text: string) => void
  onStop: () => void
}) {
  const [text, setText] = React.useState("")
  const canSend = !busy && text.trim().length > 0

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSend) return
        onSend(text.trim())
        setText("")
      }}
    >
      <InputGroup>
        <InputGroupTextarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          placeholder="Answer, or ask for a hint..."
          aria-label="Message"
          className="max-h-48 min-h-14 p-3"
        />
        <InputGroupAddon align="block-end">
          {busy ? (
            <InputGroupButton
              key="stop"
              type="button"
              size="icon-sm"
              variant="default"
              className="ml-auto rounded-full"
              onClick={onStop}
              aria-label="Stop"
            >
              <SquareIcon />
            </InputGroupButton>
          ) : (
            <InputGroupButton
              key="send"
              type="submit"
              size="icon-sm"
              variant="default"
              className="ml-auto rounded-full"
              disabled={!canSend}
              aria-label="Send"
            >
              <ArrowUpIcon />
            </InputGroupButton>
          )}
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
