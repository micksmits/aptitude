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
  /** How far the surface can go up or down. */
  maxWave = 46

  private velocities = new Float32Array(COLUMNS)
  /** Speed that is still to come, so that nothing starts with a jerk. */
  private pushes = new Float32Array(COLUMNS)
  private age = 0
  private levelVelocity = 0
  private leftover = 0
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

  /** Makes a bulge, and throws drops up from it. */
  splash(x: number, size: number) {
    for (let i = 0; i < COLUMNS; i++) {
      const distance = (i / (COLUMNS - 1)) * this.width - x
      this.heights[i] += size * Math.exp(-((distance / (size * 2.2)) ** 2))
    }
    for (let i = 0; i < 9; i++) {
      const away = random(-1, 1)
      this.addDrop(
        Math.max(20, Math.min(this.width - 20, x + away * size * 1.5)),
        away * size * 4,
        random(4, 9) * size,
        random(0.06, 0.2) * size
      )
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
      this.pushes[i] += speed * Math.exp(-((distance / radius) ** 2))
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
        this.push(drip.x, -8 * drip.radius, 14)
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
    this.age += STEP

    // Rises quickly, then slows down until it's there.
    this.levelVelocity +=
      ((target - this.level) * 9 - this.levelVelocity * 6) * STEP
    this.level += this.levelVelocity * STEP

    // It never comes to a complete rest, but slowly tilts from side to side.
    const sway =
      Math.min(1, this.age / 4) *
      (28 * Math.sin(this.time * 0.53) + 20 * Math.sin(this.time * 0.87 + 1))

    const spacing = width / (COLUMNS - 1)
    const spread = Math.min(tension * 6, (0.4 * spacing ** 2) / STEP ** 2)
    let mean = 0
    for (let i = 0; i < COLUMNS; i++) {
      const left = heights[Math.max(0, i - 1)]
      const right = heights[Math.min(COLUMNS - 1, i + 1)]
      const curve = (left + right - 2 * heights[i]) / spacing ** 2
      velocities[i] +=
        (curve * spread - heights[i] * 9 - velocities[i] * damping) * STEP
      velocities[i] += sway * ((i / (COLUMNS - 1)) * 2 - 1) * STEP
      const push = this.pushes[i] * 7 * STEP
      velocities[i] += push
      this.pushes[i] -= push
    }
    for (let i = 0; i < COLUMNS; i++) {
      // Neighbors also slow each other down, which rounds off sharp waves.
      const left = velocities[Math.max(0, i - 1)]
      const right = velocities[Math.min(COLUMNS - 1, i + 1)]
      velocities[i] += (left + right - 2 * velocities[i]) * 0.06
      heights[i] += velocities[i] * STEP
      mean += heights[i] / COLUMNS
    }
    const limit = Math.max(10, Math.min(this.maxWave, this.level * 0.75))
    for (let i = 0; i < COLUMNS; i++) {
      // Liquid can't appear or disappear.
      heights[i] -= mean
      if (Math.abs(heights[i]) > limit) {
        heights[i] = Math.sign(heights[i]) * limit
        velocities[i] *= 0.5
      }
    }

    if (Math.random() < bubbling * STEP) {
      const x = random(0.1, 0.9) * width
      this.push(x, 40, 16)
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
        // Below zero only its glow is left, which fades as the radius drops.
        drop.radius -= (1.5 + 1.6 * Math.max(0, 1 - drop.radius)) * STEP
      }
      drop.x += drop.vx * STEP
      drop.y += drop.vy * STEP
      const side = Math.max(0, drop.radius)
      if (drop.x < side || drop.x > width - side) {
        drop.vx *= -0.6
        drop.x = Math.max(side, Math.min(width - side, drop.x))
      }
      if (drop.radius < -300) return false
      const landed =
        drop.vy < 0 && drop.y < this.surfaceAt(drop.x) - drop.radius
      if (landed) this.push(drop.x, drop.vy * drop.radius * 0.03, 16)
      return !landed
    })
  }
}
