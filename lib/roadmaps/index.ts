import "server-only"

import { blood } from "@/lib/roadmaps/blood"
import { dsa } from "@/lib/roadmaps/dsa"
import { go } from "@/lib/roadmaps/go"
import { rust } from "@/lib/roadmaps/rust"
import type { Challenge, Lesson, Topic } from "@/lib/roadmaps/types"
import { tracks, type Track } from "@/lib/tracks"

export type Session = {
  track: Track
  topic?: Topic
  lesson?: Lesson
  challenge?: Challenge
}

/** By track. A track without topics only has free practice. */
export const roadmaps: Partial<Record<string, Topic[]>> = {
  rust,
  go,
  blood,
  dsa,
}

/** Identifies a lesson or challenge in the database and in requests. */
export function getItemId(track: string, topic: string, item: string) {
  return `${track}/${topic}/${item}`
}

/**
 * Finds what a session is about. The ID of a track on its own is for free
 * practice, without a lesson or challenge.
 */
export function findSession(id: unknown): Session | undefined {
  if (typeof id !== "string") return
  const [trackSlug, topicSlug, itemSlug, ...rest] = id.split("/")
  const track = tracks.find(({ slug }) => slug === trackSlug)
  if (!track || rest.length > 0) return
  if (topicSlug === undefined) return { track }

  const topic = roadmaps[trackSlug]?.find(({ slug }) => slug === topicSlug)
  const item = topic?.items.find(({ slug }) => slug === itemSlug)
  if (!topic || !item) return
  return item.kind === "lesson"
    ? { track, topic, lesson: item }
    : { track, topic, challenge: item }
}

/** All lessons and challenges of a track, in order. */
export function getItems(track: string) {
  return (roadmaps[track] ?? []).flatMap((topic) =>
    topic.items.map((item) => ({
      id: getItemId(track, topic.slug, item.slug),
      item,
    }))
  )
}
