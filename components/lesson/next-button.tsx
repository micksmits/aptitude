import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"
import type * as React from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import type { NextItem } from "@/lib/next-item"

import "./next-button.css"

/**
 * Goes to the next step: on a click, and with autoplay also by itself after
 * some seconds. Give it a new `key` to start counting again.
 */
export function NextButton({
  seconds,
  autoplay,
  next,
  onNext,
}: {
  seconds: number
  autoplay: boolean
  /** Given at the last step: the next lesson or challenge. */
  next?: NextItem
  onNext: () => void
}) {
  if (next) {
    return (
      <Link
        href={next.href}
        transitionTypes={[next.transitionType]}
        aria-label={next.label}
        title={next.label}
        className={buttonVariants({ size: "icon" })}
      >
        <ChevronRightIcon />
      </Link>
    )
  }

  return (
    <Button
      size="icon"
      variant="outline"
      className="relative"
      aria-label="Next step"
      title="Next step"
      onClick={onNext}
    >
      <ChevronRightIcon />
      {autoplay && (
        <svg
          aria-hidden
          viewBox="0 0 34 34"
          className="next-progress"
          style={{ "--duration": `${seconds}s` } as React.CSSProperties}
        >
          {/* A rounded square that starts at the middle of the top. */}
          <path
            pathLength={1}
            d="M17 1H23A10 10 0 0 1 33 11V23A10 10 0 0 1 23 33H11A10 10 0 0 1 1 23V11A10 10 0 0 1 11 1Z"
            onAnimationEnd={onNext}
          />
        </svg>
      )}
    </Button>
  )
}
