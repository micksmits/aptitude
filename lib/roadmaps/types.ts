export type LessonStep = {
  /** What is happening. Put code between backticks. */
  text: string
  /** All the code at this point. The animation shows what changed. */
  code: string
  /** The lines this step is about, from 1. The others are dimmed. */
  focus?: number[]
  /** How long the step shows before the next one starts. */
  seconds: number
  /** Set if this code shouldn't compile. Only used to check the content. */
  fails?: boolean
}

export type Lesson = {
  kind: "lesson"
  slug: string
  title: string
  steps: LessonStep[]
}

export type Checks = {
  /** Everything the program has to print. */
  output?: string
  /** Code that calls the learner's functions, in the challenge's language. */
  tests?: { label: string; code: string }[]
}

export type Challenge = {
  kind: "challenge"
  slug: string
  title: string
  /** Markdown. */
  assignment: string
  starter: string
  /** Never sent to the browser. */
  solution: string
  checks: Checks
}

export type Item = Lesson | Challenge

export type Topic = {
  slug: string
  title: string
  summary: string
  /** Empty for topics that aren't written yet. */
  items: Item[]
}
