import Link from "next/link"
import { notFound } from "next/navigation"
import type * as React from "react"

import { PageHeader } from "@/components/page-header"
import {
  CardTransition,
  CLOSE_ROADMAP,
  PageTransition,
} from "@/components/page-transitions"
import { Block } from "@/components/wireframe/block"
import { tracks } from "@/lib/tracks"

// Placeholder items until the real roadmaps are written.
const items = [
  "Done",
  "Done",
  "In progress",
  "Not started",
  "Not started",
  "Not started",
  "Not started",
  "Not started",
].map((status, index) => ({ name: `Topic ${index + 1}`, status }))

export function generateStaticParams() {
  return tracks.map(({ slug }) => ({ track: slug }))
}

export default async function RoadmapPage({
  params,
}: PageProps<"/roadmap/[track]">) {
  const { track: slug } = await params
  const track = tracks.find((track) => track.slug === slug)
  if (!track) notFound()

  return (
    <PageTransition>
      <div className="min-h-svh">
        <PageHeader
          backHref="/"
          backLabel="Back to home"
          backTransitionTypes={[CLOSE_ROADMAP]}
        />
        <main className="mx-auto flex w-full max-w-4xl items-start gap-3 p-4">
          <CardTransition slug={slug}>
            <Block
              label={<h1>{track.name}</h1>}
              note="Roadmap progress"
              className="sticky top-4 h-96 w-32 shrink-0 sm:w-56"
            />
          </CardTransition>
          <ol className="flex min-w-0 flex-1 flex-col gap-3">
            {items.map(({ name, status }, index) => (
              <li
                key={name}
                className="roadmap-item"
                style={{ "--index": index } as React.CSSProperties}
              >
                <Link
                  href={`/lab/${slug}`}
                  className="block rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Block
                    label={name}
                    note={status}
                    className="h-20 transition-colors hover:bg-muted"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </main>
      </div>
    </PageTransition>
  )
}
