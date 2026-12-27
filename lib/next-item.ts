import "server-only"

import {
  OPEN_CHALLENGE,
  OPEN_LESSON,
  OPEN_SAME_KIND,
} from "@/components/page-transitions"
import { getItems } from "@/lib/roadmaps"

export type NextItem = { href: string; label: string; transitionType: string }

/** What comes after a lesson or challenge, or the roadmap after the last. */
export function getNextItem(track: string, id: string): NextItem {
  const items = getItems(track)
  const index = items.findIndex((item) => item.id === id)
  const next = items[index + 1]
  if (!next) {
    return {
      href: `/roadmap/${track}`,
      label: "Back to roadmap",
      transitionType: OPEN_SAME_KIND,
    }
  }
  const { kind, title } = next.item
  return {
    href: `/lab/${next.id}`,
    label: `Next: ${title}`,
    transitionType:
      kind === items[index].item.kind
        ? OPEN_SAME_KIND
        : kind === "lesson"
          ? OPEN_LESSON
          : OPEN_CHALLENGE,
  }
}
