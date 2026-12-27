import type { LiquidName } from "@/components/liquid/liquids"
import { getRenderer } from "@/components/liquid/renderer"
import { Simulation } from "@/components/liquid/simulation"

const RISE_MS = 430
const DRAIN_MS = 520
/** How long the title can be read, once the page is covered. */
const TITLE_MS = 420
/** If the next page never comes, don't leave the learner under it. */
const GIVE_UP_MS = 8000

/** Only one at a time. */
let current: { reveal: () => void } | null = null

/** Slow at first, like it has to come up through the floor. */
const rise = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
/** Falls faster and faster. */
const drain = (t: number) => t ** 1.7

/**
 * Fills the whole window with a liquid that comes up at one place. It calls
 * `onCovered` when nothing of the page is visible anymore, and drains after
 * `revealPage`. Returns false if this browser can't show it.
 */
export function flood({
  liquid,
  x,
  title,
  onCovered,
}: {
  liquid: LiquidName
  /** Where it comes up, in CSS pixels from the left. */
  x: number
  title?: string
  onCovered: () => void
}) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
  if (current || calm || !getRenderer()) return false

  const { innerWidth: width, innerHeight: height } = window
  const overlay = document.createElement("div")
  overlay.className = "liquid-flood"
  overlay.setAttribute("aria-hidden", "true")
  const canvas = document.createElement("canvas")
  // One pixel per CSS pixel is enough for something this large that moves.
  canvas.width = width
  canvas.height = height
  overlay.append(canvas)
  if (title) {
    const heading = document.createElement("p")
    heading.textContent = title
    overlay.append(heading)
  }
  document.body.append(overlay)

  const simulation = new Simulation(liquid)
  simulation.resize(width, height)
  simulation.maxWave = Math.min(150, height * 0.16)
  const margin = simulation.maxWave + 30
  simulation.level = 1

  let phase: "rising" | "covered" | "draining" = "rising"
  let start = performance.now()
  let last = start
  let isNextPageReady = false
  let hasSplashed = false

  function finish() {
    overlay.remove()
    current = null
  }

  function getLevel(now: number) {
    if (phase === "covered") return height + margin
    const t = Math.min(
      1,
      (now - start) / (phase === "rising" ? RISE_MS : DRAIN_MS)
    )
    return phase === "rising"
      ? rise(t) * (height + margin)
      : height + margin - drain(t) * (height + 2 * margin)
  }

  function tick(now: number) {
    const elapsed = now - start
    if (phase === "rising" && elapsed >= RISE_MS) {
      phase = "covered"
      start = now
      onCovered()
    } else if (
      phase === "covered" &&
      ((isNextPageReady && elapsed >= (title ? TITLE_MS : 0)) ||
        elapsed >= GIVE_UP_MS)
    ) {
      phase = "draining"
      start = now
      overlay.dataset.draining = ""
      simulation.slosh(x < width / 2 ? 500 : -500)
    } else if (phase === "draining" && elapsed >= DRAIN_MS) {
      return finish()
    }

    const level = getLevel(now)
    simulation.advance((now - last) / 1000, level / height)
    simulation.level = level
    last = now
    // Once there is enough liquid to make a wave with.
    if (!hasSplashed && level > height * 0.06) {
      hasSplashed = true
      simulation.splash(x, simulation.maxWave * 0.8)
    }
    getRenderer()?.draw(canvas, simulation, true)
    requestAnimationFrame(tick)
  }

  current = { reveal: () => (isNextPageReady = true) }
  requestAnimationFrame(tick)
  return true
}

/** Lets it drain, if there is one. */
export function revealPage() {
  current?.reveal()
}
