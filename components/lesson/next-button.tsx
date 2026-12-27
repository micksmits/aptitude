import { ChevronRightIcon } from "lucide-react"
import type * as React from "react"

import { Button } from "@/components/ui/button"

import "./next-button.css"

/**
 * Goes to the next step: on a click, and with autoplay also by itself after
 * some seconds. Give it a new `key` to start counting again.
 */
export function NextButton({
  seconds,
  autoplay,
  isLast,
  onNext,
}: {
  seconds: number
  autoplay: boolean
  isLast: boolean
  onNext: () => void
}) {
  return (
    <Button
      size="icon"
      variant="outline"
      className="relative"
      aria-label="Next step"
      title="Next step"
      disabled={isLast}
      onClick={onNext}
    >
      <ChevronRightIcon />
      {autoplay && !isLast && (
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
