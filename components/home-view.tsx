"use client"

import Link from "next/link"
import * as React from "react"

import {
  CardTransition,
  OPEN_ROADMAP,
  PageTransition,
} from "@/components/page-transitions"
import { RoadmapCard } from "@/components/roadmap-card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { tracks } from "@/lib/tracks"

/** Outlives the page, so coming back can bring this card into view again. */
const lastOpened: { slug: string | null } = { slug: null }

export function HomeView({
  progress,
}: {
  progress: Record<string, number | undefined>
}) {
  const listRef = React.useRef<HTMLUListElement>(null)

  // The card can only animate back to its place if that place is on screen.
  React.useLayoutEffect(() => {
    listRef.current
      ?.querySelector(`[data-track="${lastOpened.slug}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [])

  return (
    <PageTransition>
      <main className="flex min-h-svh flex-col justify-center">
        <h1 className="sr-only">Roadmaps</h1>
        <ScrollArea className="w-full">
          <ul ref={listRef} className="mx-auto flex w-max gap-3 p-4">
            {tracks.map((track) => {
              const { slug } = track
              return (
                <li key={slug} data-track={slug} className="scroll-mx-4">
                  <Link
                    href={`/roadmap/${slug}`}
                    transitionTypes={[OPEN_ROADMAP]}
                    onClick={() => {
                      lastOpened.slug = slug
                    }}
                    className="block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <CardTransition slug={slug}>
                      <RoadmapCard
                        track={track}
                        progress={progress[slug]}
                        className="h-96 w-56 transition-colors hover:bg-muted"
                      />
                    </CardTransition>
                  </Link>
                </li>
              )
            })}
          </ul>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </PageTransition>
  )
}
