import { BrainIcon, EyeIcon, FlaskConicalIcon, PlayIcon } from "lucide-react"

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

const activities = {
  think: {
    icon: BrainIcon,
    running: "Thinking",
    done: "Thought about it",
    error: "Stopped thinking",
  },
  read: {
    icon: EyeIcon,
    running: "Taking a look at your code",
    done: "Looked at your code",
    error: "Couldn't read your code",
  },
  run: {
    icon: PlayIcon,
    running: "Running your code",
    done: "Ran your code",
    error: "Couldn't run your code",
  },
  test: {
    icon: FlaskConicalIcon,
    running: "Testing some code",
    done: "Tested some code",
    error: "Couldn't test the code",
  },
}

export type ActivityProps = {
  kind: keyof typeof activities
  status: "running" | "done" | "error"
  output?: string
}

/** One thing the tutor is doing or did. Opens when there is output to show. */
export function Activity({ kind, status, output }: ActivityProps) {
  const { icon: Icon, ...titles } = activities[kind]
  const line = (
    <TraceLine status={status === "done" ? undefined : status}>
      <TraceIcon>
        <Icon />
      </TraceIcon>
      <TraceTitle>{titles[status]}</TraceTitle>
    </TraceLine>
  )

  if (!output) return line

  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock
          size="sm"
          variant={status === "error" ? "destructive" : "default"}
        >
          <CodeBlockContent wrap className="max-h-64">
            {output}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}
