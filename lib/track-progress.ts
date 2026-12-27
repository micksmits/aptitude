import "server-only"

import { getStatuses } from "@/lib/progress"
import { getItemId, roadmaps } from "@/lib/roadmaps"

/**
 * How much of the roadmap is done, from 0 to 1. Every topic counts the same,
 * also when it isn't written yet, so new topics don't lower it.
 */
export function getTrackProgress(track: string) {
  const topics = roadmaps[track]
  if (!topics) return
  const getStatus = getStatuses()
  const parts = topics.map(({ slug, items }) => {
    const done = items.filter(
      (item) => getStatus(getItemId(track, slug, item.slug)) === "done"
    )
    return items.length > 0 ? done.length / items.length : 0
  })
  return parts.reduce((sum, part) => sum + part, 0) / topics.length
}
