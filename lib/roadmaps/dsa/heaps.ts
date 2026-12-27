import type { Item } from "@/lib/roadmaps/types"

export const heaps: Item[] = [
  {
    kind: "lesson",
    slug: "a-tree-in-an-array",
    title: "A tree in an array",
    steps: [
      {
        text: "A heap is a tree with one rule: a parent is never bigger than its children. So the smallest value is always at the top. This one has 2 at the top, then 5 and 3, then 9, 6 and 8.",
        code: `//        2
//      5   3
//     9 6 8
const heap = [2, 5, 3, 9, 6, 8]
console.log(heap[0])`,
        focus: [4, 5],
        seconds: 12,
      },
      {
        text: "You don't need `left` and `right` for it. The levels just come one after another in an array. The children of index `at` are at `at * 2 + 1` and `at * 2 + 2`. So 5 has 9 and 6 below it.",
        code: `//        2
//      5   3
//     9 6 8
const heap = [2, 5, 3, 9, 6, 8]
const at = 1
console.log(heap[at], heap[at * 2 + 1], heap[at * 2 + 2])`,
        focus: [5, 6],
        seconds: 12,
      },
      {
        text: "You can also go back up. Subtract 1, divide by 2, and round down. The 8 at index 5 has its parent at index 2, and that's 3.",
        code: `//        2
//      5   3
//     9 6 8
const heap = [2, 5, 3, 9, 6, 8]
const at = 5
const parent = Math.floor((at - 1) / 2)
console.log(heap[at], heap[parent])`,
        focus: [5, 6, 7],
        seconds: 11,
      },
      {
        text: "This is not a sorted array: 5 comes before 3. A heap only promises something about a parent and its children, not about neighbors. It promises less, so it's less work to keep in order.",
        code: `//        2
//      5   3
//     9 6 8
const heap = [2, 5, 3, 9, 6, 8]
const at = 5
const parent = Math.floor((at - 1) / 2)
console.log(heap[at], heap[parent])`,
        focus: [4],
        seconds: 12,
      },
      {
        text: "A new level only starts when the one above it is full. So there are never gaps in the array, and the tree is always as low as possible. 6 values need 3 levels, and a million need only 20.",
        code: `//        2
//      5   3
//     9 6 8
const heap = [2, 5, 3, 9, 6, 8]
const levels = (size: number) => Math.floor(Math.log2(size)) + 1
console.log(levels(heap.length), levels(1_000_000))`,
        focus: [5, 6],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "out-of-place",
    title: "Out of place",
    assignment:
      "Write `firstMistake`. It checks whether an array is a heap with the smallest value at the top. It returns the first index with a value that's **smaller than its parent**. If there's no such index, it returns -1.\n\n```\n[2, 5, 3, 9, 4, 8]\n```\n\nHere the answer is 4. The value at that index is 4, and its parent is 5.\n\n- Equal values are fine.\n- An empty array is a heap, and so is an array with one value.",
    starter: `function firstMistake(heap: number[]): number {
  throw new Error("todo")
}

console.log(firstMistake([2, 5, 3, 9, 4, 8]))
`,
    solution: `function firstMistake(heap: number[]): number {
  for (let at = 1; at < heap.length; at++) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[at] < heap[parent]) return at
  }
  return -1
}

console.log(firstMistake([2, 5, 3, 9, 4, 8]))
`,
    checks: {
      tests: [
        {
          label: "Finds a value that is smaller than its parent",
          code: `assert.equal(firstMistake([2, 5, 3, 9, 4, 8]), 4)
assert.equal(firstMistake([2, 5, 3, 9, 6, 1]), 5)
assert.equal(firstMistake([2, 1]), 1)`,
        },
        {
          label: "Finds the first one if there are more",
          code: `assert.equal(firstMistake([5, 6, 4, 1, 2, 3]), 2)`,
        },
        {
          label: "Doesn't ask for a sorted array",
          code: `assert.equal(firstMistake([1, 9, 2, 10, 11, 3, 4]), -1)
assert.equal(firstMistake([1, 2, 3, 4]), -1)`,
        },
        {
          label: "Allows equal values",
          code: `assert.equal(firstMistake([4, 4, 4, 7, 4]), -1)`,
        },
        {
          label: "Works for tiny heaps",
          code: `assert.equal(firstMistake([]), -1)
assert.equal(firstMistake([3]), -1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "moving-up",
    title: "Moving up",
    steps: [
      {
        text: "We add a 1. There can't be any gaps, so it goes at the end of the array. But now it's below 3, and that breaks the rule.",
        code: `function push(heap: number[], value: number) {
  heap.push(value)
}

const heap = [2, 5, 3, 9, 6, 8]
push(heap, 1)
console.log(heap.join(" "))`,
        focus: [1, 2],
        seconds: 11,
      },
      {
        text: "So we compare it with its parent. If the parent is bigger, they trade places. Now 1 is at index 2, and 3 is below it.",
        code: `function push(heap: number[], value: number) {
  heap.push(value)
  const at = heap.length - 1
  const parent = Math.floor((at - 1) / 2)
  if (heap[parent] <= heap[at]) return
  [heap[at], heap[parent]] = [heap[parent], heap[at]]
}

const heap = [2, 5, 3, 9, 6, 8]
push(heap, 1)
console.log(heap.join(" "))`,
        focus: [3, 4, 5, 6],
        seconds: 10,
      },
      {
        text: "It can still be too low. So we go on from the new place, until the parent isn't bigger, or until we're at the top. This is called sifting up.",
        code: `function push(heap: number[], value: number) {
  heap.push(value)
  let at = heap.length - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[parent] <= heap[at]) return
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap = [2, 5, 3, 9, 6, 8]
push(heap, 1)
console.log(heap.join(" "))`,
        focus: [3, 4, 8],
        seconds: 10,
      },
      {
        text: "What about the other child of that parent? It was not smaller than the old parent, and the new one is even smaller. So it's still fine, and we only have to look up.",
        code: `function push(heap: number[], value: number) {
  heap.push(value)
  let at = heap.length - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[parent] <= heap[at]) return
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap = [2, 5, 3, 9, 6, 8]
push(heap, 1)
console.log(heap.join(" "))`,
        focus: [7],
        seconds: 12,
      },
      {
        text: "A 4 can stay where it lands, below 3. In the worst case, a value goes all the way to the top. That's one trade per level, so adding is O(log n).",
        code: `function push(heap: number[], value: number) {
  heap.push(value)
  let at = heap.length - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[parent] <= heap[at]) return
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap = [2, 5, 3, 9, 6, 8]
push(heap, 4)
console.log(heap.join(" "))`,
        focus: [6, 13],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "out-of-the-oven",
    title: "Out of the oven",
    assignment:
      "A bakery has a heap with the minutes at which something has to come out of the oven. The earliest one is at the top. Now the bread at index `at` has to come out **earlier** than planned.\n\nWrite `hurry`. It puts the new, lower value at that index, and repairs the heap by trading places. It changes the array itself, and returns the index where the value ends up.\n\n```ts\nconst heap = [2, 5, 3, 9, 6, 8]\nhurry(heap, 3, 4) // 9 becomes 4\n```\n\nThis returns 1, and the heap is now `[2, 4, 3, 5, 6, 8]`. Only values that have to move may move, so don't sort the array.\n\n`minutes` is never higher than the value that was there.",
    starter: `function hurry(heap: number[], at: number, minutes: number): number {
  throw new Error("todo")
}

const heap = [2, 5, 3, 9, 6, 8]
console.log("Index:", hurry(heap, 3, 4))
console.log(heap)
`,
    solution: `function hurry(heap: number[], at: number, minutes: number): number {
  heap[at] = minutes
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[parent] <= minutes) break
    heap[at] = heap[parent]
    heap[parent] = minutes
    at = parent
  }
  return at
}

const heap = [2, 5, 3, 9, 6, 8]
console.log("Index:", hurry(heap, 3, 4))
console.log(heap)
`,
    checks: {
      tests: [
        {
          label: "Trades places with a bigger parent",
          code: `const heap = [2, 5, 3, 9, 6, 8]
assert.equal(hurry(heap, 3, 4), 1)
assert.deepEqual(heap, [2, 4, 3, 5, 6, 8])`,
        },
        {
          label: "Goes all the way to the top",
          code: `const heap = [2, 5, 3, 9, 6, 8, 7, 10]
assert.equal(hurry(heap, 7, 1), 0)
assert.deepEqual(heap, [1, 2, 3, 5, 6, 8, 7, 9])`,
        },
        {
          label: "Stays in place if that's fine",
          code: `const heap = [2, 5, 3, 9, 6, 8]
assert.equal(hurry(heap, 4, 5), 4)
assert.deepEqual(heap, [2, 5, 3, 9, 5, 8])`,
        },
        {
          label: "Works at the top itself",
          code: `const heap = [2, 5]
assert.equal(hurry(heap, 0, 1), 0)
assert.deepEqual(heap, [1, 5])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "moving-down",
    title: "Moving down",
    steps: [
      {
        text: "Now we take the smallest value out. With `shift`, all the others move one place, so everyone gets another parent. 2 is now below 3, and the heap is broken.",
        code: `function pop(heap: number[]) {
  return heap.shift()
}

const heap = [1, 3, 2, 9, 4, 8, 7, 10, 11]
console.log(pop(heap))
console.log(heap.join(" "))`,
        focus: [1, 2],
        seconds: 12,
      },
      {
        text: "It's better to move only one value. The last one, 11, goes to the top, and the array gets one shorter. All the others stay in place. Only the top is wrong now.",
        code: `function pop(heap: number[]) {
  const top = heap[0]
  heap[0] = heap[heap.length - 1]
  heap.pop()
  return top
}

const heap = [1, 3, 2, 9, 4, 8, 7, 10, 11]
console.log(pop(heap))
console.log(heap.join(" "))`,
        focus: [2, 3, 4, 5],
        seconds: 11,
      },
      {
        text: "Then it trades places with its smallest child. That has to be the smallest, because the child that moves up becomes the parent of the other one. If 3 went up, it would be above 2.",
        code: `function pop(heap: number[]) {
  const top = heap[0]
  heap[0] = heap[heap.length - 1]
  heap.pop()
  const at = 0
  let child = at * 2 + 1
  if (heap[child + 1] < heap[child]) child++
  [heap[at], heap[child]] = [heap[child], heap[at]]
  return top
}

const heap = [1, 3, 2, 9, 4, 8, 7, 10, 11]
console.log(pop(heap))
console.log(heap.join(" "))`,
        focus: [5, 6, 7, 8],
        seconds: 13,
      },
      {
        text: "And again, until it has no children anymore, or none that are smaller. This is called sifting down. It's also one trade per level at most, so `pop` is O(log n).",
        code: `function pop(heap: number[]) {
  const top = heap[0]
  heap[0] = heap[heap.length - 1]
  heap.pop()
  let at = 0
  while (true) {
    let child = at * 2 + 1
    if (heap[child + 1] < heap[child]) child++
    if (child >= heap.length || heap[at] <= heap[child]) break
    [heap[at], heap[child]] = [heap[child], heap[at]]
    at = child
  }
  return top
}

const heap = [1, 3, 2, 9, 4, 8, 7, 10, 11]
console.log(pop(heap))
console.log(heap.join(" "))`,
        focus: [5, 6, 9, 11],
        seconds: 12,
      },
      {
        text: "If you keep taking the smallest one, everything comes out sorted. That's n times O(log n). It's a way to sort, called heapsort. But a heap is most useful if you only need the first few.",
        code: `function pop(heap: number[]) {
  const top = heap[0]
  heap[0] = heap[heap.length - 1]
  heap.pop()
  let at = 0
  while (true) {
    let child = at * 2 + 1
    if (heap[child + 1] < heap[child]) child++
    if (child >= heap.length || heap[at] <= heap[child]) break
    [heap[at], heap[child]] = [heap[child], heap[at]]
    at = child
  }
  return top
}

const heap = [1, 3, 2, 9, 4, 8, 7, 10, 11]
const sorted = []
while (heap.length > 0) sorted.push(pop(heap))
console.log(sorted.join(" "))`,
        focus: [17, 18, 19],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-wrong-turns",
    title: "Two wrong turns",
    assignment:
      "This `pop` should take the smallest value out of a heap. If you keep calling it, all the values should come out in order. But look at what it prints.\n\nThere are two mistakes in it. Each of them only shows up in some heaps. It helps to draw the tree, and to follow what happens to one value.\n\nAn empty heap already works, and gives `undefined`.",
    starter: `function pop(heap: number[]): number | undefined {
  const top = heap[0]
  const last = heap.pop()
  if (heap.length === 0 || last === undefined) return top
  heap[0] = last

  let at = 0
  while (at * 2 + 2 < heap.length) {
    const child = at * 2 + 1
    if (heap[at] <= heap[child]) break
    heap[at] = heap[child]
    heap[child] = last
    at = child
  }
  return top
}

const heap = [1, 4, 2, 6, 5, 3]
while (heap.length > 0) console.log(pop(heap))
`,
    solution: `function pop(heap: number[]): number | undefined {
  const top = heap[0]
  const last = heap.pop()
  if (heap.length === 0 || last === undefined) return top
  heap[0] = last

  let at = 0
  while (at * 2 + 1 < heap.length) {
    let child = at * 2 + 1
    if (heap[child + 1] < heap[child]) child++
    if (heap[at] <= heap[child]) break
    heap[at] = heap[child]
    heap[child] = last
    at = child
  }
  return top
}

const heap = [1, 4, 2, 6, 5, 3]
while (heap.length > 0) console.log(pop(heap))
`,
    checks: {
      tests: [
        {
          label: "Picks the smallest child",
          code: `const heap = [1, 5, 2, 6, 7, 3, 4]
assert.equal(pop(heap), 1)
assert.deepEqual(heap, [2, 5, 3, 6, 7, 4])`,
        },
        {
          label: "Looks at a child that's alone",
          code: `const heap = [1, 2, 3]
assert.equal(pop(heap), 1)
assert.deepEqual(heap, [2, 3])`,
        },
        {
          label: "Gives everything in order",
          code: `const heap = [1, 4, 2, 6, 5, 3]
assert.deepEqual(Array.from({ length: 6 }, () => pop(heap)), [1, 2, 3, 4, 5, 6])`,
        },
        {
          label: "Works until the heap is empty",
          code: `const heap = [7]
assert.equal(pop(heap), 7)
assert.equal(pop(heap), undefined)
assert.deepEqual(heap, [])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "your-own-heap",
    title: "Your own heap",
    assignment:
      "JavaScript has no heap built in, so now you build one. Write the class `MinHeap`:\n\n- `push(value)` adds a number.\n- `pop()` takes the smallest number out, and returns it.\n- `peek()` returns the smallest number, but leaves it in.\n- `size` says how many numbers there are.\n\nIf the heap is empty, `pop` and `peek` return `undefined`. The same number can be in it more than once.\n\nIt has to be fast with 200,000 numbers, so don't sort them. You can add as many methods as you like.",
    starter: `class MinHeap {
  items: number[] = []

  get size(): number {
    return this.items.length
  }

  peek(): number | undefined {
    throw new Error("todo")
  }

  push(value: number) {
    throw new Error("todo")
  }

  pop(): number | undefined {
    throw new Error("todo")
  }
}

const heap = new MinHeap()
for (const value of [5, 2, 8, 1]) heap.push(value)
console.log("Smallest:", heap.peek())
while (heap.size > 0) console.log(heap.pop())
`,
    solution: `class MinHeap {
  items: number[] = []

  get size(): number {
    return this.items.length
  }

  peek(): number | undefined {
    return this.items[0]
  }

  push(value: number) {
    let at = this.items.push(value) - 1
    while (at > 0) {
      const parent = Math.floor((at - 1) / 2)
      if (this.items[parent] <= value) break
      this.items[at] = this.items[parent]
      this.items[parent] = value
      at = parent
    }
  }

  pop(): number | undefined {
    const { items } = this
    const top = items[0]
    const last = items.pop()
    if (items.length === 0 || last === undefined) return top
    items[0] = last

    let at = 0
    while (at * 2 + 1 < items.length) {
      let child = at * 2 + 1
      if (items[child + 1] < items[child]) child++
      if (last <= items[child]) break
      items[at] = items[child]
      items[child] = last
      at = child
    }
    return top
  }
}

const heap = new MinHeap()
for (const value of [5, 2, 8, 1]) heap.push(value)
console.log("Smallest:", heap.peek())
while (heap.size > 0) console.log(heap.pop())
`,
    checks: {
      tests: [
        {
          label: "Gives the numbers from small to large",
          code: `const heap = new MinHeap()
for (const value of [5, 2, 8, 1, 9, 3, 7]) heap.push(value)
const popped = Array.from({ length: 7 }, () => heap.pop())
assert.deepEqual(popped, [1, 2, 3, 5, 7, 8, 9])`,
        },
        {
          label: "Works if you add in between",
          code: `const heap = new MinHeap()
heap.push(4)
heap.push(6)
assert.equal(heap.pop(), 4)
heap.push(1)
heap.push(5)
assert.equal(heap.peek(), 1)
assert.equal(heap.size, 3)
assert.deepEqual([heap.pop(), heap.pop(), heap.pop()], [1, 5, 6])`,
        },
        {
          label: "Keeps equal numbers",
          code: `const heap = new MinHeap()
for (const value of [3, 0, 3, -1, 0]) heap.push(value)
const popped = Array.from({ length: 5 }, () => heap.pop())
assert.deepEqual(popped, [-1, 0, 0, 3, 3])`,
        },
        {
          label: "Works when it's empty",
          code: `const heap = new MinHeap()
assert.equal(heap.pop(), undefined)
heap.push(2)
heap.pop()
assert.equal(heap.peek(), undefined)
assert.equal(heap.size, 0)`,
        },
        {
          label: "Is fast with 200,000 numbers",
          code: `const heap = new MinHeap()
for (let index = 0; index < 200_000; index++) {
  heap.push((index * 7919) % 200_003)
}
let previous = -1
for (let index = 0; index < 200_000; index++) {
  const value = heap.pop() ?? -1
  assert(value > previous, "Got " + value + " after " + previous)
  previous = value
  // Puts some back, so a sorted copy is of no use.
  if (index % 2 === 0) heap.push(200_003 + index)
}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "what-goes-first",
    title: "What goes first",
    steps: [
      {
        text: "A heap can hold more than numbers. These are jobs for a washing machine, and the shortest one goes first. The only place where that matters, is the line that compares.",
        code: `type Job = { name: string; minutes: number }

function push(heap: Job[], job: Job) {
  let at = heap.push(job) - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (heap[at].minutes >= heap[parent].minutes) break
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap: Job[] = []
push(heap, { name: "towels", minutes: 60 })
push(heap, { name: "shirts", minutes: 40 })
push(heap, { name: "jeans", minutes: 60 })
console.log(heap[0].name)`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "So we let the caller decide. `compare` works just like the one for `sort`: a negative number means that the first one goes first. Now the heap works for any kind of job.",
        code: `type Job = { name: string; minutes: number }
type Compare = (a: Job, b: Job) => number

function push(heap: Job[], job: Job, compare: Compare) {
  let at = heap.push(job) - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (compare(heap[at], heap[parent]) >= 0) break
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap: Job[] = []
const shortest: Compare = (a, b) => a.minutes - b.minutes
push(heap, { name: "towels", minutes: 60 }, shortest)
push(heap, { name: "shirts", minutes: 40 }, shortest)
push(heap, { name: "jeans", minutes: 60 }, shortest)
console.log(heap[0].name)`,
        focus: [2, 4, 8, 15, 16, 17, 18],
        seconds: 13,
      },
      {
        text: "Turn it around, and the longest job is at the top. That's a max-heap. The one with the smallest at the top is called a min-heap. The rest of the code stays the same.",
        code: `type Job = { name: string; minutes: number }
type Compare = (a: Job, b: Job) => number

function push(heap: Job[], job: Job, compare: Compare) {
  let at = heap.push(job) - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (compare(heap[at], heap[parent]) >= 0) break
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap: Job[] = []
const longest: Compare = (a, b) => b.minutes - a.minutes
push(heap, { name: "towels", minutes: 60 }, longest)
push(heap, { name: "shirts", minutes: 40 }, longest)
push(heap, { name: "jeans", minutes: 60 }, longest)
console.log(heap[0].name)`,
        focus: [15, 16, 17, 18],
        seconds: 11,
      },
      {
        text: "Towels and jeans both take 60 minutes. Which one goes first? A heap doesn't remember who came first. If that matters, give each job a number, and compare those if the rest is equal.",
        code: `type Job = { name: string; minutes: number; turn: number }
type Compare = (a: Job, b: Job) => number

function push(heap: Job[], job: Job, compare: Compare) {
  let at = heap.push(job) - 1
  while (at > 0) {
    const parent = Math.floor((at - 1) / 2)
    if (compare(heap[at], heap[parent]) >= 0) break
    [heap[at], heap[parent]] = [heap[parent], heap[at]]
    at = parent
  }
}

const heap: Job[] = []
const longest: Compare = (a, b) =>
  b.minutes - a.minutes || a.turn - b.turn
push(heap, { name: "towels", minutes: 60, turn: 1 }, longest)
push(heap, { name: "shirts", minutes: 40, turn: 2 }, longest)
push(heap, { name: "jeans", minutes: 60, turn: 3 }, longest)
console.log(heap[0].name)`,
        focus: [1, 15, 16, 17, 18, 19],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-place-in-the-final",
    title: "A place in the final",
    assignment:
      "At a tournament, the players with the highest scores go to the final. Write the class `Qualifier`. You make it with the number of places, and then the scores come in one by one.\n\n`add` returns the lowest score that has a place at that moment. As long as there are fewer scores than places, it returns `null`. With 2 places:\n\n```ts\nconst qualifier = new Qualifier(2)\nqualifier.add(50) // null\nqualifier.add(70) // 50\nqualifier.add(60) // 60\nqualifier.add(40) // 60\n```\n\n- Two players with the same score each count. So after 70 and 70, the answer is 70.\n- There's at least one place.\n- There can be 200,000 scores, for 1000 places.\n\nFrom here on you get a `Heap` that takes a `compare`. You don't have to change it.",
    starter: `class Qualifier {
  places: number

  constructor(places: number) {
    this.places = places
  }

  add(score: number): number | null {
    throw new Error("todo")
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

const qualifier = new Qualifier(2)
for (const score of [50, 70, 60, 40]) console.log(qualifier.add(score))
`,
    solution: `class Qualifier {
  places: number
  // Only the scores that have a place, with the lowest one at the top.
  best = new Heap<number>((a, b) => a - b)

  constructor(places: number) {
    this.places = places
  }

  add(score: number): number | null {
    this.best.push(score)
    if (this.best.size > this.places) this.best.pop()
    return this.best.size < this.places ? null : (this.best.peek() ?? null)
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

const qualifier = new Qualifier(2)
for (const score of [50, 70, 60, 40]) console.log(qualifier.add(score))
`,
    checks: {
      tests: [
        {
          label: "Gives the lowest score with a place",
          code: `const qualifier = new Qualifier(2)
const lines = [50, 70, 60, 40].map((score) => qualifier.add(score))
assert.deepEqual(lines, [null, 50, 60, 60])`,
        },
        {
          label: "Works with one place",
          code: `const qualifier = new Qualifier(1)
const lines = [5, 3, 9, 8].map((score) => qualifier.add(score))
assert.deepEqual(lines, [5, 5, 9, 9])`,
        },
        {
          label: "Counts equal scores",
          code: `const qualifier = new Qualifier(3)
const lines = [70, 70, 0, 70, 80].map((score) => qualifier.add(score))
assert.deepEqual(lines, [null, null, 0, 70, 70])`,
        },
        {
          label: "Is fast with 200,000 scores",
          code: `const qualifier = new Qualifier(1000)
let line: number | null = null
for (let index = 0; index < 200_000; index++) {
  line = qualifier.add((index * 7919) % 200_003)
}
const scores = Array.from({ length: 200_000 }, (_, i) => (i * 7919) % 200_003)
assert.equal(line, scores.sort((a, b) => b - a)[999])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "many-lists-into-one",
    title: "Many lists into one",
    steps: [
      {
        text: "Three lists, each sorted already. You want one sorted list. You could put everything together and sort it, but then you throw away what you know.",
        code: `const lists = [[1, 5, 9], [2, 3], [4, 8]]

const merged = lists.flat().sort((a, b) => a - b)
console.log(merged.join(" "))`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "The smallest value has to be at the front of one of the lists. So you only have to compare those three. We also note which list each one came from, and its index.",
        code: `const lists = [[1, 5, 9], [2, 3], [4, 8]]

const heap = lists.map((list, from) => [list[0], from, 0])
console.log(heap)`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "A heap can find the smallest of those. To keep the code short, this `pop` just sorts. It gives the same answers as a real heap, but it's slower.",
        code: `const lists = [[1, 5, 9], [2, 3], [4, 8]]

// Slow but short: use your own heap instead.
function pop(heap: number[][]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const heap = lists.map((list, from) => [list[0], from, 0])
console.log(pop(heap))`,
        focus: [3, 4, 5, 6, 9],
        seconds: 13,
      },
      {
        text: "We take the smallest one out: 1, from list 0. Its place is taken by the next value of the same list, if there is one. Then we do it again, until the heap is empty.",
        code: `const lists = [[1, 5, 9], [2, 3], [4, 8]]

// Slow but short: use your own heap instead.
function pop(heap: number[][]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const heap = lists.map((list, from) => [list[0], from, 0])
const merged = []
while (true) {
  const first = pop(heap)
  if (!first) break
  const [value, from, at] = first
  merged.push(value)
  const next = lists[from][at + 1]
  if (next !== undefined) heap.push([next, from, at + 1])
}
console.log(merged.join(" "))`,
        focus: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
        seconds: 13,
      },
      {
        text: "There are never more than three values in the heap: one for each list. With a real heap and k lists, that's O(n log k). And if you only want the first ten values, you can stop after ten rounds.",
        code: `const lists = [[1, 5, 9], [2, 3], [4, 8]]

// Slow but short: use your own heap instead.
function pop(heap: number[][]) {
  return heap.sort((a, b) => a[0] - b[0]).shift()
}

const heap = lists.map((list, from) => [list[0], from, 0])
const merged = []
while (true) {
  const first = pop(heap)
  if (!first) break
  const [value, from, at] = first
  merged.push(value)
  const next = lists[from][at + 1]
  if (next !== undefined) heap.push([next, from, at + 1])
}
console.log(merged.join(" "))`,
        focus: [8, 11, 16],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-newest-posts",
    title: "The newest posts",
    assignment:
      "You follow a lot of people. Everyone has a list with their own posts, and the newest one is first. Write `newest`. It returns the texts of the newest `count` posts of all those people together, from new to old.\n\nA higher `time` is newer. Two posts never have the same time.\n\n- Someone may have no posts at all.\n- If there are fewer than `count` posts, return all of them.\n- People can have very long lists, and you only show a few posts. The last check counts how many posts you look at.",
    starter: `type Post = { time: number; text: string }

function newest(people: Post[][], count: number): string[] {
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

const ada: Post[] = [
  { time: 90, text: "Going home" },
  { time: 20, text: "Coffee" },
]
const linus: Post[] = [
  { time: 50, text: "Lunch" },
  { time: 40, text: "Is it lunch yet?" },
]
console.log(newest([ada, linus], 3))
`,
    solution: `type Post = { time: number; text: string }

function newest(people: Post[][], count: number): string[] {
  type Next = { post: Post; posts: Post[]; at: number }
  const heap = new Heap<Next>((a, b) => b.post.time - a.post.time)
  for (const posts of people) {
    if (posts.length > 0) heap.push({ post: posts[0], posts, at: 0 })
  }

  const texts: string[] = []
  while (texts.length < count) {
    const next = heap.pop()
    if (!next) break
    const { post, posts, at } = next
    texts.push(post.text)
    if (at + 1 < posts.length) {
      heap.push({ post: posts[at + 1], posts, at: at + 1 })
    }
  }
  return texts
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

const ada: Post[] = [
  { time: 90, text: "Going home" },
  { time: 20, text: "Coffee" },
]
const linus: Post[] = [
  { time: 50, text: "Lunch" },
  { time: 40, text: "Is it lunch yet?" },
]
console.log(newest([ada, linus], 3))
`,
    checks: {
      tests: [
        {
          label: "Mixes the posts from new to old",
          code: `assert.deepEqual(newest([ada, linus], 3), [
  "Going home",
  "Lunch",
  "Is it lunch yet?",
])`,
        },
        {
          label: "Takes several from one person",
          code: `const make = (times: number[]) => times.map((time) => ({ time, text: "t" + time }))
const people = [make([5, 1]), make([99, 98, 97]), make([50])]
assert.deepEqual(newest(people, 4), ["t99", "t98", "t97", "t50"])`,
        },
        {
          label: "Works for people without posts",
          code: `assert.deepEqual(newest([[], [{ time: 1, text: "Hi" }], []], 5), ["Hi"])
assert.deepEqual(newest([[], []], 5), [])
assert.deepEqual(newest([], 5), [])`,
        },
        {
          label: "Returns no more than you ask for",
          code: `assert.deepEqual(newest([ada, linus], 1), ["Going home"])
assert.deepEqual(newest([ada, linus], 0), [])`,
        },
        {
          label: "Doesn't look at every post",
          code: `let reads = 0
const people = Array.from({ length: 200 }, (_, person) => {
  const posts = Array.from({ length: 1000 }, (_, index) => {
    const time = (1000 - index) * 200 + person
    return { time, text: String(time) }
  })
  return new Proxy(posts, {
    get(list, key, receiver) {
      if (typeof key === "string" && /^\\d+$/.test(key)) reads++
      return Reflect.get(list, key, receiver)
    },
  })
})
assert.deepEqual(newest(people, 3), ["200199", "200198", "200197"])
assert(reads < 5000, "You looked at posts " + reads + " times, to show 3.")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "who-is-free-first",
    title: "Who is free first?",
    steps: [
      {
        text: "Four loads of laundry, and one machine. That's easy: every load starts when the one before is done. Each number is how many minutes a load takes.",
        code: `const loads = [30, 10, 20, 5]
let free = 0

for (const minutes of loads) {
  console.log(minutes, "starts at", free)
  free += minutes
}`,
        focus: [2, 5, 6],
        seconds: 10,
      },
      {
        text: "Now there are two machines. For each one, we keep the time when it's free again. Every load goes to the one that's free first, so that's the smallest number. This `pop` sorts again, to keep it short.",
        code: `// Slow but short: use your own heap instead.
function pop(heap: number[]) {
  return heap.sort((a, b) => a - b).shift() ?? 0
}

const loads = [30, 10, 20, 5]
const machines = [0, 0]

for (const minutes of loads) {
  const start = pop(machines)
  console.log(minutes, "starts at", start)
  machines.push(start + minutes)
}`,
        focus: [1, 2, 3, 4, 7, 10, 11, 12],
        seconds: 13,
      },
      {
        text: "The 30 and the 10 start right away. The 20 starts at 10, when the second machine is free. At 30, both are free, and the 5 goes in. We never had to go through the minutes one by one.",
        code: `// Slow but short: use your own heap instead.
function pop(heap: number[]) {
  return heap.sort((a, b) => a - b).shift() ?? 0
}

const loads = [30, 10, 20, 5]
const machines = [0, 0]

for (const minutes of loads) {
  const start = pop(machines)
  console.log(minutes, "starts at", start)
  machines.push(start + minutes)
}`,
        focus: [10, 12],
        seconds: 12,
      },
      {
        text: "Everything is done when the last machine is. That's the largest time in the heap: 35.",
        code: `// Slow but short: use your own heap instead.
function pop(heap: number[]) {
  return heap.sort((a, b) => a - b).shift() ?? 0
}

const loads = [30, 10, 20, 5]
const machines = [0, 0]

for (const minutes of loads) {
  const start = pop(machines)
  console.log(minutes, "starts at", start)
  machines.push(start + minutes)
}
console.log("Done at", Math.max(...machines))`,
        focus: [14],
        seconds: 9,
      },
      {
        text: "Often, work comes in during the day. If a machine is free before the load is there, it has to wait. So a load starts at the latest of the two: when the machine is free, or when the load arrives.",
        code: `// Slow but short: use your own heap instead.
function pop(heap: number[]) {
  return heap.sort((a, b) => a - b).shift() ?? 0
}

const loads = [[0, 30], [0, 10], [25, 20], [60, 5]]
const machines = [0, 0]

for (const [arrives, minutes] of loads) {
  const start = Math.max(pop(machines), arrives)
  console.log(minutes, "starts at", start)
  machines.push(start + minutes)
}
console.log("Done at", Math.max(...machines))`,
        focus: [6, 9, 10],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-bike-shop",
    title: "The bike shop",
    assignment:
      "A bike shop has one mechanic, who repairs one bike at a time, and never stops halfway. Each bike arrives at a certain minute, and takes a number of minutes.\n\nWhen the mechanic is free, they look at the bikes that are there at that moment, and pick the one that takes the **fewest minutes**. If it's a tie, they pick the one that comes first in the list. If there's no bike yet, they wait for the next one.\n\nWrite `repairs`. It returns the names in the order of repair. In the example, Red is the only one at minute 0. When it's done at 10, Blue and Green are there. Green is shorter, so that one is next.\n\n- A bike that arrives at the exact minute that the mechanic is free, counts as there.\n- The list isn't always sorted by arrival.\n- There can be 200,000 bikes.",
    starter: `type Bike = { name: string; arrives: number; minutes: number }

function repairs(bikes: Bike[]): string[] {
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

const bikes: Bike[] = [
  { name: "Red", arrives: 0, minutes: 10 },
  { name: "Blue", arrives: 2, minutes: 30 },
  { name: "Green", arrives: 5, minutes: 15 },
]
console.log(repairs(bikes))
`,
    solution: `type Bike = { name: string; arrives: number; minutes: number }

function repairs(bikes: Bike[]): string[] {
  type Place = Bike & { index: number }
  const coming = bikes
    .map((bike, index) => ({ ...bike, index }))
    .sort((a, b) => a.arrives - b.arrives)
  const waiting = new Heap<Place>(
    (a, b) => a.minutes - b.minutes || a.index - b.index
  )

  const names: string[] = []
  let now = 0
  let next = 0
  while (names.length < bikes.length) {
    // Nobody is waiting, so skip to the next arrival.
    if (waiting.size === 0) now = Math.max(now, coming[next].arrives)
    while (next < coming.length && coming[next].arrives <= now) {
      waiting.push(coming[next++])
    }
    const bike = waiting.pop()
    if (!bike) break
    names.push(bike.name)
    now += bike.minutes
  }
  return names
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

const bikes: Bike[] = [
  { name: "Red", arrives: 0, minutes: 10 },
  { name: "Blue", arrives: 2, minutes: 30 },
  { name: "Green", arrives: 5, minutes: 15 },
]
console.log(repairs(bikes))
`,
    checks: {
      tests: [
        {
          label: "Picks the shortest repair that is there",
          code: `assert.deepEqual(repairs(bikes), ["Red", "Green", "Blue"])`,
        },
        {
          label: "Counts a bike that arrives just in time",
          code: `const bikes = [
  { name: "a", arrives: 0, minutes: 5 },
  { name: "b", arrives: 1, minutes: 9 },
  { name: "c", arrives: 5, minutes: 2 },
  { name: "d", arrives: 6, minutes: 1 },
]
assert.deepEqual(repairs(bikes), ["a", "c", "d", "b"])`,
        },
        {
          label: "Waits if there is no bike yet",
          code: `const bikes = [
  { name: "late", arrives: 100, minutes: 1 },
  { name: "first", arrives: 3, minutes: 50 },
  { name: "last", arrives: 200, minutes: 7 },
]
assert.deepEqual(repairs(bikes), ["first", "late", "last"])
assert.deepEqual(repairs([]), [])`,
        },
        {
          label: "Picks the first in the list if it's a tie",
          code: `const names = ["a", "b", "c", "d", "e", "f"]
const same = names.map((name) => ({ name, arrives: 4, minutes: 10 }))
assert.deepEqual(repairs(same), names)
const twisted = [
  { name: "x", arrives: 9, minutes: 10 },
  { name: "y", arrives: 2, minutes: 10 },
  { name: "z", arrives: 0, minutes: 20 },
]
assert.deepEqual(repairs(twisted), ["z", "x", "y"])`,
        },
        {
          label: "Is fast with 200,000 bikes",
          code: `const bikes = Array.from({ length: 200_000 }, (_, index) => {
  const minutes = ((index * 7919) % 200_003) + 1
  return { name: String(minutes), arrives: 0, minutes }
})
const order = repairs(bikes).map(Number)
assert.equal(order.length, 200_000)
const wrong = order.findIndex((minutes, at) => at > 0 && minutes < order[at - 1])
assert(wrong === -1, "A longer repair went first at place " + wrong + ".")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "two-heaps",
    title: "Two heaps",
    steps: [
      {
        text: "The median is the value in the middle, if you sort them all. Half is lower, half is higher. Here it's 5. But if a new value comes in every second, you don't want to sort everything each time.",
        code: `const times = [5, 1, 9, 3, 8]
const sorted = times.sort((a, b) => a - b)
const middle = Math.ceil(sorted.length / 2)
console.log("Median:", sorted[middle - 1])`,
        focus: [2, 3, 4],
        seconds: 11,
      },
      {
        text: "Cut the values in two: a low half and a high half. If the number is odd, the low half gets one more.",
        code: `const times = [5, 1, 9, 3, 8]
const sorted = times.sort((a, b) => a - b)
const middle = Math.ceil(sorted.length / 2)
const low = sorted.slice(0, middle)
const high = sorted.slice(middle)
console.log(low, high)`,
        focus: [4, 5, 6],
        seconds: 10,
      },
      {
        text: "You only need the values next to the cut: the highest of `low`, and the lowest of `high`. The order of all the others doesn't matter. So `low` can be a max-heap, and `high` a min-heap.",
        code: `const times = [5, 1, 9, 3, 8]
const sorted = times.sort((a, b) => a - b)
const middle = Math.ceil(sorted.length / 2)
const low = sorted.slice(0, middle)
const high = sorted.slice(middle)
const lowTop = Math.max(...low)
const highTop = Math.min(...high)
console.log(lowTop, highTop)`,
        focus: [6, 7, 8],
        seconds: 13,
      },
      {
        text: "If `low` has one more, its top is the median. If both have the same size, there are two values in the middle, and the median is their average. With a 6 added, that's 5.5.",
        code: `const times = [5, 1, 9, 3, 8, 6]
const sorted = times.sort((a, b) => a - b)
const middle = Math.ceil(sorted.length / 2)
const low = sorted.slice(0, middle)
const high = sorted.slice(middle)
const lowTop = Math.max(...low)
const highTop = Math.min(...high)
const odd = low.length > high.length
console.log("Median:", odd ? lowTop : (lowTop + highTop) / 2)`,
        focus: [1, 8, 9],
        seconds: 13,
      },
      {
        text: "A new value goes to the side where it belongs. If that side gets too big, its top moves to the other one. That's only a few steps in a heap, so O(log n), and the median itself is right there.",
        code: `const times = [5, 1, 9, 3, 8, 6]
const sorted = times.sort((a, b) => a - b)
const middle = Math.ceil(sorted.length / 2)
const low = sorted.slice(0, middle)
const high = sorted.slice(middle)
const lowTop = Math.max(...low)
const highTop = Math.min(...high)
const odd = low.length > high.length
console.log("Median:", odd ? lowTop : (lowTop + highTop) / 2)`,
        focus: [6, 7],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-usual-wait",
    title: "The usual wait",
    assignment:
      "A restaurant wants to show how long people usually wait. One very long wait shouldn't change that much, so they use the median instead of the average.\n\nWrite the class `Waits`:\n\n- `add(minutes)` adds how long someone waited.\n- `median()` returns the median of everything so far. With an even number of values, that's the average of the two in the middle. Without any values, it's `null`.\n\nAfter 10, 40 and 20, the median is 20. If 30 comes in too, it's 25.\n\nThere can be 200,000 values, and the screen asks for the median after every one of them.",
    starter: `class Waits {
  add(minutes: number) {
    throw new Error("todo")
  }

  median(): number | null {
    throw new Error("todo")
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

const waits = new Waits()
for (const minutes of [10, 40, 20, 30]) {
  waits.add(minutes)
  console.log(waits.median())
}
`,
    solution: `class Waits {
  // The lower half has its highest value at the top, and gets one more
  // if the number of values is odd.
  low = new Heap<number>((a, b) => b - a)
  high = new Heap<number>((a, b) => a - b)

  add(minutes: number) {
    // Going through \`low\` first makes sure that both halves stay correct.
    this.low.push(minutes)
    this.high.push(this.low.pop() ?? 0)
    if (this.high.size > this.low.size) this.low.push(this.high.pop() ?? 0)
  }

  median(): number | null {
    const low = this.low.peek()
    const high = this.high.peek()
    if (low === undefined) return null
    if (high === undefined || this.low.size > this.high.size) return low
    return (low + high) / 2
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

const waits = new Waits()
for (const minutes of [10, 40, 20, 30]) {
  waits.add(minutes)
  console.log(waits.median())
}
`,
    checks: {
      tests: [
        {
          label: "Gives the value in the middle",
          code: `const waits = new Waits()
const medians = [10, 40, 20, 30, 25].map((minutes) => {
  waits.add(minutes)
  return waits.median()
})
assert.deepEqual(medians, [10, 25, 20, 25, 25])`,
        },
        {
          label: "Works if every value is lower, or higher",
          code: `const down = new Waits()
const up = new Waits()
const medians = [1, 2, 3, 4, 5].map((step) => {
  down.add(100 - step)
  up.add(step)
  return [down.median(), up.median()]
})
assert.deepEqual(medians, [
  [99, 1],
  [98.5, 1.5],
  [98, 2],
  [97.5, 2.5],
  [97, 3],
])`,
        },
        {
          label: "Works with equal values and zeros",
          code: `const waits = new Waits()
assert.equal(waits.median(), null)
for (const minutes of [0, 0, 7, 0, 7, 7]) waits.add(minutes)
assert.equal(waits.median(), 3.5)`,
        },
        {
          label: "Is fast with 200,000 values",
          code: `const waits = new Waits()
let total = 0
for (let index = 0; index < 200_000; index++) {
  waits.add((index * 7919) % 200_003)
  total += waits.median() ?? 0
}
const all = Array.from({ length: 200_000 }, (_, i) => (i * 7919) % 200_003)
all.sort((a, b) => a - b)
assert.equal(waits.median(), (all[99_999] + all[100_000]) / 2)
assert(total > 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-emergency-room",
    title: "The emergency room",
    assignment:
      "The last one. In an emergency room, the most urgent patient goes first. But while people wait, things change: someone gets worse, or goes home. Write the class `WaitingRoom`:\n\n- `add(name, urgency)`: someone comes in. A higher number is more urgent.\n- `change(name, urgency)`: someone who's waiting gets a new urgency, higher or lower. They keep the place that they got when they came in.\n- `leave(name)`: someone goes home without being helped.\n- `next()`: returns the name of the most urgent patient, who's then no longer waiting. If two are equally urgent, the one who came in first goes first. If nobody is waiting, it returns `null`.\n\nIf you change or remove someone who isn't waiting, nothing happens. Someone who left, or was helped, can come back later. Then they're new, so they came in last. Two people who are waiting never have the same name.\n\nThere can be 100,000 patients, and every method has to stay fast. So none of them can go through everyone who's waiting. The `Heap` can only take out its top, and you don't need to change that.",
    starter: `class WaitingRoom {
  add(name: string, urgency: number) {
    throw new Error("todo")
  }

  change(name: string, urgency: number) {
    throw new Error("todo")
  }

  leave(name: string) {
    throw new Error("todo")
  }

  next(): string | null {
    throw new Error("todo")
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

const room = new WaitingRoom()
room.add("Ada", 3)
room.add("Linus", 5)
room.add("Grace", 5)
room.change("Ada", 9)
room.leave("Linus")
console.log(room.next(), room.next(), room.next())
`,
    solution: `type Patient = { name: string; urgency: number; turn: number }

class WaitingRoom {
  // Who is really waiting. The heap can still have old patients in it.
  waiting = new Map<string, Patient>()
  heap = new Heap<Patient>((a, b) => b.urgency - a.urgency || a.turn - b.turn)
  turns = 0

  put(patient: Patient) {
    this.waiting.set(patient.name, patient)
    this.heap.push(patient)
  }

  add(name: string, urgency: number) {
    this.put({ name, urgency, turn: this.turns++ })
  }

  change(name: string, urgency: number) {
    const patient = this.waiting.get(name)
    if (patient) this.put({ ...patient, urgency })
  }

  leave(name: string) {
    this.waiting.delete(name)
  }

  next(): string | null {
    while (true) {
      const patient = this.heap.pop()
      if (!patient) return null
      // Skip it if they left, or if there's a newer one for them.
      if (this.waiting.get(patient.name) !== patient) continue
      this.waiting.delete(patient.name)
      return patient.name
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

const room = new WaitingRoom()
room.add("Ada", 3)
room.add("Linus", 5)
room.add("Grace", 5)
room.change("Ada", 9)
room.leave("Linus")
console.log(room.next(), room.next(), room.next())
`,
    checks: {
      tests: [
        {
          label: "Helps the most urgent, then who came first",
          code: `const room = new WaitingRoom()
for (const name of ["a", "b", "c", "d", "e"]) room.add(name, 4)
room.add("f", 7)
const order = Array.from({ length: 7 }, () => room.next())
assert.deepEqual(order, ["f", "a", "b", "c", "d", "e", null])`,
        },
        {
          label: "Changes how urgent someone is",
          code: `const room = new WaitingRoom()
for (const name of ["a", "b", "c"]) room.add(name, 5)
room.change("c", 9)
room.change("a", 1)
room.change("c", 5)
room.change("nobody", 100)
assert.deepEqual([room.next(), room.next(), room.next(), room.next()], ["b", "c", "a", null])
for (const name of ["d", "e", "f"]) room.add(name, 5)
room.change("d", 2)
room.change("d", 5)
assert.deepEqual([room.next(), room.next(), room.next()], ["d", "e", "f"])`,
        },
        {
          label: "Forgets someone who left",
          code: `const room = new WaitingRoom()
room.add("a", 5)
room.add("b", 3)
room.leave("a")
room.leave("nobody")
room.change("a", 8)
assert.deepEqual([room.next(), room.next()], ["b", null])`,
        },
        {
          label: "Lets people come back, as the last one",
          code: `const room = new WaitingRoom()
room.add("a", 5)
room.add("b", 5)
room.leave("a")
room.add("a", 5)
assert.deepEqual([room.next(), room.next(), room.next()], ["b", "a", null])
room.add("b", 9)
room.change("b", 2)
room.add("c", 3)
assert.deepEqual([room.next(), room.next(), room.next()], ["c", "b", null])`,
        },
        {
          label: "Is fast with 100,000 patients",
          code: `const room = new WaitingRoom()
const count = 100_000
for (let index = 0; index < count; index++) room.add("p" + index, index)
for (let index = count - 1; index >= 0; index--) {
  if (index % 2 === 0) room.leave("p" + index)
  else room.change("p" + index, count - index)
}
let helped = 0
for (let index = 1; index < count; index += 2) {
  if (room.next() === "p" + index) helped++
}
assert.equal(helped, 50_000)
assert.equal(room.next(), null)`,
        },
      ],
    },
  },
]
