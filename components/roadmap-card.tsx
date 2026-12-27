"use client"

import { Alfa_Slab_One } from "next/font/google"

import { Liquid } from "@/components/liquid/liquid"
import { RustLogo } from "@/components/logos/rust-logo"
import type { Track } from "@/lib/tracks"
import { cn } from "@/lib/utils"

/** The font rust-lang.org writes its name in. */
const rustFont = Alfa_Slab_One({ weight: "400", subsets: ["latin"] })

/** A track, filled up as far as the learner is. */
export function RoadmapCard({
  track,
  progress,
  className,
}: {
  track: Track
  /** Between 0 and 1, or nothing for a track without a roadmap. */
  progress?: number
  className?: string
}) {
  const isRust = track.slug === "rust"

  return (
    // Always dark, because the liquids give light.
    <div
      className={cn(
        "relative isolate flex flex-col items-center justify-between overflow-hidden rounded-xl bg-[#09090b] px-3 py-8 text-white",
        className
      )}
    >
      <Liquid id={track.slug} liquid={track.liquid} progress={progress ?? 0} />
      <div className="pointer-events-none relative flex flex-col items-center gap-3 drop-shadow-[0_1px_6px_rgb(0_0_0/0.7)]">
        {isRust && <RustLogo className="size-20 sm:size-24" />}
        <span
          className={cn(
            "text-center text-balance",
            isRust
              ? ["text-3xl", rustFont.className]
              : "text-xl font-semibold tracking-tight sm:text-2xl"
          )}
        >
          {track.name}
        </span>
      </div>
      <div className="pointer-events-none relative text-4xl font-semibold tracking-tight tabular-nums [text-shadow:0_1px_4px_rgb(0_0_0/0.85),0_0_18px_rgb(0_0_0/0.75)]">
        {progress === undefined ? (
          <span className="text-sm font-medium tracking-normal">
            Free practice
          </span>
        ) : (
          <>
            {Math.round(progress * 100)}
            <span className="text-xl opacity-80">%</span>
            <span className="sr-only"> done</span>
          </>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/15 ring-inset" />
    </div>
  )
}
