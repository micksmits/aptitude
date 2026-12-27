import "server-only"

import type { CSSProperties } from "react"

import { loadHighlighter } from "@/lib/highlighter"

type Token = {
  text: string
  line: number
  column: number
  style: CSSProperties
}

/** Where a piece of code is, or null in the steps that don't have it. */
export type Placement = Omit<Token, "text"> | null

/** A piece of code that keeps its identity from step to step. */
export type AnimatedToken = { text: string; placements: Placement[] }

export type CodeAnimation = {
  tokens: AnimatedToken[]
  /** The size that fits every step. */
  columns: number
  lines: number
}

/** Pairs of indexes of the items that both lists have, in the same order. */
function findCommon(a: string[], b: string[]) {
  const lengths = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  )
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i][j] =
        a[i] === b[j]
          ? lengths[i + 1][j + 1] + 1
          : Math.max(lengths[i + 1][j], lengths[i][j + 1])
    }
  }
  const pairs: [number, number][] = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) pairs.push([i++, j++])
    else if (lengths[i + 1][j] >= lengths[i][j + 1]) i++
    else j++
  }
  return pairs
}

async function tokenize(code: string, language: string): Promise<Token[][]> {
  const highlighter = await loadHighlighter(language)
  const lines = highlighter
    ? highlighter.tokenize(code)
    : code.split("\n").map((content) => [{ content, style: {} }])

  return lines.map((parts, line) => {
    let column = 0
    return parts.flatMap(({ content, style }) => {
      // Smaller than the highlighter's tokens, so less of the code changes.
      const words = content.match(/\s+|\w+|[^\w\s]/g) ?? []
      return words.flatMap((text) => {
        const token = { text, line, column, style }
        column += text.length
        return text.trim() ? [token] : []
      })
    })
  })
}

/** Works out what stays, moves, appears and disappears between the steps. */
export async function getCodeAnimation(
  codes: string[],
  language: string
): Promise<CodeAnimation> {
  // Go uses tabs, but a tab has no fixed number of columns.
  const steps = codes.map((code) => code.replaceAll("\t", "    "))
  const tokens: AnimatedToken[] = []
  let previous: { token: Token; animated: AnimatedToken }[][] = []

  for (const [step, code] of steps.entries()) {
    const lines = await tokenize(code, language)
    const matches = new Map<Token, AnimatedToken>()

    function match(from: typeof previous, to: Token[][]) {
      const a = from.flat()
      const b = to.flat()
      const pairs = findCommon(
        a.map(({ token }) => token.text),
        b.map(({ text }) => text)
      )
      for (const [i, j] of pairs) matches.set(b[j], a[i].animated)
    }

    // First whole lines, then what is left between those. Otherwise brackets
    // and semicolons would fly to lines they have nothing to do with.
    const toText = (line: { text: string }[]) =>
      line.map(({ text }) => text).join(" ")
    const sameLines = findCommon(
      previous.map((line) => toText(line.map(({ token }) => token))),
      lines.map(toText)
    )
    let [i, j] = [0, 0]
    for (const [nextI, nextJ] of [
      ...sameLines,
      [previous.length, lines.length],
    ]) {
      match(previous.slice(i, nextI), lines.slice(j, nextJ))
      match(previous.slice(nextI, nextI + 1), lines.slice(nextJ, nextJ + 1))
      ;[i, j] = [nextI + 1, nextJ + 1]
    }

    previous = lines.map((line) =>
      line.map((token) => {
        let animated = matches.get(token)
        if (!animated) {
          animated = { text: token.text, placements: steps.map(() => null) }
          tokens.push(animated)
        }
        const { line, column, style } = token
        animated.placements[step] = { line, column, style }
        return { token, animated }
      })
    )
  }

  const lines = steps.map((code) => code.split("\n"))
  return {
    tokens,
    columns: Math.max(...lines.flat().map((line) => line.length)),
    lines: Math.max(...lines.map((lines) => lines.length)),
  }
}
