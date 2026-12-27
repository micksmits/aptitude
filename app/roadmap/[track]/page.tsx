import {
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  CodeXmlIcon,
} from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import type * as React from "react"

import { PageHeader } from "@/components/page-header"
import {
  CardTransition,
  CLOSE_ROADMAP,
  PageTransition,
} from "@/components/page-transitions"
import { buttonVariants } from "@/components/ui/button"
import { RoadmapCard } from "@/components/roadmap-card"
import { getStatuses, type Status } from "@/lib/progress"
import { getItemId, roadmaps } from "@/lib/roadmaps"
import type { Item, Topic } from "@/lib/roadmaps/types"
import { getTrackProgress } from "@/lib/track-progress"
import { tracks } from "@/lib/tracks"
import { cn } from "@/lib/utils"

const statusIcons = {
  "not-started": { icon: CircleIcon, label: "Not started" },
  "in-progress": { icon: CircleDotIcon, label: "In progress" },
  done: { icon: CircleCheckIcon, label: "Done" },
}

function StatusIcon({ status }: { status: Status }) {
  const { icon: Icon, label } = statusIcons[status]
  return (
    <Icon
      aria-label={label}
      className={cn(
        "size-4 shrink-0",
        status === "done" ? "text-emerald-500" : "text-muted-foreground"
      )}
    />
  )
}

/** Shows what is in a topic. You go through it in order, with one button. */
function TopicContent({
  topic: { title, summary },
  items,
}: {
  topic: Topic
  items: (Item & { id: string; status: Status })[]
}) {
  const isWritten = items.length > 0
  const isStarted = items.some(({ status }) => status !== "not-started")
  const current = items.find(({ status }) => status !== "done")
  const label = !current ? "Start again" : isStarted ? "Continue" : "Start"

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className={cn("min-w-0", !isWritten && "text-muted-foreground")}>
          <h2 className="text-sm font-medium">{title}</h2>
          <p className="text-xs text-muted-foreground">
            {summary}
            {!isWritten && " · Coming later"}
          </p>
        </div>
        {isWritten && (
          <Link
            href={`/lab/${(current ?? items[0]).id}`}
            aria-label={`${label}: ${title}`}
            className={buttonVariants({
              size: "sm",
              variant: current ? "default" : "outline",
            })}
          >
            {label}
          </Link>
        )}
      </div>
      {isWritten && (
        <ol className="mt-4 flex flex-col gap-3">
          {items.map(({ id, title, kind, status }) => (
            <li key={id} className="flex items-center gap-3 text-sm">
              <StatusIcon status={status} />
              <span className="min-w-0 truncate">{title}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {kind === "lesson" ? "Lesson" : "Challenge"}
              </span>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}

export default async function RoadmapPage({
  params,
  searchParams,
}: PageProps<"/roadmap/[track]">) {
  await connection()
  const { track: slug } = await params
  const track = tracks.find((track) => track.slug === slug)
  if (!track) notFound()

  const topics = roadmaps[slug] ?? []
  const getStatus = getStatuses()
  // While developing, ?fill=60 shows what the card looks like at 60%.
  const { fill } = await searchParams
  const progress =
    process.env.NODE_ENV === "development" && fill
      ? Math.min(100, Math.max(0, Number(fill) || 0)) / 100
      : getTrackProgress(slug)

  return (
    <PageTransition>
      <div className="min-h-svh">
        <PageHeader
          backHref="/"
          backLabel="Back to home"
          backTransitionTypes={[CLOSE_ROADMAP]}
        />
        <main className="mx-auto flex w-full max-w-4xl items-start gap-3 p-4">
          <div className="sticky top-4 w-32 shrink-0 sm:w-56">
            <h1 className="sr-only">{track.name}</h1>
            <CardTransition slug={slug}>
              <RoadmapCard track={track} progress={progress} className="h-96" />
            </CardTransition>
          </div>
          <ol className="flex min-w-0 flex-1 flex-col gap-3">
            {topics.map((topic, index) => (
              <li
                key={topic.slug}
                className={cn(
                  "roadmap-item rounded-lg border p-4",
                  topic.items.length === 0 && "border-dashed"
                )}
                style={{ "--index": index } as React.CSSProperties}
              >
                <TopicContent
                  topic={topic}
                  items={topic.items.map((item) => {
                    const id = getItemId(slug, topic.slug, item.slug)
                    return { ...item, id, status: getStatus(id) }
                  })}
                />
              </li>
            ))}
            <li
              className="roadmap-item rounded-lg border p-1"
              style={{ "--index": topics.length } as React.CSSProperties}
            >
              <Link
                href={`/lab/${slug}`}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <CodeXmlIcon className="size-4 shrink-0 text-muted-foreground" />
                Free practice
              </Link>
            </li>
          </ol>
        </main>
      </div>
    </PageTransition>
  )
}
