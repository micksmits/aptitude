import type * as React from "react"

import { cn } from "@/lib/utils"

/** Static placeholder for a part of the UI that doesn't exist yet. */
export function Block({
  label,
  note,
  className,
}: {
  label: React.ReactNode
  note?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-10 flex-col items-center justify-center gap-1 rounded-lg border border-dashed bg-(--surface) p-3 text-center",
        className
      )}
    >
      <div className="text-sm font-medium">{label}</div>
      {note && (
        <span className="max-w-prose text-xs text-balance text-muted-foreground">
          {note}
        </span>
      )}
    </div>
  )
}
