import type { Item } from "@/lib/roadmaps/types"

export const binarySearch: Item[] = [
  {
    kind: "lesson",
    slug: "half-of-it-is-gone",
    title: "Half of it is gone",
    steps: [
      {
        text: "This list is sorted, and we're looking for 60. We could start at the front, but let's look in the middle first. There it says 31.",
        code: `const list = [3, 8, 12, 20, 31, 45, 52, 60, 77]
const target = 60

const middle = Math.floor((0 + list.length - 1) / 2)
console.log(middle, list[middle])`,
        focus: [1, 2, 4],
        seconds: 9,
      },
      {
        text: "31 is too low. Because the list is sorted, everything before it is too low as well. So with one look, half of the list is gone. We remember with `low` and `high` where it can still be.",
        code: `const list = [3, 8, 12, 20, 31, 45, 52, 60, 77]
const target = 60
let low = 0
let high = list.length - 1

const middle = Math.floor((low + high) / 2)
if (list[middle] < target) low = middle + 1
else high = middle - 1
console.log(low, high)`,
        focus: [3, 4, 7, 8],
        seconds: 12,
      },
      {
        text: "Now do that again and again, until you find it. First 31, then 52, and then 60. This is binary search.",
        code: `const list = [3, 8, 12, 20, 31, 45, 52, 60, 77]
const target = 60
let low = 0
let high = list.length - 1

while (low <= high) {
  const middle = Math.floor((low + high) / 2)
  console.log(low, high, "->", list[middle])
  if (list[middle] === target) break
  if (list[middle] < target) low = middle + 1
  else high = middle - 1
}`,
        focus: [6, 8, 9],
        seconds: 9,
      },
      {
        text: "In a function, you return the index, or -1 if it isn't there. When we look for 50, `low` passes `high` at some point. Then there's no place left where it can be.",
        code: `function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    console.log(low, high, "->", list[middle])
    if (list[middle] === target) return middle
    if (list[middle] < target) low = middle + 1
    else high = middle - 1
  }
  return -1
}

console.log(find([3, 8, 12, 20, 31, 45, 52, 60, 77], 50))`,
        focus: [4, 11, 14],
        seconds: 12,
      },
      {
        text: "In a list of a million numbers, 20 looks are always enough, because you can halve a million about 20 times. For twice as many numbers, you need only one more. That's O(log n).",
        code: `let looks = 0

function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    looks++
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    if (list[middle] < target) low = middle + 1
    else high = middle - 1
  }
  return -1
}

const list = Array.from({ length: 1_000_000 }, (_, i) => i)
console.log(find(list, 999_999), "in", looks, "looks")`,
        focus: [7, 16, 17],
        seconds: 12,
      },
      {
        text: "It only works on a sorted list. Sorting first costs O(n log n), so for one search, just go through the list. Binary search pays off if you search often, or if the list is already sorted.",
        code: `let looks = 0

function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    looks++
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    if (list[middle] < target) low = middle + 1
    else high = middle - 1
  }
  return -1
}

console.log(find([31, 8, 60, 3], 60))
console.log(find([31, 8, 60, 3], 31))`,
        focus: [10, 11, 17],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "it-was-right-there",
    title: "It was right there",
    assignment:
      "`find` should return the index of a number in a sorted list, or -1 if it isn't there. It looks like the one from the lesson, but it says that 12 isn't in the list.\n\nRun it, and follow `low` and `high` on paper to see where it goes wrong. You only have to change one line.",
    starter: `console.log(find([3, 8, 12], 8)) // 1
console.log(find([3, 8, 12], 12)) // 2

function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    if (list[middle] < target) low = middle + 1
    else high = middle - 1
  }
  return -1
}
`,
    solution: `console.log(find([3, 8, 12], 8)) // 1
console.log(find([3, 8, 12], 12)) // 2

function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    if (list[middle] < target) low = middle + 1
    else high = middle - 1
  }
  return -1
}
`,
    checks: {
      tests: [
        {
          label: "Finds every number in a list",
          code: `const list = [3, 8, 12, 20, 31, 45, 52]
assert.deepEqual(list.map((number) => find(list, number)), [0, 1, 2, 3, 4, 5, 6])`,
        },
        {
          label: "Finds the only number",
          code: `assert.equal(find([5], 5), 0)`,
        },
        {
          label: "Says -1 if it isn't there",
          code: `for (const number of [1, 10, 99]) {
  assert.equal(find([3, 8, 12], number), -1)
}
assert.equal(find([], 5), -1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "where-it-belongs",
    title: "Where it belongs",
    steps: [
      {
        text: "Now a different question: at which index is the first number of 20 or more? If there is none, we want 4, right after the last one. So `high` starts there, one past the end.",
        code: `const list = [10, 20, 20, 30]
const target = 20

let low = 0
let high = list.length
console.log(low, high)`,
        focus: [4, 5],
        seconds: 11,
      },
      {
        text: "If the middle is too low, the answer comes after it. If not, the middle itself could be the answer. So then `high` becomes `middle`, and not `middle - 1`.",
        code: `const list = [10, 20, 20, 30]
const target = 20

let low = 0
let high = list.length
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (list[middle] < target) low = middle + 1
  else high = middle
}
console.log(low, high)`,
        focus: [8, 9],
        seconds: 11,
      },
      {
        text: "There's no early exit when you see a 20, because there could be another one before it. The loop stops when `low` and `high` meet. That's the answer: the first 20, at 1.",
        code: `const list = [10, 20, 20, 30]
const target = 20

let low = 0
let high = list.length
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  console.log(low, high, "->", list[middle])
  if (list[middle] < target) low = middle + 1
  else high = middle
}
console.log(low, high)`,
        focus: [6, 8, 12],
        seconds: 11,
      },
      {
        text: "To check a loop like this, look at what's always true. Everything before `low` is too low. Everything from `high` on is 20 or more. That's called an invariant, and no round breaks it.",
        code: `const list = [10, 20, 20, 30]
const target = 20

let low = 0
let high = list.length
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (list[middle] < target) low = middle + 1
  else high = middle
}
console.log(list.slice(0, low), list.slice(high))`,
        focus: [8, 9, 11],
        seconds: 12,
      },
      {
        text: "If the number isn't there, you get the place where it belongs. 25 goes at 3, and 99 goes at the end. That's the insertion point.",
        code: `function firstFrom(list: number[], target: number): number {
  let low = 0
  let high = list.length
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] < target) low = middle + 1
    else high = middle
  }
  return low
}

const list = [10, 20, 20, 30]
for (const target of [5, 20, 25, 99]) {
  console.log(target, "->", firstFrom(list, target))
}`,
        focus: [9, 13, 14],
        seconds: 10,
      },
      {
        text: "Never write `low = middle` here. With 3 and 4, the middle is rounded down to 3. Then `low` stays 3, and the loop never ends. Every round has to make the part smaller, and `+ 1` does.",
        code: `function firstFrom(list: number[], target: number): number {
  let low = 0
  let high = list.length
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] < target) low = middle + 1
    else high = middle
  }
  return low
}

const list = [10, 20, 20, 30]
for (const target of [5, 20, 25, 99]) {
  console.log(target, "->", firstFrom(list, target))
}`,
        focus: [5, 6],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-next-bus",
    title: "The next bus",
    assignment:
      "You have a sorted list with the departure times of a bus, in minutes after midnight. Write `nextBus`, which returns the time of the first bus you can still catch.\n\n- If a bus leaves exactly now, you can catch it.\n- If there are no more buses, return `null`.\n\nFor `[420, 450, 480]` and 430, that's 450.\n\nThe list can be very long. One check has a million times, and stops you if you look at more than 100 of them. So copying the list is too much as well.",
    starter: `console.log(nextBus([420, 450, 480], 430)) // 450
console.log(nextBus([420, 450, 480], 500)) // null

function nextBus(times: number[], now: number): number | null {
  throw new Error("todo")
}
`,
    solution: `console.log(nextBus([420, 450, 480], 430)) // 450
console.log(nextBus([420, 450, 480], 500)) // null

function nextBus(times: number[], now: number): number | null {
  let low = 0
  let high = times.length
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (times[middle] < now) low = middle + 1
    else high = middle
  }
  return low < times.length ? times[low] : null
}
`,
    checks: {
      tests: [
        {
          label: "Finds the first bus after now",
          code: `assert.equal(nextBus([420, 450, 480], 430), 450)
assert.equal(nextBus([420, 450, 480], 451), 480)
assert.equal(nextBus([420, 450, 480], 0), 420)`,
        },
        {
          label: "Catches a bus that leaves right now",
          code: `for (const time of [420, 450, 480]) {
  assert.equal(nextBus([420, 450, 480], time), time)
}`,
        },
        {
          label: "Returns null after the last bus, or without buses",
          code: `assert.equal(nextBus([420, 450, 480], 481), null)
assert.equal(nextBus([], 0), null)`,
        },
        {
          label: "Looks at no more than 100 of a million times",
          code: `let looks = 0
const times = new Proxy(Array.from({ length: 1_000_000 }, (_, i) => i * 2), {
  get(list, key) {
    if (typeof key === "string" && Number.isInteger(Number(key)) && ++looks > 100) {
      throw new Error("This looks at more than 100 times")
    }
    return Reflect.get(list, key)
  },
})
for (const now of [0, 777_777, 1_999_998]) {
  looks = 0
  assert.equal(nextBus(times, now), Math.ceil(now / 2) * 2)
}`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "from-first-to-last",
    title: "From first to last",
    assignment:
      "A log is sorted by time, and many lines can have the same time. Write `span`, which returns the index of the first and of the last line with a certain time.\n\nFor `[5, 7, 7, 7, 9]` and 7, that's `[1, 3]`. If there's only one, both are the same: for 9 it's `[4, 4]`. If it isn't there, return `null`.\n\nA million lines can all have the same time. The check stops you after 200 looks at the list. So finding one of them, and walking to the left and the right from there, is too slow.",
    starter: `console.log(span([5, 7, 7, 7, 9], 7)) // [ 1, 3 ]
console.log(span([5, 7, 7, 7, 9], 8)) // null

function span(times: number[], time: number): [number, number] | null {
  throw new Error("todo")
}
`,
    solution: `console.log(span([5, 7, 7, 7, 9], 7)) // [ 1, 3 ]
console.log(span([5, 7, 7, 7, 9], 8)) // null

function span(times: number[], time: number): [number, number] | null {
  const first = firstWhere(times, (other) => other >= time)
  const end = firstWhere(times, (other) => other > time)
  return first === end ? null : [first, end - 1]
}

/** The first index with a yes. The length if there is none. */
function firstWhere(
  times: number[],
  test: (time: number) => boolean
): number {
  let low = 0
  let high = times.length
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (test(times[middle])) high = middle
    else low = middle + 1
  }
  return low
}
`,
    checks: {
      tests: [
        {
          label: "Finds the first and the last one",
          code: `assert.deepEqual(span([5, 7, 7, 7, 9], 7), [1, 3])
assert.deepEqual(span([2, 2, 3, 3], 2), [0, 1])
assert.deepEqual(span([2, 2, 3, 3], 3), [2, 3])`,
        },
        {
          label: "Works if there's only one",
          code: `assert.deepEqual(span([5, 7, 7, 7, 9], 9), [4, 4])
assert.deepEqual(span([5, 7, 7, 7, 9], 5), [0, 0])
assert.deepEqual(span([1.5], 1.5), [0, 0])`,
        },
        {
          label: "Returns null if it isn't there",
          code: `for (const time of [1, 6, 8, 10]) {
  assert.equal(span([5, 7, 7, 7, 9], time), null)
}
assert.equal(span([], 7), null)`,
        },
        {
          label: "Looks at no more than 200 of a million lines",
          code: `let looks = 0
const count = (list) => new Proxy(list, {
  get(list, key) {
    if (typeof key === "string" && Number.isInteger(Number(key)) && ++looks > 200) {
      throw new Error("This looks at more than 200 lines")
    }
    return Reflect.get(list, key)
  },
})
assert.deepEqual(span(count(Array(1_000_000).fill(7)), 7), [0, 999_999])
looks = 0
const pairs = Array.from({ length: 1_000_000 }, (_, i) => Math.floor(i / 2))
assert.deepEqual(span(count(pairs), 1234), [2468, 2469])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-seat-in-the-hall",
    title: "A seat in the hall",
    assignment:
      "A concert hall has rows with the same number of seats. The seat numbers go up from left to right, and every row starts higher than where the one before it ended. Some numbers are skipped:\n\n```\n[\n  [ 1,  2,  5],\n  [ 8,  9, 12],\n  [20, 21, 30],\n]\n```\n\nWrite `findSeat`, which returns the index of the row and the index in that row. For seat 9, that's `[1, 1]`. If the number doesn't exist, return `null`.\n\nThere is always at least one row, with at least one seat. A list of lists like this is also called a matrix. One check has 1000 rows of 1000 seats, and stops you if you get more than 200 rows and seats out of it. So you can't put all rows in one list first, and you can't go through them one by one.",
    starter: `const hall = [
  [1, 2, 5],
  [8, 9, 12],
  [20, 21, 30],
]
console.log(findSeat(hall, 9)) // [ 1, 1 ]
console.log(findSeat(hall, 10)) // null

function findSeat(
  hall: number[][],
  seat: number
): [number, number] | null {
  throw new Error("todo")
}
`,
    solution: `const hall = [
  [1, 2, 5],
  [8, 9, 12],
  [20, 21, 30],
]
console.log(findSeat(hall, 9)) // [ 1, 1 ]
console.log(findSeat(hall, 10)) // null

function findSeat(
  hall: number[][],
  seat: number
): [number, number] | null {
  // As if all rows are one long list.
  const width = hall[0].length
  let low = 0
  let high = hall.length * width - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    const row = Math.floor(middle / width)
    const number = hall[row][middle % width]
    if (number === seat) return [row, middle % width]
    if (number < seat) low = middle + 1
    else high = middle - 1
  }
  return null
}
`,
    checks: {
      tests: [
        {
          label: "Finds every seat",
          code: `const hall = [[1, 2, 5, 6], [8, 9, 12, 13], [20, 21, 30, 31]]
for (const [row, seats] of hall.entries()) {
  for (const [place, seat] of seats.entries()) {
    assert.deepEqual(findSeat(hall, seat), [row, place])
  }
}`,
        },
        {
          label: "Returns null if the number doesn't exist",
          code: `const hall = [[1, 2, 5], [8, 9, 12], [20, 21, 30]]
for (const seat of [0, 3, 6, 10, 15, 25, 99]) {
  assert.equal(findSeat(hall, seat), null)
}`,
        },
        {
          label: "Works with one row, one column and one seat",
          code: `assert.deepEqual(findSeat([[3, 5, 8]], 8), [0, 2])
assert.deepEqual(findSeat([[3], [5], [8]], 5), [1, 0])
assert.deepEqual(findSeat([[7]], 7), [0, 0])
assert.equal(findSeat([[7]], 8), null)`,
        },
        {
          label: "Looks no more than 200 times in a large hall",
          code: `let looks = 0
const count = (list) => new Proxy(list, {
  get(list, key) {
    if (typeof key === "string" && Number.isInteger(Number(key)) && ++looks > 200) {
      throw new Error("This looks more than 200 times")
    }
    return Reflect.get(list, key)
  },
})
const hall = count(Array.from({ length: 1000 }, (_, row) =>
  count(Array.from({ length: 1000 }, (_, place) => row * 1000 + place))
))
for (const [row, place] of [[0, 0], [456, 789], [999, 999]]) {
  looks = 0
  assert.deepEqual(findSeat(hall, row * 1000 + place), [row, place])
}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-list-that-was-cut",
    title: "A list that was cut",
    steps: [
      {
        text: "Someone cut a sorted list in two, and put the back part in front. That's called a rotated list. It isn't sorted anymore. Can we still find the 20 with a binary search?",
        code: `const list = [50, 60, 70, 10, 20, 30, 40]
const target = 20

let low = 0
let high = list.length - 1
const middle = Math.floor((low + high) / 2)
console.log(list[low], list[middle], list[high])`,
        focus: [1, 7],
        seconds: 11,
      },
      {
        text: "There's only one place where the numbers drop. So at least one of the two halves is still sorted. The left one isn't: it starts at 50 and ends at 10. So the right one is.",
        code: `const list = [50, 60, 70, 10, 20, 30, 40]
const target = 20

let low = 0
let high = list.length - 1
const middle = Math.floor((low + high) / 2)
const leftSorted = list[low] <= list[middle]
console.log("left sorted?", leftSorted)`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "In a sorted half, you only have to look at the ends to know if the target can be in it. 20 is between 10 and 40, so it can only be on the right. And the other half is gone.",
        code: `const list = [50, 60, 70, 10, 20, 30, 40]
const target = 20

let low = 0
let high = list.length - 1
const middle = Math.floor((low + high) / 2)
const leftSorted = list[low] <= list[middle]
const inRight = list[middle] < target && target <= list[high]
console.log("left sorted?", leftSorted, "in right?", inRight)`,
        focus: [8],
        seconds: 12,
      },
      {
        text: "That works in every round. Find the half that is sorted, see if the target is in it, and if not, go on in the other half. All numbers have to be different for this.",
        code: `function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    const leftSorted = list[low] <= list[middle]
    const inLeft = list[low] <= target && target < list[middle]
    const inRight = list[middle] < target && target <= list[high]
    const goLeft = leftSorted ? inLeft : !inRight
    if (goLeft) high = middle - 1
    else low = middle + 1
  }
  return -1
}

console.log(find([50, 60, 70, 10, 20, 30, 40], 20))`,
        focus: [7, 8, 9, 10],
        seconds: 12,
      },
      {
        text: "Every round still halves what is left, so it's O(log n). The list doesn't have to be completely sorted. You only need a way to see which half can't have the answer.",
        code: `function find(list: number[], target: number): number {
  let low = 0
  let high = list.length - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    if (list[middle] === target) return middle
    const leftSorted = list[low] <= list[middle]
    const inLeft = list[low] <= target && target < list[middle]
    const inRight = list[middle] < target && target <= list[high]
    const goLeft = leftSorted ? inLeft : !inRight
    if (goLeft) high = middle - 1
    else low = middle + 1
  }
  return -1
}

const list = [50, 60, 70, 10, 20, 30, 40]
console.log(find(list, 60), find(list, 40), find(list, 55))`,
        focus: [11, 12, 18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-lowest-point",
    title: "The lowest point",
    assignment:
      "You get a sorted list that was cut in two, with the back part in front, like in the lesson. Write `start`, which returns the index of the lowest number. That's where the sorted list used to start.\n\n- For `[50, 60, 10, 20, 30]`, that's 2.\n- The list can also be in one piece. Then it's 0.\n- All numbers are different, and there is at least one.\n\nOne check has a million numbers, and stops you after 100 looks at the list. You don't know the number you're looking for this time. Which number can you compare the middle with, to know on which side the drop is?",
    starter: `console.log(start([50, 60, 10, 20, 30])) // 2
console.log(start([10, 20, 30])) // 0

function start(list: number[]): number {
  throw new Error("todo")
}
`,
    solution: `console.log(start([50, 60, 10, 20, 30])) // 2
console.log(start([10, 20, 30])) // 0

function start(list: number[]): number {
  let low = 0
  let high = list.length - 1
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    // Higher than the last one, so the drop is still to come.
    if (list[middle] > list[high]) low = middle + 1
    else high = middle
  }
  return low
}
`,
    checks: {
      tests: [
        {
          label: "Finds the lowest number, wherever the cut was",
          code: `const sorted = [10, 20, 30, 40, 50, 60, 70]
for (let cut = 1; cut < 7; cut++) {
  const list = [...sorted.slice(cut), ...sorted.slice(0, cut)]
  assert.equal(start(list), 7 - cut, "It's wrong for " + list.join(" "))
}`,
        },
        {
          label: "Works if the list is in one piece",
          code: `assert.equal(start([10, 20, 30]), 0)
assert.equal(start([10, 20, 30, 40]), 0)`,
        },
        {
          label: "Works with one or two numbers",
          code: `assert.equal(start([5]), 0)
assert.equal(start([5, 9]), 0)
assert.equal(start([9, 5]), 1)`,
        },
        {
          label: "Looks at no more than 100 of a million numbers",
          code: `let looks = 0
const million = 1_000_000
for (const lowest of [0, 1, 345_678, million - 1]) {
  looks = 0
  const numbers = Array.from({ length: million }, (_, i) => (i - lowest + million) % million)
  const list = new Proxy(numbers, {
    get(list, key) {
      if (typeof key === "string" && Number.isInteger(Number(key)) && ++looks > 100) {
        throw new Error("This looks at more than 100 numbers")
      }
      return Reflect.get(list, key)
    },
  })
  assert.equal(start(list), lowest)
}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-no-to-yes",
    title: "From no to yes",
    steps: [
      {
        text: "An app has 100 versions. Something broke along the way, and every version after that is broken too. This function tests one version, and that takes an hour. Which one was the first?",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 37 // We don't know this, of course.
}

console.log(isBroken(20), isBroken(80))`,
        focus: [3, 4, 5],
        seconds: 12,
      },
      {
        text: "You can try them one by one, starting at version 1. That takes 37 hours.",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 37 // We don't know this, of course.
}

let version = 1
while (!isBroken(version)) version++
console.log(version, "in", tests, "tests")`,
        focus: [8, 9],
        seconds: 7,
      },
      {
        text: "But think of all the answers in a row: no, no, no, yes, yes, yes. It changes only once. So if version 50 is broken, everything after it is too, and you never have to test those.",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 37 // We don't know this, of course.
}

let low = 1
let high = 100
const middle = Math.floor((low + high) / 2)
if (isBroken(middle)) high = middle
else low = middle + 1
console.log(low, high)`,
        focus: [8, 9, 10, 11, 12],
        seconds: 12,
      },
      {
        text: "That's a binary search, without a list. We look for the first yes. Every test halves what's left, so 7 hours are enough.",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 37 // We don't know this, of course.
}

let low = 1
let high = 100
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (isBroken(middle)) high = middle
  else low = middle + 1
}
console.log(low, "in", tests, "tests")`,
        focus: [10, 11, 12, 13],
        seconds: 10,
      },
      {
        text: "So what you need isn't really a sorted list. It's a question with yes or no as the answer, that changes only once. In a sorted list, that question was: is this number high enough?",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 37 // We don't know this, of course.
}

let low = 1
let high = 100
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (isBroken(middle)) high = middle
  else low = middle + 1
}
console.log(low, "in", tests, "tests")`,
        focus: [12],
        seconds: 12,
      },
      {
        text: "This loop always ends with an answer, also if nothing is broken. Then it says 100. If that's possible, test the last one too, or let `high` start one past the end.",
        code: `let tests = 0

function isBroken(version: number): boolean {
  tests++
  return version >= 500 // Version 100 is still fine.
}

let low = 1
let high = 100
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (isBroken(middle)) high = middle
  else low = middle + 1
}
console.log(low, "broken?", isBroken(low))`,
        focus: [9, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-side-of-a-square",
    title: "The side of a square",
    assignment:
      "A square field has an area of 2 square meters. How long is one side? You need the square root for that: the number that gives 2 if you multiply it by itself.\n\nWrite `side`, which gets the area and returns the length of a side. Don't use `Math.sqrt`, `Math.hypot`, `Math.pow` or `**`.\n\n- The area is a number from 0 up to a million million (`1e12`), and it can have decimals.\n- Your answer may be off by one millionth (`0.000001`) at most.\n- Look out with an area below 1. The side of 0.25 is 0.5, so it's more than the area itself.\n\nWith decimals there's no next number, so `middle + 1` makes no sense. And `low` and `high` may never become exactly the same. So don't wait for that: halve the distance 100 times, and it's small enough for sure.",
    starter: `console.log(side(9)) // about 3
console.log(side(2)) // about 1.414214
console.log(side(0.25)) // about 0.5

function side(area: number): number {
  throw new Error("todo")
}
`,
    solution: `console.log(side(9)) // about 3
console.log(side(2)) // about 1.414214
console.log(side(0.25)) // about 0.5

function side(area: number): number {
  let low = 0
  let high = Math.max(1, area)
  for (let i = 0; i < 100; i++) {
    const middle = (low + high) / 2
    if (middle * middle < area) low = middle
    else high = middle
  }
  return high
}
`,
    checks: {
      tests: [
        {
          label: "Finds sides that are whole numbers",
          code: `for (const length of [1, 2, 3, 12, 1000]) {
  const got = side(length * length)
  assert(Math.abs(got - length) <= 0.000001, "side(" + length * length + ") gave " + got)
}`,
        },
        {
          label: "Finds sides with decimals",
          code: `for (const area of [2, 10, 12.5, 99.9]) {
  const got = side(area)
  assert(Math.abs(got - Math.sqrt(area)) <= 0.000001, "side(" + area + ") gave " + got)
}`,
        },
        {
          label: "Works for an area below 1, and for 0",
          code: `for (const area of [0.25, 0.01, 0.9, 0]) {
  const got = side(area)
  assert(Math.abs(got - Math.sqrt(area)) <= 0.000001, "side(" + area + ") gave " + got)
}`,
        },
        {
          label: "Stays fast and precise for a huge area",
          code: `for (const area of [1e12, 123_456_789_012]) {
  const got = side(area)
  assert(Math.abs(got - Math.sqrt(area)) <= 0.000001, "side(" + area + ") gave " + got)
}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "searching-for-an-answer",
    title: "Searching for an answer",
    steps: [
      {
        text: "You have 8 hours to read four chapters. You start every chapter in a new hour, so 30 pages at 20 pages per hour take 2 hours. How fast do you have to read, at least?",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

console.log(hours(20))`,
        focus: [1, 5],
        seconds: 12,
      },
      {
        text: "Calculating the best speed directly is hard. But checking a speed is easy. And if a speed is fast enough, every higher speed is too. So the answers go from no to yes, once.",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

for (const speed of [5, 10, 15, 20, 25]) {
  console.log(speed, hours(speed), hours(speed) <= 8)
}`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "What are the limits? The slowest is 1 page per hour. And faster than the longest chapter makes no difference, because then every chapter already takes one hour.",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

let low = 1
let high = Math.max(...chapters)
console.log(low, high, "takes", hours(high))`,
        focus: [9, 10],
        seconds: 11,
      },
      {
        text: "Between those two, we search for the first speed that works. We don't search in a list, but in all possible answers. It's 15 pages per hour.",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

let low = 1
let high = Math.max(...chapters)
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (hours(middle) <= 8) high = middle
  else low = middle + 1
}
console.log(low)`,
        focus: [11, 12, 13, 14],
        seconds: 10,
      },
      {
        text: "To be sure, check the speed right below it. With 14 it takes 10 hours, so that's too slow. The answer is exactly on the edge.",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

let low = 1
let high = Math.max(...chapters)
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (hours(middle) <= 8) high = middle
  else low = middle + 1
}
console.log(low, hours(low), hours(low - 1))`,
        focus: [16],
        seconds: 9,
      },
      {
        text: "One check goes through all chapters, and you need about log₂ of the number of possible speeds. Even with a billion speeds, that's only 30 checks. Look for this when you read “at least” or “at most”.",
        code: `const chapters = [30, 12, 45, 20]

function hours(speed: number): number {
  let sum = 0
  for (const pages of chapters) sum += Math.ceil(pages / speed)
  return sum
}

let low = 1
let high = Math.max(...chapters)
while (low < high) {
  const middle = Math.floor((low + high) / 2)
  if (hours(middle) <= 8) high = middle
  else low = middle + 1
}
console.log(low, Math.ceil(Math.log2(1_000_000_000)))`,
        focus: [5, 13],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-smallest-truck",
    title: "The smallest truck",
    assignment:
      "A row of parcels has to leave within a number of days. Every day, one truck takes as many parcels as it can, from the front of the row. The order of the row can't change, and a parcel can't be split. If the next one doesn't fit, it waits until tomorrow.\n\nWrite `smallestTruck`. It gets the weights and the number of days, and returns the lowest capacity that gets everything out in time.\n\nWith `[3, 2, 2, 4, 1, 4]` and 3 days, that's 6: first 3 + 2, then 2 + 4, and then 1 + 4.\n\n- All weights are whole numbers above 0, and there is at least one parcel and one day.\n- There can be more days than parcels. Then some days there is no truck.\n- There can be 50,000 parcels, and capacities up to 500 million. Trying every capacity is too slow.\n\nThink about the limits first. A truck that can't even carry the heaviest parcel never works.",
    starter: `console.log(smallestTruck([3, 2, 2, 4, 1, 4], 3)) // 6

function smallestTruck(weights: number[], days: number): number {
  throw new Error("todo")
}
`,
    solution: `console.log(smallestTruck([3, 2, 2, 4, 1, 4], 3)) // 6

function smallestTruck(weights: number[], days: number): number {
  let low = 0
  let high = 0
  for (const weight of weights) {
    low = Math.max(low, weight)
    high += weight
  }
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (daysNeeded(weights, middle) <= days) high = middle
    else low = middle + 1
  }
  return low
}

function daysNeeded(weights: number[], capacity: number): number {
  let days = 1
  let load = 0
  for (const weight of weights) {
    if (load + weight > capacity) {
      days++
      load = 0
    }
    load += weight
  }
  return days
}
`,
    checks: {
      tests: [
        {
          label: "Finds the smallest truck",
          code: `assert.equal(smallestTruck([3, 2, 2, 4, 1, 4], 3), 6)
assert.equal(smallestTruck([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), 15)`,
        },
        {
          label: "Keeps the parcels in the same order",
          code: `assert.equal(smallestTruck([5, 1, 1, 5], 2), 6)
assert.equal(smallestTruck([1, 5, 5, 1], 3), 6)
assert.equal(smallestTruck([1, 9, 1, 9], 2), 10)
assert.equal(smallestTruck([9, 1, 9, 1, 9], 2), 19)`,
        },
        {
          label: "Works with one day",
          code: `assert.equal(smallestTruck([3, 2, 2], 1), 7)
assert.equal(smallestTruck([8], 1), 8)`,
        },
        {
          label: "Always fits the heaviest parcel",
          code: `assert.equal(smallestTruck([2, 9, 3], 3), 9)
assert.equal(smallestTruck([2, 9, 3], 10), 9)`,
        },
        {
          label: "Stays fast with 50,000 parcels",
          code: `const weights = Array(50_000).fill(10_000)
assert.equal(smallestTruck(weights, 10), 50_000_000)
assert.equal(smallestTruck(weights, 1), 500_000_000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "keep-your-distance",
    title: "Keep your distance",
    assignment:
      "Ice cream sellers want a spot on the beach, as far away from each other as possible. Write `distance`. It gets the spots where someone may stand, in meters from the pier, and the number of sellers. Everyone gets their own spot.\n\nLook at the two sellers who are closest to each other. `distance` returns the **largest** number of meters that can be between those two.\n\nFor the spots `[1, 9, 2, 8, 4]` and 3 sellers, that's 3: they stand at 1, 4 and 8, or at 1, 4 and 9.\n\n- The spots are whole numbers, all different, and in **no particular order**. Don't change the list.\n- There are at least 2 sellers, and always enough spots.\n- There can be 50,000 spots on a beach of a billion meters.\n\nThis time you don't look for the first distance that works. What happens to the answers when the distance goes up?",
    starter: `console.log(distance([1, 9, 2, 8, 4], 3)) // 3

function distance(spots: number[], sellers: number): number {
  throw new Error("todo")
}
`,
    solution: `console.log(distance([1, 9, 2, 8, 4], 3)) // 3

function distance(spots: number[], sellers: number): number {
  const sorted = spots.toSorted((a, b) => a - b)
  let low = 1
  let high = sorted[sorted.length - 1] - sorted[0] + 1
  // Look for the first distance that doesn't work.
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (countSellers(sorted, middle) < sellers) high = middle
    else low = middle + 1
  }
  return low - 1
}

/** How many sellers fit, if everyone takes the first spot they can. */
function countSellers(sorted: number[], distance: number): number {
  let count = 1
  let last = sorted[0]
  for (const spot of sorted) {
    if (spot - last >= distance) {
      count++
      last = spot
    }
  }
  return count
}
`,
    checks: {
      tests: [
        {
          label: "Finds the largest distance",
          code: `assert.equal(distance([1, 9, 2, 8, 4], 3), 3)
assert.equal(distance([10, 20, 30, 40, 50], 3), 20)
assert.equal(distance([0, 6, 7, 13], 3), 6)`,
        },
        {
          label: "Sorts the spots as numbers, and leaves the list alone",
          code: `const spots = [100, 9, 30, 1]
assert.equal(distance(spots, 3), 29)
assert.deepEqual(spots, [100, 9, 30, 1])`,
        },
        {
          label: "Works if there are two sellers, or no spots left",
          code: `assert.equal(distance([5, 1, 90], 2), 89)
assert.equal(distance([7, 8], 2), 1)
assert.equal(distance([3, 1, 2, 9], 4), 1)`,
        },
        {
          label: "Stays fast on a beach of a billion meters",
          code: `const spots = Array.from({ length: 50_000 }, (_, i) => ((i * 7919) % 50_000) * 20_000)
assert.equal(distance(spots, 1000), 1_000_000)
assert.equal(distance(spots, 2), 999_980_000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "somewhere-in-the-table",
    title: "Somewhere in the table",
    assignment:
      "The last one, and the hardest. A shop prints posters. The prices are in a table: every row is a larger size, and every column is better paper. So prices never go down from left to right, and never go down from top to bottom:\n\n```\n[\n  [ 2,  5,  9],\n  [ 4,  6, 11],\n  [ 7, 10, 12],\n]\n```\n\nWrite `priceAt(table, place)`, which returns the price in that place if you'd put all of them in order. Place 1 is the lowest. Here, place 4 is 6, because 2, 4 and 5 are lower.\n\n- All prices are whole numbers of 0 or more, and the same price can be there more than once. Each one counts. In `[[1, 1], [1, 3]]`, place 3 is 1.\n- All rows have the same length, and `place` always exists.\n- One check has 2000 rows of 2000 prices, and stops you after 2 million looks at a price. That's only half of the table, so putting everything in one list is too much.\n\nLook at the last few challenges again. You can't calculate the answer directly. But if someone names a price, what can you check?",
    starter: `const table = [
  [2, 5, 9],
  [4, 6, 11],
  [7, 10, 12],
]
console.log(priceAt(table, 4)) // 6

function priceAt(table: number[][], place: number): number {
  throw new Error("todo")
}
`,
    solution: `const table = [
  [2, 5, 9],
  [4, 6, 11],
  [7, 10, 12],
]
console.log(priceAt(table, 4)) // 6

function priceAt(table: number[][], place: number): number {
  const lastRow = table[table.length - 1]
  let low = table[0][0]
  let high = lastRow[lastRow.length - 1]
  // The first price with enough prices up to and including it.
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    let count = 0
    for (const row of table) count += countUpTo(row, middle)
    if (count >= place) high = middle
    else low = middle + 1
  }
  return low
}

/** How many prices in this row are at most the limit. */
function countUpTo(row: number[], limit: number): number {
  let low = 0
  let high = row.length
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (row[middle] <= limit) low = middle + 1
    else high = middle
  }
  return low
}
`,
    checks: {
      tests: [
        {
          label: "Finds every place in the example",
          code: `const table = [[2, 5, 9], [4, 6, 11], [7, 10, 12]]
const prices = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((place) => priceAt(table, place))
assert.deepEqual(prices, [2, 4, 5, 6, 7, 9, 10, 11, 12])`,
        },
        {
          label: "Counts equal prices separately",
          code: `const places = [1, 2, 3, 4]
assert.deepEqual(places.map((place) => priceAt([[1, 1], [1, 3]], place)), [1, 1, 1, 3])
assert.deepEqual(places.map((place) => priceAt([[0, 5], [5, 5]], place)), [0, 5, 5, 5])`,
        },
        {
          label: "Only returns prices that are in the table",
          code: `const table = [[10, 200], [100, 3000]]
const prices = [1, 2, 3, 4].map((place) => priceAt(table, place))
assert.deepEqual(prices, [10, 100, 200, 3000])`,
        },
        {
          label: "Works with one row, and with one price",
          code: `assert.equal(priceAt([[3, 8, 20]], 2), 8)
assert.equal(priceAt([[3], [8], [20]], 3), 20)
assert.equal(priceAt([[7]], 1), 7)`,
        },
        {
          label: "Looks at no more than 2 million of 4 million prices",
          code: `let looks = 0
const table = Array.from({ length: 2000 }, (_, row) =>
  new Proxy(Array.from({ length: 2000 }, (_, column) => (row + 1) * (column + 1)), {
    get(list, key) {
      if (typeof key === "string" && Number.isInteger(Number(key)) && ++looks > 2_000_000) {
        throw new Error("This looks at more than 2 million prices")
      }
      return Reflect.get(list, key)
    },
  })
)
assert.equal(priceAt(table, 2_000_000), 747_696)`,
        },
      ],
    },
  },
]
