import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import type * as React from "react"

import { buttonVariants } from "@/components/ui/button"

export function PageHeader({
  title,
  backHref,
  backLabel,
  backTransitionTypes,
  children,
}: {
  title?: React.ReactNode
  backHref: string
  backLabel: string
  backTransitionTypes?: string[]
  /** Shown on the right side. */
  children?: React.ReactNode
}) {
  return (
    <header className="flex shrink-0 items-center gap-2 px-3 pt-3">
      <Link
        href={backHref}
        aria-label={backLabel}
        transitionTypes={backTransitionTypes}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <ArrowLeftIcon />
      </Link>
      {title && (
        <h1 className="min-w-0 truncate text-sm font-medium">{title}</h1>
      )}
      {children && (
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {children}
        </div>
      )}
    </header>
  )
}
