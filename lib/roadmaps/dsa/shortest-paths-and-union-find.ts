import type { Item } from "@/lib/roadmaps/types"

export const shortestPathsAndUnionFind: Item[] = [
  {
    kind: "lesson",
    slug: "not-every-road-is-equal",
    title: "Not every road is equal",
    steps: [
      {
        text: "You know how to find the fewest steps: go through the graph with a queue. The shop is one step from home, and so is the park. But a step doesn't say how long it takes.",
        code: `const roads: Record<string, string[]> = {
  home: ["shop", "park"],
  park: ["shop"],
  shop: [],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  for (const next of roads[place]) {
    if (steps.has(next)) continue
    steps.set(next, (steps.get(place) ?? 0) + 1)
    queue.push(next)
  }
}
console.log(steps)`,
        focus: [7, 8, 12],
        seconds: 11,
      },
      {
        text: "So we give every road a number: how many minutes it takes. That's called its weight, and this is a weighted graph. The road from home to the shop is 10 minutes, because it goes around a lake.",
        code: `const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  for (const [next] of roads[place]) {
    if (steps.has(next)) continue
    steps.set(next, (steps.get(place) ?? 0) + 1)
    queue.push(next)
  }
}
console.log(steps)`,
        focus: [1, 2, 3, 10],
        seconds: 11,
      },
      {
        text: "Is it enough to add up the minutes, instead of counting steps? This says that the shop is 10 minutes away.",
        code: `const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const minutes = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  for (const [next, extra] of roads[place]) {
    if (minutes.has(next)) continue
    minutes.set(next, (minutes.get(place) ?? 0) + extra)
    queue.push(next)
  }
}
console.log(minutes)`,
        focus: [7, 10, 11, 12, 16],
        seconds: 12,
      },
      {
        text: "But by way of the park, it's only 2 + 3 = 5 minutes. The first way we find is the one with the fewest steps, and that isn't always the shortest one. By the time we see the better one, we skip it.",
        code: `const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const minutes = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  for (const [next, extra] of roads[place]) {
    if (minutes.has(next)) continue
    minutes.set(next, (minutes.get(place) ?? 0) + extra)
    queue.push(next)
  }
}
console.log(minutes)`,
        focus: [2, 3, 11],
        seconds: 12,
      },
      {
        text: "The queue gives us places in order of steps. What we need is the places in order of minutes. You know something that always gives you the smallest one first.",
        code: `const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const minutes = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  for (const [next, extra] of roads[place]) {
    if (minutes.has(next)) continue
    minutes.set(next, (minutes.get(place) ?? 0) + extra)
    queue.push(next)
  }
}
console.log(minutes)`,
        focus: [9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "how-long-is-this-route",
    title: "How long is this route?",
    assignment:
      'Write `routeLength`. It gets a list of roads, and a route: the towns you pass, in order. It returns how many minutes the whole route takes.\n\n```ts\nconst roads = [\n  ["Oslo", "Moss", 50],\n  ["Moss", "Sarpsborg", 35],\n]\nrouteLength(roads, ["Sarpsborg", "Moss", "Oslo"]) // 85\n```\n\n- You can drive every road both ways, in the same time.\n- There can be more than one road between two towns. Then you take the fastest.\n- If there\'s no road between two towns that follow each other, return `null`.\n- A route with only one town takes 0 minutes.\n- There can be 50,000 roads, and 50,000 towns in the route.',
    starter: `type Road = [from: string, to: string, minutes: number]

function routeLength(roads: Road[], route: string[]): number | null {
  throw new Error("todo")
}

const roads: Road[] = [
  ["Oslo", "Moss", 50],
  ["Moss", "Sarpsborg", 35],
]
console.log(routeLength(roads, ["Sarpsborg", "Moss", "Oslo"]))
`,
    solution: `type Road = [from: string, to: string, minutes: number]

function routeLength(roads: Road[], route: string[]): number | null {
  const graph = new Map<string, Map<string, number>>()
  function link(from: string, to: string, minutes: number) {
    const links = graph.get(from) ?? new Map<string, number>()
    graph.set(from, links)
    links.set(to, Math.min(links.get(to) ?? Infinity, minutes))
  }
  for (const [from, to, minutes] of roads) {
    link(from, to, minutes)
    link(to, from, minutes)
  }

  let total = 0
  for (let index = 1; index < route.length; index++) {
    const minutes = graph.get(route[index - 1])?.get(route[index])
    if (minutes === undefined) return null
    total += minutes
  }
  return total
}

const roads: Road[] = [
  ["Oslo", "Moss", 50],
  ["Moss", "Sarpsborg", 35],
]
console.log(routeLength(roads, ["Sarpsborg", "Moss", "Oslo"]))
`,
    checks: {
      tests: [
        {
          label: "Adds up the roads, in both directions",
          code: `assert.equal(routeLength(roads, ["Sarpsborg", "Moss", "Oslo"]), 85)
assert.equal(routeLength(roads, ["Oslo", "Moss", "Oslo"]), 100)`,
        },
        {
          label: "Takes the fastest of two roads",
          code: `const double: Road[] = [["a", "b", 9], ["b", "a", 4], ["a", "b", 6]]
assert.equal(routeLength(double, ["a", "b"]), 4)
assert.equal(routeLength(double, ["b", "a"]), 4)`,
        },
        {
          label: "Returns null if a road is missing",
          code: `assert.equal(routeLength(roads, ["Oslo", "Sarpsborg"]), null)
assert.equal(routeLength(roads, ["Oslo", "Bergen"]), null)`,
        },
        {
          label: "Works for one town, and for roads of 0 minutes",
          code: `assert.equal(routeLength(roads, ["Oslo"]), 0)
assert.equal(routeLength([["a", "b", 0]], ["a", "b"]), 0)`,
        },
        {
          label: "Is fast for a long route",
          code: `const long = Array.from({ length: 50_000 }, (_, index): Road => ["t" + index, "t" + (index + 1), 2])
const route = Array.from({ length: 50_000 }, (_, index) => "t" + index)
assert.equal(routeLength(long, route), 99_998)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "closest-first",
    title: "Closest first",
    steps: [
      {
        text: "This is Dijkstra's algorithm. Instead of a queue it has a heap, with the places we can go to and how many minutes that takes. This `pop` sorts to keep it short, but gives the same as a real heap.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const heap: Stop[] = [[0, "home"]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place] = stop
  console.log(place, minutes)
}`,
        focus: [7, 8],
        seconds: 12,
      },
      {
        text: "From every place, we add its neighbors, with the total minutes from home. The shop is in the heap twice now: 10 minutes by the long road, and 5 by way of the park.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const heap: Stop[] = [[0, "home"]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place] = stop
  console.log(place, minutes)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next])
  }
}`,
        focus: [7, 8, 9, 10, 11, 17, 18, 19],
        seconds: 13,
      },
      {
        text: "The heap always gives us the closest one first. So the first time a place comes out, that's its shortest time. If it comes out again, we skip it.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const heap: Stop[] = [[0, "home"]]
const best = new Map<string, number>()
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place] = stop
  if (best.has(place)) continue
  best.set(place, minutes)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next])
  }
}
console.log(best)`,
        focus: [14, 17, 18, 23],
        seconds: 12,
      },
      {
        text: "Why can we be so sure? Every other way that's still in the heap already takes just as long, or longer. And going on from there only adds more minutes. So nothing can come in below 5 anymore.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const heap: Stop[] = [[0, "home"]]
const best = new Map<string, number>()
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place] = stop
  if (best.has(place)) continue
  best.set(place, minutes)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next])
  }
}
console.log(best)`,
        focus: [17, 18],
        seconds: 14,
      },
      {
        text: "Every road goes into the heap once at most, and each push and pop is O(log n). So with a real heap, this is O(roads × log roads). That's only a bit more than breadth-first search.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const heap: Stop[] = [[0, "home"]]
const best = new Map<string, number>()
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place] = stop
  if (best.has(place)) continue
  best.set(place, minutes)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next])
  }
}
console.log(best)`,
        focus: [15, 20],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "decided-too-early",
    title: "Decided too early",
    assignment:
      "`shortest` should return the fewest minutes from one place to another. For the shop, that's 5: by way of the park. But it says 10.\n\nSomething is decided too early. Find out what, and fix it.\n\n- The roads only go one way, but you can sometimes drive in a circle.\n- There can be very many ways to get to a place. Don't go on from the same place again and again.\n- If you can't get there, it returns -1. That already works.",
    starter: `type Roads = Record<string, [string, number][]>
type Stop = { place: string; minutes: number }

function shortest(roads: Roads, from: string, to: string): number {
  const heap = new Heap<Stop>((a, b) => a.minutes - b.minutes)
  heap.push({ place: from, minutes: 0 })
  const seen = new Set([from])

  while (true) {
    const stop = heap.pop()
    if (!stop) return -1
    if (stop.place === to) return stop.minutes
    for (const [next, extra] of roads[stop.place]) {
      if (seen.has(next)) continue
      seen.add(next)
      heap.push({ place: next, minutes: stop.minutes + extra })
    }
  }
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const roads: Roads = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}
console.log(shortest(roads, "home", "shop"))
`,
    solution: `type Roads = Record<string, [string, number][]>
type Stop = { place: string; minutes: number }

function shortest(roads: Roads, from: string, to: string): number {
  const heap = new Heap<Stop>((a, b) => a.minutes - b.minutes)
  heap.push({ place: from, minutes: 0 })
  const seen = new Set<string>()

  while (true) {
    const stop = heap.pop()
    if (!stop) return -1
    if (stop.place === to) return stop.minutes
    if (seen.has(stop.place)) continue
    seen.add(stop.place)
    for (const [next, extra] of roads[stop.place]) {
      heap.push({ place: next, minutes: stop.minutes + extra })
    }
  }
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const roads: Roads = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}
console.log(shortest(roads, "home", "shop"))
`,
    checks: {
      tests: [
        {
          label: "Takes the detour if it's faster",
          code: `assert.equal(shortest(roads, "home", "shop"), 5)`,
        },
        {
          label: "Works with a longer detour",
          code: `const long: Roads = {
  a: [["e", 20], ["b", 1], ["d", 9]],
  b: [["c", 1], ["d", 7]],
  c: [["d", 1], ["e", 15]],
  d: [["e", 1]],
  e: [],
}
assert.equal(shortest(long, "a", "e"), 4)`,
        },
        {
          label: "Still works with circles in the roads",
          code: `const circle: Roads = { a: [["b", 1]], b: [["c", 1], ["a", 1]], c: [["a", 1]], d: [] }
assert.equal(shortest(circle, "a", "c"), 2)
assert.equal(shortest(circle, "a", "d"), -1)`,
        },
        {
          label: "Doesn't do the same work again and again",
          code: `const ladder: Roads = { end: [] }
for (let index = 0; index < 40; index++) {
  const next = index === 39 ? "end" : "n" + (index + 1)
  ladder["n" + index] = [[next, 1], ["side" + index, 1]]
  ladder["side" + index] = [[next, 0]]
}
assert.equal(shortest(ladder, "n0", "end"), 40)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-last-to-know",
    title: "The last to know",
    assignment:
      "School is closed tomorrow, and one person starts to call others. As soon as someone knows, they call everyone on their own list at the same time. A call from 0 to 1 that takes 4 minutes is written as `[0, 1, 4]`.\n\nWrite `lastToKnow`. It returns after how many minutes everyone knows, or `null` if someone never gets a call. In the example, person 2 hears it after 5 minutes by way of 1, and that's the last one.\n\n- People have numbers from 0. There's always at least the person who starts, and they know after 0 minutes.\n- If 0 calls 1, that doesn't mean that 1 calls 0.\n- A call can take 0 minutes.\n- There can be 100,000 people, and 300,000 calls.",
    starter: `type Call = [from: number, to: number, minutes: number]

function lastToKnow(people: number, calls: Call[], start: number): number | null {
  throw new Error("todo")
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const calls: Call[] = [
  [0, 1, 2],
  [1, 2, 3],
  [0, 2, 8],
]
console.log(lastToKnow(3, calls, 0))
`,
    solution: `type Call = [from: number, to: number, minutes: number]

function lastToKnow(people: number, calls: Call[], start: number): number | null {
  const graph: [number, number][][] = Array.from({ length: people }, () => [])
  for (const [from, to, minutes] of calls) graph[from].push([to, minutes])

  const heap = new Heap<[number, number]>((a, b) => a[1] - b[1])
  heap.push([start, 0])
  const knows = new Set<number>()
  while (heap.size > 0) {
    const [person, minutes] = heap.pop() ?? [start, 0]
    if (knows.has(person)) continue
    knows.add(person)
    // They come out in order, so the last new one is the latest.
    if (knows.size === people) return minutes
    for (const [next, extra] of graph[person]) {
      heap.push([next, minutes + extra])
    }
  }
  return null
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const calls: Call[] = [
  [0, 1, 2],
  [1, 2, 3],
  [0, 2, 8],
]
console.log(lastToKnow(3, calls, 0))
`,
    checks: {
      tests: [
        {
          label: "Returns when the last person knows",
          code: `assert.equal(lastToKnow(3, calls, 0), 5)
assert.equal(lastToKnow(4, [[2, 0, 1], [2, 1, 9], [0, 3, 1], [3, 1, 2]], 2), 4)`,
        },
        {
          label: "Returns null if someone never knows",
          code: `assert.equal(lastToKnow(3, calls, 1), null)
assert.equal(lastToKnow(2, [], 0), null)`,
        },
        {
          label: "Works for one person, and for calls of 0 minutes",
          code: `assert.equal(lastToKnow(1, [], 0), 0)
assert.equal(lastToKnow(3, [[0, 1, 0], [1, 2, 0]], 0), 0)`,
        },
        {
          label: "Is fast with 100,000 people",
          code: `const many: Call[] = []
for (let person = 99_999; person > 0; person--) {
  many.push([0, person, person * 10])
  many.push([person, (person * 7919) % 100_000, 1_000_000])
  if (person < 99_999) many.push([person, person + 1, 3])
}
// Person 1 knows after 10 minutes, and then it takes 3 for each next one.
assert.equal(lastToKnow(100_000, many, 0), 10 + 99_998 * 3)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-way-back",
    title: "The way back",
    steps: [
      {
        text: "Knowing that it's 5 minutes is nice, but which way do you go? For each place, we also note where we came from. So everything in the heap gets a third value.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string, from: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const cameFrom = new Map<string, string>()
const heap: Stop[] = [[0, "home", ""]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place, from] = stop
  if (cameFrom.has(place)) continue
  cameFrom.set(place, from)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next, place])
  }
}
console.log(cameFrom)`,
        focus: [13, 14, 16, 18, 20],
        seconds: 11,
      },
      {
        text: "We only write it down when a place comes out of the heap for the first time, because then we know that it's the shortest way. So the shop has `park`, and not `home`.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string, from: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const cameFrom = new Map<string, string>()
const heap: Stop[] = [[0, "home", ""]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place, from] = stop
  if (cameFrom.has(place)) continue
  cameFrom.set(place, from)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next, place])
  }
}
console.log(cameFrom)`,
        focus: [17, 18],
        seconds: 11,
      },
      {
        text: "Now we walk backwards: from the shop to where we came from, and so on, until there's nothing before it. That's why home has an empty text.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string, from: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const cameFrom = new Map<string, string>()
const heap: Stop[] = [[0, "home", ""]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place, from] = stop
  if (cameFrom.has(place)) continue
  cameFrom.set(place, from)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next, place])
  }
}
const path = []
for (let at = "shop"; at; at = cameFrom.get(at) ?? "") {
  path.push(at)
}
console.log(path.join(" < "))`,
        focus: [23, 24, 25, 26, 27],
        seconds: 12,
      },
      {
        text: "That gives us the route from the end to the start. So we turn it around, and it's done.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string, from: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const cameFrom = new Map<string, string>()
const heap: Stop[] = [[0, "home", ""]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place, from] = stop
  if (cameFrom.has(place)) continue
  cameFrom.set(place, from)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next, place])
  }
}
const path = []
for (let at = "shop"; at; at = cameFrom.get(at) ?? "") {
  path.push(at)
}
console.log(path.reverse().join(" > "))`,
        focus: [27],
        seconds: 8,
      },
      {
        text: "You could also keep the whole route in the heap for every place. But then you copy it at every step. One link back for each place is enough, and it works for breadth-first search too.",
        code: `// Slow but short: use your own heap instead.
type Stop = [minutes: number, place: string, from: string]
function pop(heap: Stop[]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const roads: Record<string, [string, number][]> = {
  home: [["shop", 10], ["park", 2]],
  park: [["shop", 3]],
  shop: [],
}

const cameFrom = new Map<string, string>()
const heap: Stop[] = [[0, "home", ""]]
for (let stop = pop(heap); stop; stop = pop(heap)) {
  const [minutes, place, from] = stop
  if (cameFrom.has(place)) continue
  cameFrom.set(place, from)
  for (const [next, extra] of roads[place]) {
    heap.push([minutes + extra, next, place])
  }
}
const path = []
for (let at = "shop"; at; at = cameFrom.get(at) ?? "") {
  path.push(at)
}
console.log(path.reverse().join(" > "))`,
        focus: [13],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "road-works",
    title: "Road works",
    assignment:
      'Write a route planner. `plan` returns the towns on the fastest route from one town to another, including both. But some towns are closed because of road works, and you can\'t drive through those.\n\nIn the example, the fastest way goes through Moss, but it\'s closed. So the answer is `["Oslo", "Drammen", "Horten"]`.\n\n- You can drive every road both ways.\n- If there\'s no route, return `null`.\n- If you\'re already there, the route is only that town.\n- The start and the end are never closed. They may not have any roads.\n- There\'s never more than one fastest route.',
    starter: `type Road = [from: string, to: string, minutes: number]

function plan(
  roads: Road[],
  closed: string[],
  from: string,
  to: string
): string[] | null {
  throw new Error("todo")
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const roads: Road[] = [
  ["Oslo", "Moss", 50],
  ["Moss", "Horten", 30],
  ["Oslo", "Drammen", 40],
  ["Drammen", "Horten", 55],
]
console.log(plan(roads, ["Moss"], "Oslo", "Horten"))
`,
    solution: `type Road = [from: string, to: string, minutes: number]

function plan(
  roads: Road[],
  closed: string[],
  from: string,
  to: string
): string[] | null {
  const graph = new Map<string, [string, number][]>()
  for (const [a, b] of roads) {
    graph.set(a, [])
    graph.set(b, [])
  }
  for (const [a, b, minutes] of roads) {
    graph.get(a)?.push([b, minutes])
    graph.get(b)?.push([a, minutes])
  }

  type Stop = { town: string; minutes: number; before: string | null }
  const heap = new Heap<Stop>((a, b) => a.minutes - b.minutes)
  heap.push({ town: from, minutes: 0, before: null })
  const cameFrom = new Map<string, string | null>()
  const skip = new Set(closed)

  while (!cameFrom.has(to)) {
    const stop = heap.pop()
    if (!stop) return null
    const { town, minutes, before } = stop
    if (cameFrom.has(town)) continue
    cameFrom.set(town, before)
    for (const [next, extra] of graph.get(town) ?? []) {
      if (skip.has(next)) continue
      heap.push({ town: next, minutes: minutes + extra, before: town })
    }
  }

  const route: string[] = []
  let at: string | null = to
  while (at !== null) {
    route.push(at)
    at = cameFrom.get(at) ?? null
  }
  return route.reverse()
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const roads: Road[] = [
  ["Oslo", "Moss", 50],
  ["Moss", "Horten", 30],
  ["Oslo", "Drammen", 40],
  ["Drammen", "Horten", 55],
]
console.log(plan(roads, ["Moss"], "Oslo", "Horten"))
`,
    checks: {
      tests: [
        {
          label: "Finds the fastest route",
          code: `assert.deepEqual(plan(roads, [], "Oslo", "Horten"), ["Oslo", "Moss", "Horten"])
assert.deepEqual(plan(roads, [], "Horten", "Oslo"), ["Horten", "Moss", "Oslo"])`,
        },
        {
          label: "Goes around closed towns",
          code: `assert.deepEqual(plan(roads, ["Moss"], "Oslo", "Horten"), ["Oslo", "Drammen", "Horten"])`,
        },
        {
          label: "Doesn't mind more stops if that's faster",
          code: `const many: Road[] = [["a", "e", 10], ["a", "c", 5], ["b", "a", 1], ["b", "c", 1], ["c", "d", 1], ["e", "d", 1]]
assert.deepEqual(plan(many, [], "a", "e"), ["a", "b", "c", "d", "e"])
assert.deepEqual(plan(many, ["b"], "a", "e"), ["a", "c", "d", "e"])`,
        },
        {
          label: "Returns null if there's no route",
          code: `assert.equal(plan(roads, ["Moss", "Drammen"], "Oslo", "Horten"), null)
assert.equal(plan(roads, [], "Oslo", "Bergen"), null)`,
        },
        {
          label: "Works if you're already there",
          code: `assert.deepEqual(plan(roads, [], "Oslo", "Oslo"), ["Oslo"])
assert.deepEqual(plan([], [], "Bergen", "Bergen"), ["Bergen"])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-easiest-hike",
    title: "The easiest hike",
    assignment:
      "You're hiking with someone who doesn't like steep paths. The map has the height of every square. You start at the top left, go to the bottom right, and can go right, down, left and up.\n\nHow far you walk doesn't matter. How hard a route is, depends only on its **steepest step**: the largest difference in height, up or down, between two squares after each other.\n\nWrite `easiest`. It returns the steepest step of the easiest route.\n\n```\n1  2  9\n8  3  9\n9  4  5\n```\n\nHere it's 1: go by way of 1, 2, 3, 4 and 5.\n\n- A map with one square gives 0.\n- The map can be 200 by 200.",
    starter: `function easiest(heights: number[][]): number {
  throw new Error("todo")
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

console.log(easiest([[1, 2, 9], [8, 3, 9], [9, 4, 5]]))
`,
    solution: `function easiest(heights: number[][]): number {
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const lastRow = heights.length - 1
  const lastCol = heights[0].length - 1

  type Place = { row: number; col: number; steepest: number }
  const heap = new Heap<Place>((a, b) => a.steepest - b.steepest)
  heap.push({ row: 0, col: 0, steepest: 0 })
  const seen = new Set<string>()

  while (true) {
    const place = heap.pop()
    if (!place) return 0
    const { row, col, steepest } = place
    if (row === lastRow && col === lastCol) return steepest
    const key = row + "," + col
    if (seen.has(key)) continue
    seen.add(key)
    for (const [down, right] of moves) {
      const [r, c] = [row + down, col + right]
      const height = heights[r]?.[c]
      if (height === undefined) continue
      const step = Math.abs(height - heights[row][col])
      heap.push({ row: r, col: c, steepest: Math.max(steepest, step) })
    }
  }
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

console.log(easiest([[1, 2, 9], [8, 3, 9], [9, 4, 5]]))
`,
    checks: {
      tests: [
        {
          label: "Finds the easiest route",
          code: `assert.equal(easiest([[1, 2, 9], [8, 3, 9], [9, 4, 5]]), 1)
assert.equal(easiest([[1, 5], [4, 6]]), 3)`,
        },
        {
          label: "Would rather walk far than steep",
          code: `const heights = [
  [1, 9, 1, 1, 1],
  [2, 9, 2, 9, 2],
  [3, 9, 3, 9, 3],
  [4, 9, 4, 9, 4],
  [5, 5, 5, 9, 5],
]
assert.equal(easiest(heights), 1)`,
        },
        {
          label: "Counts going down too",
          code: `assert.equal(easiest([[9, 2, 1]]), 7)`,
        },
        {
          label: "Doesn't add up the steps",
          code: `assert.equal(easiest([[0, 2, 4, 6], [5, 5, 5, 6]]), 2)`,
        },
        {
          label: "Works for one square, and for 200 by 200",
          code: `assert.equal(easiest([[7]]), 0)
const large = Array.from({ length: 200 }, (_, row) =>
  Array.from({ length: 200 }, (_, col) => (row * 31 + col * 17) % 10)
)
large[199][199] = 50
assert.equal(easiest(large), 50 - Math.max(large[198][199], large[199][198]))`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "below-zero",
    title: "Below zero",
    steps: [
      {
        text: "An electric car uses energy, but going downhill it gets some back. So a road can have a weight below zero. From a to b costs 4. By way of c, it's 5 and then -3. That's only 2.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
]

console.log(5 - 3)`,
        focus: [1, 2, 3, 4, 5],
        seconds: 13,
      },
      {
        text: "Dijkstra gets this wrong. b comes out of the heap at 4, before c does at 5, and then b is final. It counts on it that going on never makes a route cheaper. Here, it does.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
]

console.log(5 - 3)`,
        focus: [2, 3],
        seconds: 13,
      },
      {
        text: "Bellman-Ford doesn't try to be clever. It goes through all the roads, and asks each time: is this a cheaper way to get there? After one round, b is still 4, because we looked at c to b too soon.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
]

const best: Record<string, number> = {
  a: 0, b: Infinity, c: Infinity,
}
for (const [from, to, cost] of roads) {
  best[to] = Math.min(best[to], best[from] + cost)
}
console.log(best)`,
        focus: [7, 8, 9, 10, 11, 12, 13],
        seconds: 13,
      },
      {
        text: "So we do it again. After two rounds, every route of at most two roads has been counted. The cheapest route never needs more roads than the number of places minus 1. Here that's 2 rounds.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
]

const best: Record<string, number> = {
  a: 0, b: Infinity, c: Infinity,
}
for (let round = 1; round <= 2; round++) {
  for (const [from, to, cost] of roads) {
    best[to] = Math.min(best[to], best[from] + cost)
  }
}
console.log(best)`,
        focus: [10, 11, 12, 13],
        seconds: 14,
      },
      {
        text: "Now there's also a road from b to a, for -4. Going around costs 5 - 3 - 4 = -2, so every time you go around it's cheaper. There is no cheapest route. You notice, because one more round still changes something.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
  ["b", "a", -4],
]

const best: Record<string, number> = {
  a: 0, b: Infinity, c: Infinity,
}
for (let round = 1; round <= 2; round++) {
  for (const [from, to, cost] of roads) {
    best[to] = Math.min(best[to], best[from] + cost)
  }
}
console.log(best)
const cheaper = roads.some(
  ([a, b, cost]) => best[a] + cost < best[b]
)
console.log(cheaper)`,
        focus: [5, 17, 18, 19, 20],
        seconds: 14,
      },
      {
        text: "Every round goes through all the roads. So it's O(places × roads), which is a lot slower than Dijkstra. Only use it if there are weights below zero, or if the number of steps matters.",
        code: `const roads: [string, string, number][] = [
  ["c", "b", -3],
  ["a", "b", 4],
  ["a", "c", 5],
  ["b", "a", -4],
]

const best: Record<string, number> = {
  a: 0, b: Infinity, c: Infinity,
}
for (let round = 1; round <= 2; round++) {
  for (const [from, to, cost] of roads) {
    best[to] = Math.min(best[to], best[from] + cost)
  }
}
console.log(best)
const cheaper = roads.some(
  ([a, b, cost]) => best[a] + cost < best[b]
)
console.log(cheaper)`,
        focus: [11, 12],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "not-too-many-flights",
    title: "Not too many flights",
    assignment:
      "You want to fly somewhere as cheaply as possible, but you don't want to change planes all day. Write `cheapest`. It returns the lowest price from one city to another with **at most** `most` flights, or `null` if that's not possible.\n\nIn the example, you pay 300 with 2 flights. With 1 flight it's 500, and with 3 it's 250.\n\n- Every flight goes one way.\n- If you're already there, it costs 0, also with 0 flights.\n- There can be 300 cities and 20,000 flights.\n\nYou can solve this in more than one way. There's a `Heap` if you want it, but you don't have to use it.",
    starter: `type Flight = [from: string, to: string, price: number]

function cheapest(
  flights: Flight[],
  from: string,
  to: string,
  most: number
): number | null {
  throw new Error("todo")
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const flights: Flight[] = [
  ["Oslo", "Tokyo", 500],
  ["Oslo", "Paris", 100],
  ["Paris", "Tokyo", 200],
  ["Oslo", "Riga", 20],
  ["Riga", "Paris", 30],
]
for (const most of [1, 2, 3]) {
  console.log(most, cheapest(flights, "Oslo", "Tokyo", most))
}
`,
    solution: `type Flight = [from: string, to: string, price: number]

function cheapest(
  flights: Flight[],
  from: string,
  to: string,
  most: number
): number | null {
  let best = new Map([[from, 0]])
  for (let round = 1; round <= most; round++) {
    // Only look at prices from the round before. Otherwise, one round could
    // take two flights after each other.
    const next = new Map(best)
    for (const [a, b, price] of flights) {
      const total = (best.get(a) ?? Infinity) + price
      if (total < (next.get(b) ?? Infinity)) next.set(b, total)
    }
    best = next
  }
  return best.get(to) ?? null
}

// Your heap from before. \`compare\` works like the one for \`sort\`.
class Heap<T> {
  items: T[] = []
  compare: (a: T, b: T) => number

  constructor(compare: (a: T, b: T) => number) {
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  peek(): T | undefined {
    return this.items[0]
  }

  push(item: T) {
    let at = this.items.push(item) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.compare(this.items[at], this.items[parent]) >= 0) break
      this.swap(at, parent)
      at = parent
    }
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    this.swap(0, this.size - 1)
    const top = this.items.pop()
    let at = 0
    while (at * 2 + 1 < this.size) {
      let child = at * 2 + 1
      const right = child + 1
      if (
        right < this.size &&
        this.compare(this.items[right], this.items[child]) < 0
      ) {
        child = right
      }
      if (this.compare(this.items[at], this.items[child]) <= 0) break
      this.swap(at, child)
      at = child
    }
    return top
  }

  swap(a: number, b: number) {
    const item = this.items[a]
    this.items[a] = this.items[b]
    this.items[b] = item
  }
}

const flights: Flight[] = [
  ["Oslo", "Tokyo", 500],
  ["Oslo", "Paris", 100],
  ["Paris", "Tokyo", 200],
  ["Oslo", "Riga", 20],
  ["Riga", "Paris", 30],
]
for (const most of [1, 2, 3]) {
  console.log(most, cheapest(flights, "Oslo", "Tokyo", most))
}
`,
    checks: {
      tests: [
        {
          label: "Finds the lowest price for each number of flights",
          code: `const prices = [1, 2, 3, 9].map((most) => cheapest(flights, "Oslo", "Tokyo", most))
assert.deepEqual(prices, [500, 300, 250, 250])`,
        },
        {
          label: "Never takes too many flights",
          code: `const row: Flight[] = [["a", "b", 1], ["b", "c", 1], ["c", "d", 1], ["a", "d", 90]]
assert.equal(cheapest(row, "a", "d", 2), 90)
assert.equal(cheapest(row, "a", "d", 3), 3)
assert.equal(cheapest(row, "a", "c", 1), null)
const detour: Flight[] = [["a", "b", 1], ["b", "c", 1], ["a", "c", 5], ["c", "d", 1]]
assert.equal(cheapest(detour, "a", "d", 2), 6)`,
        },
        {
          label: "Returns null if you can't get there",
          code: `assert.equal(cheapest(flights, "Tokyo", "Oslo", 5), null)
assert.equal(cheapest(flights, "Oslo", "Tokyo", 0), null)`,
        },
        {
          label: "Costs nothing if you're already there",
          code: `assert.equal(cheapest(flights, "Oslo", "Oslo", 0), 0)
assert.equal(cheapest([["a", "b", 5], ["b", "a", 5]], "a", "a", 2), 0)`,
        },
        {
          label: "Is fast with 20,000 flights",
          code: `const many: Flight[] = []
for (let index = 0; index < 20_000; index++) {
  const a = index % 300
  const step = (index % 67) + 1
  many.push(["c" + a, "c" + ((a + step) % 300), step * step])
}
assert.equal(cheapest(many, "c0", "c200", 100), 400)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "who-belongs-together",
    title: "Who belongs together?",
    steps: [
      {
        text: "Five computers, and no cables yet. We want to know which ones are connected, while we keep adding cables. In `parent`, every computer points to another one, or to itself. Now everyone is a group of their own.",
        code: `const parent = [0, 1, 2, 3, 4]
console.log(parent.join(" "))`,
        focus: [1],
        seconds: 12,
      },
      {
        text: "`find` follows the links until something points to itself. That's the root, and it stands for the whole group. So these are trees, but upside down: children point to their parent.",
        code: `const parent = [0, 1, 2, 3, 4]

function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

console.log(find(3))`,
        focus: [3, 4, 5, 6, 8],
        seconds: 13,
      },
      {
        text: "To put two groups together, you only change one link: the root of one group now points to the root of the other. This is called a union. Here, 0 goes with 1, and 2 with 3.",
        code: `const parent = [0, 1, 2, 3, 4]

function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

function union(a: number, b: number) {
  parent[find(a)] = find(b)
}

union(0, 1)
union(2, 3)
console.log(parent.join(" "))`,
        focus: [8, 9, 10, 12, 13, 14],
        seconds: 12,
      },
      {
        text: "Are two computers connected? Then they have the same root. 0 and 1 both end up at 1, so that's true. 0 and 2 aren't connected yet.",
        code: `const parent = [0, 1, 2, 3, 4]

function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

function union(a: number, b: number) {
  parent[find(a)] = find(b)
}

union(0, 1)
union(2, 3)
console.log(find(0) === find(1), find(0) === find(2))`,
        focus: [14],
        seconds: 12,
      },
      {
        text: "A cable between 1 and 2 brings the groups together. We change one link, and all four have the same root. That's why it matters that you link the roots, and not 1 and 2 themselves.",
        code: `const parent = [0, 1, 2, 3, 4]

function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

function union(a: number, b: number) {
  parent[find(a)] = find(b)
}

union(0, 1)
union(2, 3)
union(1, 2)
console.log(find(0) === find(1), find(0) === find(2))`,
        focus: [14],
        seconds: 12,
      },
      {
        text: "You could also search the graph again after each cable, but that takes longer and longer. With union-find you never have to. It only can't do one thing: take a cable away again.",
        code: `const parent = [0, 1, 2, 3, 4]

function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

function union(a: number, b: number) {
  parent[find(a)] = find(b)
}

union(0, 1)
union(2, 3)
union(1, 2)
console.log(find(0) === find(1), find(0) === find(2))`,
        focus: [9],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-first-spare-cable",
    title: "The first spare cable",
    assignment:
      "Cables are put in one by one, between computers with numbers from 0. A cable is a spare one if its two computers were already connected, directly or by way of others.\n\nWrite `firstSpare`. It returns the index of the first spare cable, or -1 if there is none.\n\n```ts\nfirstSpare(4, [[0, 1], [2, 3], [1, 2], [3, 0], [0, 2]])\n```\n\nThis returns 3. After the first three cables, 3 and 0 are already connected.\n\n- A cable from a computer to itself is always a spare one.\n- The first number is how many computers there are.",
    starter: `function firstSpare(computers: number, cables: [number, number][]): number {
  throw new Error("todo")
}

console.log(firstSpare(4, [[0, 1], [2, 3], [1, 2], [3, 0], [0, 2]]))
`,
    solution: `function firstSpare(computers: number, cables: [number, number][]): number {
  const parent = Array.from({ length: computers }, (_, index) => index)
  function find(item: number) {
    while (parent[item] !== item) item = parent[item]
    return item
  }

  for (const [index, [a, b]] of cables.entries()) {
    const [rootA, rootB] = [find(a), find(b)]
    if (rootA === rootB) return index
    parent[rootA] = rootB
  }
  return -1
}

console.log(firstSpare(4, [[0, 1], [2, 3], [1, 2], [3, 0], [0, 2]]))
`,
    checks: {
      tests: [
        {
          label: "Finds the first spare cable",
          code: `assert.equal(firstSpare(4, [[0, 1], [2, 3], [1, 2], [3, 0], [0, 2]]), 3)`,
        },
        {
          label: "Sees two cables between the same computers",
          code: `assert.equal(firstSpare(3, [[0, 1], [1, 0], [1, 2]]), 1)
assert.equal(firstSpare(2, [[1, 1], [0, 1]]), 0)`,
        },
        {
          label: "Doesn't mind computers that were both used before",
          code: `assert.equal(firstSpare(6, [[0, 1], [2, 3], [4, 5], [1, 3], [5, 0]]), -1)`,
        },
        {
          label: "Remembers everything that was connected",
          code: `const cables: [number, number][] = [[0, 1], [0, 2], [3, 4], [3, 5], [1, 4], [6, 0], [2, 5]]
assert.equal(firstSpare(7, cables), 6)`,
        },
        {
          label: "Works without cables",
          code: `assert.equal(firstSpare(3, []), -1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "shorter-ways-up",
    title: "Shorter ways up",
    steps: [
      {
        text: "These trees can get very tall. We connect 1000 computers in a row, and each time, the whole group goes below the new one. So from 0 it's 999 links to the root, and `find` is as slow as a linked list.",
        code: `const parent = Array.from({ length: 1000 }, (_, item) => item)
let links = 0

function find(item: number) {
  while (parent[item] !== item) {
    item = parent[item]
    links++
  }
  return item
}

function union(a: number, b: number) {
  parent[find(a)] = find(b)
}

for (let item = 1; item < 1000; item++) union(item - 1, item)
links = 0
find(0)
console.log(links)`,
        focus: [13, 16, 18],
        seconds: 13,
      },
      {
        text: "The first trick is called union by size. We keep the size of every group, and the small one goes below the large one. Now it's only one link.",
        code: `const parent = Array.from({ length: 1000 }, (_, item) => item)
const size = parent.map(() => 1)
let links = 0

function find(item: number) {
  while (parent[item] !== item) {
    item = parent[item]
    links++
  }
  return item
}

function union(a: number, b: number) {
  let [small, large] = [find(a), find(b)]
  if (small === large) return
  if (size[small] > size[large]) [small, large] = [large, small]
  parent[small] = large
  size[large] += size[small]
}

for (let item = 1; item < 1000; item++) union(item - 1, item)
links = 0
find(0)
console.log(links)`,
        focus: [2, 14, 15, 16, 17, 18],
        seconds: 13,
      },
      {
        text: "Can they still get tall? Your way up only gets a link longer if your group goes below a group that's at least as large. So then your group at least doubles. With 1000 items, that can happen 9 times.",
        code: `const parent = Array.from({ length: 1000 }, (_, item) => item)
const size = parent.map(() => 1)
let links = 0

function find(item: number) {
  while (parent[item] !== item) {
    item = parent[item]
    links++
  }
  return item
}

function union(a: number, b: number) {
  let [small, large] = [find(a), find(b)]
  if (small === large) return
  if (size[small] > size[large]) [small, large] = [large, small]
  parent[small] = large
  size[large] += size[small]
}

for (let item = 1; item < 1000; item++) union(item - 1, item)
links = 0
find(0)
console.log(links)`,
        focus: [16, 18],
        seconds: 14,
      },
      {
        text: "The second trick is path compression: use the walk up to make the next one shorter. Here, every item we pass skips one, and points to the parent of its parent. Do that, and long ways get shorter by themselves.",
        code: `const parent = Array.from({ length: 1000 }, (_, item) => item)
const size = parent.map(() => 1)
let links = 0

function find(item: number) {
  while (parent[item] !== item) {
    parent[item] = parent[parent[item]]
    item = parent[item]
    links++
  }
  return item
}

function union(a: number, b: number) {
  let [small, large] = [find(a), find(b)]
  if (small === large) return
  if (size[small] > size[large]) [small, large] = [large, small]
  parent[small] = large
  size[large] += size[small]
}

for (let item = 1; item < 1000; item++) union(item - 1, item)
links = 0
find(0)
console.log(links)`,
        focus: [7],
        seconds: 14,
      },
      {
        text: "With both tricks, a `find` takes only a few steps, even with billions of items. It's not exactly O(1), but you'll never notice. This is as fast as you'd want it to be.",
        code: `const parent = Array.from({ length: 1000 }, (_, item) => item)
const size = parent.map(() => 1)
let links = 0

function find(item: number) {
  while (parent[item] !== item) {
    parent[item] = parent[parent[item]]
    item = parent[item]
    links++
  }
  return item
}

function union(a: number, b: number) {
  let [small, large] = [find(a), find(b)]
  if (small === large) return
  if (size[small] > size[large]) [small, large] = [large, small]
  parent[small] = large
  size[large] += size[small]
}

for (let item = 1; item < 1000; item++) union(item - 1, item)
links = 0
find(0)
console.log(links)`,
        focus: [7, 17],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "one-person-many-addresses",
    title: "One person, many addresses",
    assignment:
      'A web shop has accounts, each with a list of email addresses. If two accounts share an address, they belong to the same person. Write `mergeAccounts`, which returns one list for each person, with all their addresses.\n\n```ts\nmergeAccounts([\n  ["ada@home", "ada@work"],\n  ["linus@home"],\n  ["ada@school", "ada@work"],\n])\n```\n\nThis returns `[["ada@home", "ada@school", "ada@work"], ["linus@home"]]`.\n\n- Accounts can also belong together by way of others: if A shares one with B, and B another one with C, all three are the same person.\n- Every address is in the answer once, and the addresses of a person are sorted from a to z. `sort()` does that.\n- The people are in the order of their first account.\n- Every account has at least one address. There can be 50,000 accounts.',
    starter: `function mergeAccounts(accounts: string[][]): string[][] {
  throw new Error("todo")
}

const accounts = [
  ["ada@home", "ada@work"],
  ["linus@home"],
  ["ada@school", "ada@work"],
]
console.log(mergeAccounts(accounts))
`,
    solution: `function mergeAccounts(accounts: string[][]): string[][] {
  const parent = accounts.map((_, account) => account)
  const size = accounts.map(() => 1)

  function find(item: number) {
    while (parent[item] !== item) {
      parent[item] = parent[parent[item]]
      item = parent[item]
    }
    return item
  }

  function union(a: number, b: number) {
    let [small, large] = [find(a), find(b)]
    if (small === large) return
    if (size[small] > size[large]) [small, large] = [large, small]
    parent[small] = large
    size[large] += size[small]
  }

  const owner = new Map<string, number>()
  accounts.forEach((addresses, account) => {
    for (const address of addresses) {
      union(owner.get(address) ?? account, account)
      owner.set(address, account)
    }
  })

  // A Map keeps the order in which you add things.
  const people = new Map<number, Set<string>>()
  accounts.forEach((addresses, account) => {
    const root = find(account)
    const all = people.get(root) ?? new Set<string>()
    people.set(root, all)
    for (const address of addresses) all.add(address)
  })
  return [...people.values()].map((all) => [...all].sort())
}

const accounts = [
  ["ada@home", "ada@work"],
  ["linus@home"],
  ["ada@school", "ada@work"],
]
console.log(mergeAccounts(accounts))
`,
    checks: {
      tests: [
        {
          label: "Merges accounts that share an address",
          code: `assert.deepEqual(mergeAccounts(accounts), [
  ["ada@home", "ada@school", "ada@work"],
  ["linus@home"],
])`,
        },
        {
          label: "Merges by way of other accounts",
          code: `const chain = [["a", "b"], ["x"], ["c", "d"], ["y", "x"], ["b", "c"]]
assert.deepEqual(mergeAccounts(chain), [
  ["a", "b", "c", "d"],
  ["x", "y"],
])`,
        },
        {
          label: "Merges if the link comes last",
          code: `const late = [["z"], ["m"], ["k"], ["k", "z"]]
assert.deepEqual(mergeAccounts(late), [["k", "z"], ["m"]])`,
        },
        {
          label: "Works if there is nothing to merge",
          code: `assert.deepEqual(mergeAccounts([["b", "a", "b"], ["c"]]), [["a", "b"], ["c"]])
assert.deepEqual(mergeAccounts([]), [])`,
        },
        {
          label: "Is fast with 50,000 accounts",
          code: `const many = Array.from({ length: 50_000 }, (_, index) => {
  const group = index % 25_000
  return ["p" + group, "q" + index]
})
const people = mergeAccounts(many)
assert.equal(people.length, 25_000)
assert.deepEqual(people[7], ["p7", "q25007", "q7"])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "closing-the-bridges",
    title: "Closing the bridges",
    assignment:
      "Between some islands, there are bridges. They get old, and close one after another. After each one, the mayor wants to know in how many separate parts the islands are.\n\nWrite `partsAfter`. It gets the number of islands, the bridges, and `closing`: the indexes of the bridges that close, in that order. It returns a list with the number of parts after each closing.\n\n```ts\npartsAfter(4, [[0, 1], [1, 2], [2, 0]], [0, 2, 1])\n```\n\nThis returns `[2, 3, 4]`. At first there are two parts: 0, 1 and 2 together, and 3 alone. After bridge 0 closes, that's still the same, because of the other way around.\n\n- Not every bridge has to close.\n- A bridge never closes twice.\n- There can be 100,000 islands and 100,000 bridges, and all of them can close. So counting the parts again each time takes too long.",
    starter: `type Bridge = [a: number, b: number]

function partsAfter(
  islands: number,
  bridges: Bridge[],
  closing: number[]
): number[] {
  throw new Error("todo")
}

console.log(partsAfter(4, [[0, 1], [1, 2], [2, 0]], [0, 2, 1]))
`,
    solution: `type Bridge = [a: number, b: number]

function partsAfter(
  islands: number,
  bridges: Bridge[],
  closing: number[]
): number[] {
  const parent = Array.from({ length: islands }, (_, island) => island)
  const size = parent.map(() => 1)
  let parts = islands

  function find(item: number) {
    while (parent[item] !== item) {
      parent[item] = parent[parent[item]]
      item = parent[item]
    }
    return item
  }

  function open([a, b]: Bridge) {
    let [small, large] = [find(a), find(b)]
    if (small === large) return
    if (size[small] > size[large]) [small, large] = [large, small]
    parent[small] = large
    size[large] += size[small]
    parts--
  }

  // Go back in time: start at the end, and open the bridges again.
  const closed = new Set(closing)
  bridges.forEach((bridge, index) => {
    if (!closed.has(index)) open(bridge)
  })
  const counts: number[] = []
  for (const index of closing.toReversed()) {
    counts.push(parts)
    open(bridges[index])
  }
  return counts.reverse()
}

console.log(partsAfter(4, [[0, 1], [1, 2], [2, 0]], [0, 2, 1]))
`,
    checks: {
      tests: [
        {
          label: "Counts the parts after each closing",
          code: `assert.deepEqual(partsAfter(4, [[0, 1], [1, 2], [2, 0]], [0, 2, 1]), [2, 3, 4])`,
        },
        {
          label: "Works if some bridges stay open",
          code: `assert.deepEqual(partsAfter(5, [[0, 1], [1, 2], [3, 4], [2, 3]], [3, 0]), [2, 3])`,
        },
        {
          label: "Works with two bridges in the same place",
          code: `assert.deepEqual(partsAfter(2, [[0, 1], [1, 0]], [1, 0]), [1, 2])
assert.deepEqual(partsAfter(3, [[0, 1]], []), [])`,
        },
        {
          label: "Is fast with 100,000 bridges",
          code: `const bridges = Array.from({ length: 99_999 }, (_, index): Bridge => [index, index + 1])
const closing = bridges.map((_, index) => (index * 7919) % 99_999)
const counts = partsAfter(100_000, bridges, closing)
assert.equal(counts.length, 99_999)
assert(counts.every((count, index) => count === index + 2), "A count is wrong.")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-cheapest-network",
    title: "The cheapest network",
    steps: [
      {
        text: "Four villages want internet. These are the cables you could put in, each with a price. Everyone has to be connected, directly or by way of others, and it has to be as cheap as possible.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

console.log(cables.length)`,
        focus: [1, 2, 3],
        seconds: 12,
      },
      {
        text: "You never need a circle: you can take out one cable, and everyone is still connected. So the answer is a tree. It's called a minimum spanning tree, and it has one cable less than there are villages.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

console.log(cables.length)`,
        focus: [2],
        seconds: 12,
      },
      {
        text: "Kruskal's algorithm starts with the cheapest cable. So first we sort them by price.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

cables.sort((a, b) => a[2] - b[2])
console.log(cables.map(([, , price]) => price).join(" "))`,
        focus: [5, 6],
        seconds: 9,
      },
      {
        text: "Then we take them one by one, but only if the two villages aren't connected yet. You know what's good at that: union-find. This is the short version, without the two tricks.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

cables.sort((a, b) => a[2] - b[2])

const parent = [0, 1, 2, 3]
function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

let total = 0
for (const [a, b, price] of cables) {
  if (find(a) === find(b)) continue
  parent[find(a)] = find(b)
  total += price
  console.log(a, "-", b, "for", price)
}
console.log("Total:", total)`,
        focus: [7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20],
        seconds: 13,
      },
      {
        text: "We take the cables of 1, 3 and 5. The one of 4 is skipped, because 0 and 1 are already connected by way of 2. The one of 6 isn't needed either.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

cables.sort((a, b) => a[2] - b[2])

const parent = [0, 1, 2, 3]
function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

let total = 0
for (const [a, b, price] of cables) {
  if (find(a) === find(b)) continue
  parent[find(a)] = find(b)
  total += price
  console.log(a, "-", b, "for", price)
}
console.log("Total:", total)`,
        focus: [15],
        seconds: 12,
      },
      {
        text: "Can it be right to always take the cheapest? Think of two groups that aren't connected. Something has to connect them in the end, and this cable is the cheapest one that does. So taking it is never a mistake.",
        code: `const cables = [
  [0, 1, 4], [1, 2, 1], [0, 2, 3], [2, 3, 6], [1, 3, 5],
]

cables.sort((a, b) => a[2] - b[2])

const parent = [0, 1, 2, 3]
function find(item: number) {
  while (parent[item] !== item) item = parent[item]
  return item
}

let total = 0
for (const [a, b, price] of cables) {
  if (find(a) === find(b)) continue
  parent[find(a)] = find(b)
  total += price
  console.log(a, "-", b, "for", price)
}
console.log("Total:", total)`,
        focus: [5, 16],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "light-in-every-village",
    title: "Light in every village",
    assignment:
      "The last one. Every village needs electricity. A village can get its own power plant, or a cable to another village that has electricity. That one can also have it by way of a cable.\n\nWrite `cheapestPower`. `plants` has the price of a power plant in each village. `cables` has the cables that you can put in, with their price. It returns the lowest total price to give every village electricity.\n\n```ts\ncheapestPower([10, 20, 90, 30], [[0, 1, 5], [1, 2, 8], [2, 3, 60]])\n```\n\nThis returns 53. Village 0 gets a power plant for 10. Cables bring it to 1 and 2, for 5 and 8. Village 3 is better off with its own power plant, for 30.\n\n- There can be more than one power plant, and there's always at least one village.\n- Electricity goes through a cable in both directions.\n- The cables don't always connect all the villages.\n- There can be 100,000 villages and 200,000 cables.\n\nThere's a trick to it that makes this almost the same as something you already know. Think about what a power plant and a cable have in common.",
    starter: `type Cable = [a: number, b: number, price: number]

function cheapestPower(plants: number[], cables: Cable[]): number {
  throw new Error("todo")
}

const cables: Cable[] = [
  [0, 1, 5],
  [1, 2, 8],
  [2, 3, 60],
]
console.log(cheapestPower([10, 20, 90, 30], cables))
`,
    solution: `type Cable = [a: number, b: number, price: number]

function cheapestPower(plants: number[], cables: Cable[]): number {
  // A power plant is a cable to one extra place, that always has power.
  const source = plants.length
  const all = [...cables]
  plants.forEach((price, village) => all.push([village, source, price]))
  all.sort((a, b) => a[2] - b[2])

  const parent = Array.from({ length: plants.length + 1 }, (_, item) => item)
  const size = parent.map(() => 1)
  function find(item: number) {
    while (parent[item] !== item) {
      parent[item] = parent[parent[item]]
      item = parent[item]
    }
    return item
  }

  let total = 0
  for (const [a, b, price] of all) {
    let [small, large] = [find(a), find(b)]
    if (small === large) continue
    if (size[small] > size[large]) [small, large] = [large, small]
    parent[small] = large
    size[large] += size[small]
    total += price
  }
  return total
}

const cables: Cable[] = [
  [0, 1, 5],
  [1, 2, 8],
  [2, 3, 60],
]
console.log(cheapestPower([10, 20, 90, 30], cables))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.equal(cheapestPower([10, 20, 90, 30], cables), 53)`,
        },
        {
          label: "Doesn't use a cable if a power plant is cheaper",
          code: `assert.equal(cheapestPower([1, 1, 1], [[0, 1, 5], [1, 2, 5]]), 3)
assert.equal(cheapestPower([7], []), 7)`,
        },
        {
          label: "Uses one power plant if cables are cheap",
          code: `assert.equal(cheapestPower([50, 9, 50, 50], [[0, 1, 1], [1, 2, 2], [2, 3, 3], [3, 0, 4]]), 15)`,
        },
        {
          label: "Works for villages that can't be connected",
          code: `assert.equal(cheapestPower([8, 3, 9, 5], [[0, 1, 2], [2, 3, 4]]), 14)`,
        },
        {
          label: "Is fast with 100,000 villages",
          code: `const plants = Array.from({ length: 100_000 }, (_, index) => 10 + (index % 1000))
const many: Cable[] = []
for (let index = 0; index < 100_000; index++) {
  many.push([index, (index + 1) % 100_000, 3])
  many.push([index, (index * 7919) % 100_000, 4])
}
assert.equal(cheapestPower(plants, many), 99_999 * 3 + 10)`,
        },
      ],
    },
  },
]
