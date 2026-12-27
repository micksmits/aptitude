import { ViewTransition } from "react"
import type * as React from "react"

/** Transition types for the links between home and a roadmap. */
export const OPEN_ROADMAP = "open-roadmap"
export const CLOSE_ROADMAP = "close-roadmap"

/** Transition types for the links between lessons and challenges. */
export const OPEN_LESSON = "open-lesson"
export const OPEN_CHALLENGE = "open-challenge"
/** To one of the same kind. */
export const OPEN_SAME_KIND = "open-same-kind"

/**
 * Wraps a whole page. React only runs enter and exit on a ViewTransition with
 * no DOM element above it, so this has to be the outermost element.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const classes = {
    [OPEN_ROADMAP]: "page-open",
    [CLOSE_ROADMAP]: "page-close",
    [OPEN_LESSON]: "page-fade",
    [OPEN_CHALLENGE]: "page-fade",
    [OPEN_SAME_KIND]: "page-fade",
    default: "none",
  }
  return (
    <ViewTransition enter={classes} exit={classes} default="none">
      {children}
    </ViewTransition>
  )
}

/** Moves a roadmap card between its place on home and the roadmap page. */
export function CardTransition({
  slug,
  children,
}: {
  slug: string
  children: React.ReactNode
}) {
  return (
    <ViewTransition
      name={`roadmap-card-${slug}`}
      share={{
        [OPEN_ROADMAP]: "roadmap-card",
        [CLOSE_ROADMAP]: "roadmap-card",
        default: "none",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  )
}
