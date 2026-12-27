"use client"

import { Liquid } from "@/components/liquid/liquid"
import type { Track } from "@/lib/tracks"
import { cn } from "@/lib/utils"

/** A track, filled up as far as the learner is. */
export function RoadmapCard({
  track,
  progress = 0,
  className,
}: {
  track: Track
  /** Between 0 and 1. */
  progress?: number
  className?: string
}) {
  return (
    // Always dark, because the liquids give light.
    <div
      className={cn(
        "relative isolate flex flex-col items-center justify-between overflow-hidden rounded-xl bg-[#09090b] px-3 py-8 text-white",
        className
      )}
    >
      <Liquid id={track.slug} liquid={track.liquid} progress={progress} />
      <div className="pointer-events-none relative text-center text-xl font-semibold tracking-tight text-balance drop-shadow-[0_1px_6px_rgb(0_0_0/0.7)] sm:text-2xl">
        {track.name}
      </div>
      <div className="pointer-events-none relative text-4xl font-semibold tracking-tight tabular-nums [text-shadow:0_1px_4px_rgb(0_0_0/0.85),0_0_18px_rgb(0_0_0/0.75)]">
        {Math.round(progress * 100)}
        <span className="text-xl opacity-80">%</span>
        <span className="sr-only"> done</span>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/15 ring-inset" />
    </div>
  )
}
