"use client"

import {
  ChevronLeftIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react"
import { useRouter } from "next/navigation"
import * as React from "react"

import { AnimatedCode } from "@/components/lesson/animated-code"
import { NextButton } from "@/components/lesson/next-button"
import { Button } from "@/components/ui/button"
import { useAutoplay } from "@/hooks/use-autoplay"
import type { CodeAnimation } from "@/lib/code-animation"
import type { NextItem } from "@/lib/next-item"
import type { LessonStep } from "@/lib/roadmaps/types"
import { saveNow } from "@/lib/session"
import { cn } from "@/lib/utils"

/** Text in which the parts between backticks are code. */
function StepText({ children }: { children: string }) {
  return children.split("`").map((part, index) =>
    index % 2 === 0 ? (
      part
    ) : (
      <code
        key={index}
        className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em]"
      >
        {part}
      </code>
    )
  )
}

export function LessonPlayer({
  id,
  done,
  next,
  steps,
  animation,
}: {
  /** Of the session. */
  id: string
  done: boolean
  /** Where to go after the last step. */
  next: NextItem
  steps: LessonStep[]
  animation: CodeAnimation
}) {
  const [{ run, step, previousStep }, setPosition] = React.useState<{
    /** Goes up on every restart. */
    run: number
    step: number
    previousStep?: number
  }>({ run: 0, step: 0 })

  const [autoplay, setAutoplay] = useAutoplay()

  const router = useRouter()
  const isLast = step === steps.length - 1
  const isFinished = isLast && !done
  React.useEffect(() => {
    if (!isFinished) return
    // Then the roadmap shows it too, also with the browser's back button.
    void saveNow(id, { done: true }).then(() => router.refresh())
  }, [isFinished, id, router])

  const introRef = React.useRef<HTMLDivElement>(null)
  const codeRef = React.useRef<HTMLDivElement>(null)
  const { focus } = steps[step]
  // On a small screen, a long program can be higher than the page.
  React.useEffect(() => {
    if (!focus?.length || !introRef.current || !codeRef.current) return
    const code = codeRef.current.getBoundingClientRect()
    const lineHeight = code.height / animation.lines
    const first = code.top + (Math.min(...focus) - 1) * lineHeight
    const last = code.top + Math.max(...focus) * lineHeight
    const top = introRef.current.offsetHeight
    const bottom = window.innerHeight - lineHeight
    if (first >= top && last <= bottom) return
    // In the middle, or from the first line if they don't all fit.
    const middle = (first + last - top - bottom) / 2
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollBy({
      top: Math.min(middle, first - top),
      behavior: isCalm ? "instant" : "smooth",
    })
  }, [run, step, focus, animation.lines])

  function goTo(target: number) {
    if (target < 0 || target >= steps.length) return
    setPosition({ run, step: target, previousStep: step })
  }

  return (
    <section
      aria-label="Lesson"
      className="flex w-full max-w-4xl flex-col gap-8"
    >
      {/* Stays visible when the code scrolls. */}
      <div
        ref={introRef}
        className="lesson-intro sticky top-0 z-10 -my-4 flex items-start justify-between gap-6 bg-background py-4"
      >
        {/* All texts share one place, so the code below never jumps. */}
        <div className="grid min-w-0 flex-1">
          {steps.map(({ text }, index) => (
            <p
              key={index}
              aria-hidden={index !== step}
              className={cn(
                "col-start-1 row-start-1 text-lg leading-relaxed text-pretty transition-[opacity,translate,visibility] motion-reduce:transition-none sm:text-xl",
                index === step
                  ? "delay-120 duration-200"
                  : cn(
                      "invisible opacity-0 duration-120",
                      index < step ? "-translate-y-1" : "translate-y-1"
                    )
              )}
            >
              <StepText>{text}</StepText>
            </p>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            size="icon"
            variant="outline"
            aria-label="Previous step"
            title="Previous step"
            disabled={step === 0}
            onClick={() => goTo(step - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <NextButton
            key={`${run}-${step}`}
            seconds={steps[step].seconds}
            autoplay={autoplay}
            next={isLast ? next : undefined}
            onNext={() => goTo(step + 1)}
          />
          <Button
            size="icon"
            variant="outline"
            aria-label="Restart lesson"
            title="Restart lesson"
            onClick={() => setPosition({ run: run + 1, step: 0 })}
          >
            <RotateCcwIcon />
          </Button>
          {/* With reduced motion, lessons never continue by themselves. */}
          <Button
            size="icon"
            variant="outline"
            className="motion-reduce:hidden"
            aria-label={autoplay ? "Turn off autoplay" : "Turn on autoplay"}
            title={autoplay ? "Turn off autoplay" : "Turn on autoplay"}
            onClick={() => setAutoplay(!autoplay)}
          >
            {autoplay ? <PauseIcon /> : <PlayIcon />}
          </Button>
        </div>
      </div>

      <div className="lab-code @container">
        {/* As large as fits, next to what is above it: a character is 0.6em wide,
            and a line 1.7em high. Longer programs scroll on small screens. */}
        <div
          ref={codeRef}
          style={{
            fontSize: `min(calc(100cqi / ${animation.columns * 0.605}), max(calc((100svh - 18rem) / ${animation.lines * 1.7}), 0.8rem), 1.75rem)`,
          }}
        >
          <AnimatedCode
            key={run}
            animation={animation}
            step={step}
            previousStep={previousStep}
            focus={steps[step].focus}
          />
        </div>
        <pre className="sr-only">{steps[step].code}</pre>
      </div>

      <p role="status" className="sr-only">
        Step {step + 1} of {steps.length}
      </p>
    </section>
  )
}
