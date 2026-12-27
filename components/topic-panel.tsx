"use client"

import { ChevronRightIcon } from "lucide-react"
import type * as React from "react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

/** One row for a topic. Clicking it shows what is in there. */
export function TopicPanel({
  title,
  summary,
  progress,
  action,
  children,
}: {
  title: string
  summary: string
  progress: React.ReactNode
  /** Next to the row, because a link can't be inside its button. */
  action: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Collapsible>
      <div className="flex items-center gap-3 pr-4">
        <CollapsibleTrigger className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg py-3.5 pl-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-aria-expanded:rotate-90 motion-reduce:transition-none" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium">{title}</span>
            <span className="block truncate text-xs text-muted-foreground">
              {summary}
            </span>
          </span>
          {progress}
        </CollapsibleTrigger>
        {action}
      </div>
      <CollapsibleContent className="topic-content">
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}
