"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { flood, revealPage } from "@/components/liquid/flood"
import type { LiquidName } from "@/components/liquid/liquids"

/** Opens a topic by flooding the page with the liquid of its track. */
export function StartLink({
  href,
  liquid,
  title,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href" | "title" | "onClick"> & {
  href: string
  liquid: LiquidName
  /** Shown in the liquid, for when a topic starts. */
  title?: string
}) {
  const router = useRouter()

  // It disappears together with this page, so then the next one is there.
  React.useEffect(() => revealPage, [])

  return (
    <Link
      href={href}
      onClick={(event) => {
        const { metaKey, ctrlKey, shiftKey, altKey, currentTarget } = event
        if (metaKey || ctrlKey || shiftKey || altKey) return
        const { left, width } = currentTarget.getBoundingClientRect()
        const isFlooding = flood({
          liquid,
          x: left + width / 2,
          title,
          onCovered: () => router.push(href),
        })
        if (isFlooding) event.preventDefault()
      }}
      {...props}
    />
  )
}
