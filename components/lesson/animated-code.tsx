import type * as React from "react"

import type {
  AnimatedToken,
  CodeAnimation,
  Placement,
} from "@/lib/code-animation"

import "./animated-code.css"

/** New code waits until the other code has made room. */
const ROOM_MS = 340
/** Has to match --sweep in the CSS. */
const SWEEP_MS = 260
/** Between new lines that come in together. */
const LINE_MS = 90

const particleColors = [
  "var(--spark)",
  "light-dark(#6f42c1, #b392f0)",
  "light-dark(#005cc5, #79b8ff)",
  "light-dark(#d73a49, #f97583)",
]

/** Where a token was last, or where it will be if it hasn't shown up yet. */
function findPlacement(placements: Placement[], step: number) {
  return (
    placements.slice(0, step + 1).findLast(Boolean) ??
    placements.find(Boolean) ??
    null
  )
}

type Row = { line: number; column: number; width: number }
type Flash = Row & { delay: number }
type Move = Row & { previousLine: number }

/** Finds the lines that have new code, and the ones that moved. */
function findChanges(
  tokens: AnimatedToken[],
  step: number,
  previousStep?: number
) {
  const lines = new Map<
    number,
    { start: number; end: number; isNew: boolean; previousLine?: number }[]
  >()
  for (const { text, placements } of tokens) {
    const placement = placements[step]
    if (!placement) continue
    const previous =
      previousStep === undefined ? null : placements[previousStep]
    const line = lines.get(placement.line) ?? []
    lines.set(placement.line, line)
    line.push({
      start: placement.column,
      end: placement.column + text.length,
      isNew: !previous,
      previousLine: previous?.line,
    })
  }

  function toRow(line: number, parts: { start: number; end: number }[]): Row {
    const column = Math.min(...parts.map(({ start }) => start))
    const end = Math.max(...parts.map(({ end }) => end))
    return { line, column, width: end - column }
  }

  const flashes: Flash[] = []
  const moves: Move[] = []
  for (const [line, parts] of [...lines].sort(([a], [b]) => a - b)) {
    const newParts = parts.filter(({ isNew }) => isNew)
    if (newParts.length > 0) {
      const delay =
        (previousStep === undefined ? 0 : ROOM_MS) + flashes.length * LINE_MS
      flashes.push({ ...toRow(line, newParts), delay })
    }
    const previousLine = parts.find(({ isNew }) => !isNew)?.previousLine
    if (previousLine !== undefined && previousLine !== line) {
      moves.push({ ...toRow(line, parts), previousLine })
    }
  }
  return { flashes, moves }
}

/** Looks random, but is the same on the server and in the browser. */
function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return value - Math.floor(value)
}

/** Sparks that jump off the edge of the shine as it passes. */
function Particles({ line, width, delay }: Flash) {
  const count = Math.round(Math.min(22, Math.max(7, width * 0.8)))
  return Array.from({ length: count }, (_, index) => {
    const pick = (salt: number) => random(line * 1000 + index * 10 + salt)
    const x = (index + pick(1)) / count
    const direction = pick(2) < 0.5 ? -1 : 1
    return (
      <span
        key={index}
        className="particle"
        style={
          {
            "--x": `${(x * 100).toFixed(1)}%`,
            "--delay": `${Math.round(delay + x * SWEEP_MS)}ms`,
            "--life": `${Math.round(380 + pick(3) * 380)}ms`,
            "--size": `${(0.08 + pick(4) * 0.12).toFixed(2)}em`,
            "--from-y": `${(direction * 0.3).toFixed(1)}em`,
            // Mostly outwards, and a bit in the direction of the shine.
            "--fly-x": `${(pick(5) * 2.4 - 0.6).toFixed(2)}em`,
            "--fly-y": `${(direction * (0.8 + pick(6) * 1.5)).toFixed(2)}em`,
            "--color":
              particleColors[Math.floor(pick(7) * particleColors.length)],
          } as React.CSSProperties
        }
      />
    )
  })
}

/** Shows the code of one step, and animates from the one before it. */
export function AnimatedCode({
  animation: { tokens, columns, lines },
  step,
  previousStep,
  focus,
}: {
  animation: CodeAnimation
  step: number
  /** Undefined makes all the code new. */
  previousStep?: number
  focus?: number[]
}) {
  const { flashes, moves } = findChanges(tokens, step, previousStep)
  // A new key for each change, so its animations start from the beginning.
  const change = `${previousStep}-${step}`

  return (
    <div
      aria-hidden
      className="animated-code relative font-mono leading-[1.7]"
      style={{ width: `${columns}ch`, height: `${lines}lh` }}
    >
      {moves.map(({ line, column, width, previousLine }) => (
        <span
          key={`${change}-${line}`}
          className="line-move"
          style={
            {
              "--line": line,
              "--column": column,
              "--width": width,
              "--previous-line": previousLine,
            } as React.CSSProperties
          }
        />
      ))}

      {tokens.map(({ text, placements }, index) => {
        const placement = findPlacement(placements, step)
        if (!placement) return null
        const isHere = placements[step] !== null
        const isNew =
          isHere &&
          (previousStep === undefined || placements[previousStep] === null)
        const flash = isNew
          ? flashes.find(({ line }) => line === placement.line)
          : undefined
        const isFocused = !focus || focus.includes(placement.line + 1)
        return (
          <span
            key={index}
            data-state={isNew ? "new" : isHere ? "staying" : undefined}
            className="code-token text-(--shiki-light) dark:text-(--shiki-dark)"
            style={
              {
                ...placement.style,
                "--line": placement.line,
                "--column": placement.column,
                "--emphasis": isFocused ? 1 : 0.35,
                "--delay":
                  flash &&
                  `${Math.round(
                    flash.delay +
                      ((placement.column - flash.column) / flash.width) *
                        SWEEP_MS
                  )}ms`,
              } as React.CSSProperties
            }
          >
            {text}
          </span>
        )
      })}

      {flashes.map((flash) => (
        <span
          key={`${change}-${flash.line}`}
          className="line-flash"
          style={
            {
              "--line": flash.line,
              "--column": flash.column,
              "--width": flash.width,
              "--delay": `${flash.delay}ms`,
            } as React.CSSProperties
          }
        >
          <span className="line-shine" />
          <Particles {...flash} />
        </span>
      ))}
    </div>
  )
}
