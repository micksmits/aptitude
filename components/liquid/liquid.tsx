"use client"

import * as React from "react"

import { liquids, type LiquidName } from "@/components/liquid/liquids"
import { getRenderer } from "@/components/liquid/renderer"
import { Simulation } from "@/components/liquid/simulation"

/** Outlive the page, so the liquid keeps moving when its card does. */
const simulations = new Map<string, Simulation>()

/** Also a bit at 0%, and room for the waves at 100%. */
const getLevel = (progress: number) => 0.09 + 0.83 * progress

/** Fills its parent. */
export function Liquid({
  id,
  liquid,
  progress,
}: {
  /** Liquids with the same ID are the same one, on any page. */
  id: string
  liquid: LiquidName
  /** Between 0 and 1. */
  progress: number
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const levelRef = React.useRef(getLevel(progress))

  React.useLayoutEffect(() => {
    levelRef.current = getLevel(progress)
  }, [progress])

  // Before the first paint, so page transitions never show an empty card.
  React.useLayoutEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    if (!getRenderer()) {
      canvas.dataset.failed = ""
      return
    }

    let simulation = simulations.get(id)!
    const isNew = !simulation
    if (isNew) {
      simulation = new Simulation(liquid)
      simulations.set(id, simulation)
    }
    const calm = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let last = 0
    let visible = true

    function resize() {
      const { offsetWidth: width, offsetHeight: height } = parent!
      if (!width || !height) return
      const scale = Math.min(devicePixelRatio, 2)
      canvas!.width = Math.round(width * scale)
      canvas!.height = Math.round(height * scale)
      simulation.resize(width, height)
      draw()
    }

    function draw() {
      if (calm.matches) {
        simulation.settle(levelRef.current)
      }
      getRenderer()?.draw(canvas!, simulation)
    }

    function tick(now: number) {
      simulation.advance(last ? (now - last) / 1000 : 0, levelRef.current)
      last = now
      draw()
      frame = requestAnimationFrame(tick)
    }

    function update() {
      cancelAnimationFrame(frame)
      last = 0
      if (calm.matches) draw()
      else if (visible) frame = requestAnimationFrame(tick)
    }

    resize()
    // The card slides to its new place, and the liquid lags behind.
    simulation.slosh(isNew ? 60 : 130)
    update()

    const resizes = new ResizeObserver(resize)
    resizes.observe(parent)
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    views.observe(parent)
    calm.addEventListener("change", update)
    return () => {
      cancelAnimationFrame(frame)
      resizes.disconnect()
      views.disconnect()
      calm.removeEventListener("change", update)
    }
  }, [id, liquid])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="peer absolute inset-0 size-full data-failed:hidden"
      />
      {/* For browsers without WebGL. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden peer-data-failed:block"
        style={{
          height: `${getLevel(progress) * 100}%`,
          background: liquids[liquid].color,
        }}
      />
    </>
  )
}
