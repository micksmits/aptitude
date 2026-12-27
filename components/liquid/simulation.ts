import { liquids, type LiquidName } from "@/components/liquid/liquids"

export const COLUMNS = 48
export const MAX_DROPS = 16
export const MAX_DRIPS = 5

const STEP = 1 / 120

/** Sizes are in CSS pixels, and y goes up from the bottom. */
type Drop = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  age: number
}

/** Runs down the glass, from the wet edge at the top to the surface. */
type Drip = {
  x: number
  /** The middle of the drop at its lower end. */
  head: number
  radius: number
  /** How thick its trail is. */
  width: number
  speed: number
  /** The speed it's going for now. It sticks and slips on the glass. */
  pace: number
  /** How big the drop gets before it lets go. */
  size: number
  state: "swelling" | "sliding" | "landed"
}

const random = (min: number, max: number) => min + Math.random() * (max - min)

/**
 * The surface is a row of columns joined by springs, so a push on one side
 * travels, bounces off the glass and comes back. Drops that leave the surface
 * make new waves where they land.
 */
export class Simulation {
  width = 1
  height = 1
  time = random(0, 100)
  level = 0
  heights = new Float32Array(COLUMNS)
  drops: Drop[] = []
  drips: Drip[] = []

  private velocities = new Float32Array(COLUMNS)
  private levelVelocity = 0
  private leftover = 0
  private nextNudge = 1.5
  private nextDrip = 0.3

  constructor(readonly liquid: LiquidName) {}

  resize(width: number, height: number) {
    // Keeps what is already moving in place when the card changes size.
    for (const drop of this.drops) drop.x *= width / this.width
    for (const drip of this.drips) {
      drip.x *= width / this.width
      drip.head += height - this.height
    }
    this.level *= this.height > 1 ? height / this.height : 1
    this.width = width
    this.height = height
  }

  /** Tilts all of the liquid to one side. */
  slosh(speed: number) {
    for (let i = 0; i < COLUMNS; i++) {
      this.velocities[i] += speed * ((i / (COLUMNS - 1)) * 2 - 1)
    }
  }

  surfaceAt(x: number) {
    const column = Math.round((x / this.width) * (COLUMNS - 1))
    return this.level + this.heights[Math.max(0, Math.min(COLUMNS - 1, column))]
  }

  /** Moves on by some seconds, towards a level between 0 and 1. */
  advance(seconds: number, target: number) {
    this.leftover += Math.min(seconds, 0.05)
    while (this.leftover >= STEP) {
      this.leftover -= STEP
      this.step(target * this.height)
    }
  }

  /** Skips all movement. */
  settle(target: number) {
    this.level = target * this.height
    this.time = 12
    this.drops = []
    this.drips = []
    this.heights.fill(0)
  }

  private push(x: number, speed: number, radius: number) {
    for (let i = 0; i < COLUMNS; i++) {
      const distance = (i / (COLUMNS - 1)) * this.width - x
      this.velocities[i] += speed * Math.exp(-((distance / radius) ** 2))
    }
  }

  private addDrop(x: number, vx: number, vy: number, radius: number) {
    if (this.drops.length >= MAX_DROPS) return
    const y = this.surfaceAt(x) - radius
    const drop = { x, y, vx, vy, radius, age: 0 }
    if (liquids[this.liquid].gravity < 0) drop.vy *= 0.35
    this.drops.push(drop)
  }

  private addDrip() {
    // Not when it's almost full, and not right next to another one.
    if (this.drips.length >= MAX_DRIPS) return
    if (this.height - this.level < 70) return
    const x = random(0.08, 0.92) * this.width
    if (this.drips.some((drip) => Math.abs(drip.x - x) < 26)) return
    this.drips.push({
      x,
      head: this.height,
      radius: 0,
      width: 0,
      speed: 0,
      pace: 10,
      size: random(2.8, 5.4),
      state: "swelling",
    })
  }

  private moveDrip(drip: Drip) {
    if (drip.state === "swelling") {
      // Gets heavier and sags, until it lets go.
      drip.radius += (drip.size * 1.08 - drip.radius) * 0.9 * STEP
      drip.width = drip.radius * 0.9
      drip.head = this.height - 2 - (drip.radius / drip.size) ** 2 * 11
      if (drip.radius >= drip.size) drip.state = "sliding"
      return
    }

    const wet = drip.radius * 0.78
    if (drip.state === "sliding") {
      if (Math.random() < 0.9 * STEP) {
        drip.pace = Math.random() < 0.35 ? random(3, 9) : random(26, 85)
      }
      drip.speed += (drip.pace - drip.speed) * 2.4 * STEP
      drip.head -= drip.speed * STEP
      // What stays behind on the glass makes the drop smaller.
      drip.radius = Math.max(2.2, drip.radius - drip.speed * 0.004 * STEP)
      drip.width += (wet - drip.width) * 0.8 * STEP
      if (drip.head < this.surfaceAt(drip.x) + drip.radius * 0.5) {
        drip.state = "landed"
        this.push(drip.x, -16 * drip.radius, 9)
      }
      return
    }

    // The drop flows into the pool, and what's left on the glass gets thinner.
    // Below zero it's gone, but its smooth corners need a bit longer.
    drip.head = this.surfaceAt(drip.x) - 5
    drip.radius -= 5 * STEP
    drip.width -= (drip.width > 0 ? 0.5 : 5) * STEP
  }

  private step(target: number) {
    const { tension, damping, gravity, bubbling, dripping } =
      liquids[this.liquid]
    const { heights, velocities, width } = this
    this.time += STEP

    // Rises like it's being poured: a bit too far, then back.
    this.levelVelocity +=
      ((target - this.level) * 9 - this.levelVelocity * 4.2) * STEP
    this.level += this.levelVelocity * STEP

    const spacing = width / (COLUMNS - 1)
    const spread = Math.min(tension * 6, (0.4 * spacing ** 2) / STEP ** 2)
    let mean = 0
    for (let i = 0; i < COLUMNS; i++) {
      const left = heights[Math.max(0, i - 1)]
      const right = heights[Math.min(COLUMNS - 1, i + 1)]
      const curve = (left + right - 2 * heights[i]) / spacing ** 2
      velocities[i] +=
        (curve * spread - heights[i] * 9 - velocities[i] * damping) * STEP
    }
    for (let i = 0; i < COLUMNS; i++) {
      // Neighbors also slow each other down, which rounds off sharp waves.
      const left = velocities[Math.max(0, i - 1)]
      const right = velocities[Math.min(COLUMNS - 1, i + 1)]
      velocities[i] += (left + right - 2 * velocities[i]) * 0.06
      heights[i] += velocities[i] * STEP
      mean += heights[i] / COLUMNS
    }
    const limit = Math.max(10, Math.min(46, this.level * 0.75))
    for (let i = 0; i < COLUMNS; i++) {
      // Liquid can't appear or disappear.
      heights[i] -= mean
      if (Math.abs(heights[i]) > limit) {
        heights[i] = Math.sign(heights[i]) * limit
        velocities[i] *= 0.5
      }
    }

    // It never comes to a complete rest.
    this.nextNudge -= STEP
    if (this.nextNudge < 0) {
      this.nextNudge = random(2.5, 5.5)
      this.slosh(random(28, 60) * (Math.random() < 0.5 ? -1 : 1))
    }
    const rising = Math.min(6, Math.abs(this.levelVelocity) / 14)
    if (Math.random() < (bubbling + rising) * STEP) {
      const x = random(0.1, 0.9) * width
      this.push(x, 70, 11)
      this.addDrop(x, random(-26, 26), random(90, 210), random(2.5, 7))
    }

    if (dripping) {
      this.nextDrip -= STEP
      if (this.nextDrip < 0) {
        this.nextDrip = random(0.9, 3.2)
        this.addDrip()
      }
      for (const drip of this.drips) this.moveDrip(drip)
      this.drips = this.drips.filter(({ width }) => width > -8)
    }

    this.drops = this.drops.filter((drop) => {
      drop.age += STEP
      drop.vy -= gravity * STEP
      if (gravity < 0) {
        // Light drifts, and burns out on its way up.
        drop.vx += Math.sin(drop.age * 3 + drop.radius * 9) * 40 * STEP
        drop.vy *= 1 - 0.9 * STEP
        drop.radius -= 1.5 * STEP
      }
      drop.x += drop.vx * STEP
      drop.y += drop.vy * STEP
      if (drop.x < drop.radius || drop.x > width - drop.radius) {
        drop.vx *= -0.6
        drop.x = Math.max(drop.radius, Math.min(width - drop.radius, drop.x))
      }
      if (drop.radius < 0.6 || drop.y > this.height + 20) return false
      const landed =
        drop.vy < 0 && drop.y < this.surfaceAt(drop.x) - drop.radius
      if (landed) this.push(drop.x, drop.vy * drop.radius * 0.05, 11)
      return !landed
    })
  }
}
