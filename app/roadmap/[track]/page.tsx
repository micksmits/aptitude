import { CircleCheckIcon, CircleDotIcon, CircleIcon } from "lucide-react"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import type * as React from "react"

import type { LiquidName } from "@/components/liquid/liquids"
import { PageHeader } from "@/components/page-header"
import {
  CardTransition,
  CLOSE_ROADMAP,
  PageTransition,
} from "@/components/page-transitions"
import { buttonVariants } from "@/components/ui/button"
import { RoadmapCard } from "@/components/roadmap-card"
import { StartLink } from "@/components/start-link"
import { TopicPanel } from "@/components/topic-panel"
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

/** You go through a topic in order, with one button. */
function TopicItem({
  topic: { title, summary },
  items,
  liquid,
}: {
  topic: Topic
  items: (Item & { id: string; status: Status })[]
  liquid: LiquidName
}) {
  if (items.length === 0) {
    return (
      <div className="p-4 pl-11 text-muted-foreground">
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="text-xs">{summary} · Coming later</p>
      </div>
    )
  }

  const doneCount = items.filter(({ status }) => status === "done").length
  const isStarted = items.some(({ status }) => status !== "not-started")
  const current = items.find(({ status }) => status !== "done")
  const label = !current ? "Start again" : isStarted ? "Continue" : "Start"

  return (
    <TopicPanel
      title={title}
      summary={summary}
      progress={
        current ? (
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {doneCount}/{items.length}
            <span className="sr-only"> done</span>
          </span>
        ) : (
          <StatusIcon status="done" />
        )
      }
      action={
        <StartLink
          href={`/lab/${(current ?? items[0]).id}`}
          liquid={liquid}
          title={label === "Continue" ? undefined : title}
          aria-label={`${label}: ${title}`}
          className={cn(
            buttonVariants({
              size: "sm",
              variant: current ? "default" : "outline",
            }),
            "duration-150 active:scale-90 motion-reduce:active:scale-100"
          )}
        >
          {label}
        </StartLink>
      }
    >
      <ol className="flex flex-col gap-3 pt-1 pr-4 pb-4 pl-11">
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
    </TopicPanel>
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
                  "roadmap-item rounded-lg border",
                  topic.items.length === 0 && "border-dashed"
                )}
                style={{ "--index": index } as React.CSSProperties}
              >
                <TopicItem
                  topic={topic}
                  liquid={track.liquid}
                  items={topic.items.map((item) => {
                    const id = getItemId(slug, topic.slug, item.slug)
                    return { ...item, id, status: getStatus(id) }
                  })}
                />
              </li>
            ))}
          </ol>
        </main>
      </div>
    </PageTransition>
  )
}
