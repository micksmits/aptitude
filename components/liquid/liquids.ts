export type LiquidName = "lava" | "metal" | "starlight" | "blood"

type Liquid = {
  /** Its place in the shader. */
  style: number
  /** For browsers without WebGL. */
  color: string
  /** How fast waves travel, and how fast they die out. */
  tension: number
  damping: number
  /** Pulls drops down. Below zero, they float up. */
  gravity: number
  /** Drops that jump out by themselves, per second. */
  bubbling: number
  /** Whether it also runs down the glass from the top. */
  dripping?: boolean
}

export const liquids: Record<LiquidName, Liquid> = {
  lava: {
    style: 0,
    color: "#d9480f",
    tension: 1500,
    damping: 1.5,
    gravity: 520,
    bubbling: 0.8,
  },
  metal: {
    style: 1,
    color: "#6b7280",
    tension: 4200,
    damping: 0.9,
    gravity: 900,
    bubbling: 0.35,
  },
  starlight: {
    style: 2,
    color: "#1c8f8a",
    tension: 1900,
    damping: 0.8,
    gravity: -46,
    bubbling: 1.3,
  },
  blood: {
    style: 3,
    color: "#7f0a12",
    tension: 2200,
    damping: 1.2,
    gravity: 640,
    bubbling: 0.5,
    dripping: true,
  },
}
