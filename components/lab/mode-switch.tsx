import Link from "next/link"

import { OPEN_CHALLENGE, OPEN_LESSON } from "@/components/page-transitions"
import { buttonVariants } from "@/components/ui/button"
import { lessons } from "@/lib/lessons"
import { cn } from "@/lib/utils"

/** Temporary: switches between the two kinds of topics while we build them. */
export function ModeSwitch({
  track,
  mode,
}: {
  track: string
  mode: "lesson" | "challenge"
}) {
  if (!lessons[track]) return null

  return (
    <nav aria-label="Topic type" className="flex gap-1">
      {(
        [
          ["lesson", "Lesson", `/lab/${track}/lesson`, OPEN_LESSON],
          ["challenge", "Challenge", `/lab/${track}`, OPEN_CHALLENGE],
        ] as const
      ).map(([value, label, href, transitionType]) => (
        <Link
          key={value}
          href={href}
          transitionTypes={[transitionType]}
          aria-current={value === mode ? "page" : undefined}
          className={cn(
            buttonVariants({ size: "sm", variant: "ghost" }),
            "relative"
          )}
        >
          {value === mode && (
            // See-through, because it slides over the labels.
            <span className="mode-pill absolute inset-0 rounded-[inherit] bg-foreground/10" />
          )}
          {label}
        </Link>
      ))}
    </nav>
  )
}
