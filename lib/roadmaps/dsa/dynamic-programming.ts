import type { Item } from "@/lib/roadmaps/types"

export const dynamicProgramming: Item[] = [
  {
    kind: "lesson",
    slug: "the-same-question-again",
    title: "The same question again",
    steps: [
      {
        text: "You climb stairs, one or two steps at a time. In how many ways can you get to the top? Your last move was 1 step or 2, so it's the ways to get to the step before, plus the ways to the one before that.",
        code: `function climb(steps: number): number {
  if (steps <= 1) return 1
  return climb(steps - 1) + climb(steps - 2)
}

console.log(climb(5))`,
        focus: [2, 3],
        seconds: 13,
      },
      {
        text: "For 5 steps there are 8 ways. We count the calls, and there are 15. But there are only six different questions, from `climb(0)` to `climb(5)`. It answers `climb(2)` three times.",
        code: `let calls = 0

function climb(steps: number): number {
  calls++
  if (steps <= 1) return 1
  return climb(steps - 1) + climb(steps - 2)
}

console.log(climb(5), calls)`,
        focus: [1, 4, 9],
        seconds: 13,
      },
      {
        text: "With 30 steps, it's more than 2.6 million calls, for 31 different questions. These are called overlapping subproblems: smaller versions of the problem that come back again and again.",
        code: `let calls = 0

function climb(steps: number): number {
  calls++
  if (steps <= 1) return 1
  return climb(steps - 1) + climb(steps - 2)
}

console.log(climb(30), calls)`,
        focus: [9],
        seconds: 12,
      },
      {
        text: "So write down every answer, and look there first. That's memoization. Now 59 calls are enough. The work went from exponential to O(n).",
        code: `const known = new Map<number, number>()
let calls = 0

function climb(steps: number): number {
  calls++
  if (steps <= 1) return 1
  const answer = known.get(steps)
  if (answer !== undefined) return answer
  const ways = climb(steps - 1) + climb(steps - 2)
  known.set(steps, ways)
  return ways
}

console.log(climb(30), calls)`,
        focus: [1, 7, 8, 10],
        seconds: 11,
      },
      {
        text: "This is dynamic programming: build an answer from smaller answers, and calculate each of those only once. It's worth trying if a problem asks for a number of ways, or for the best one.",
        code: `const known = new Map<number, number>()
let calls = 0

function climb(steps: number): number {
  calls++
  if (steps <= 1) return 1
  const answer = known.get(steps)
  if (answer !== undefined) return answer
  const ways = climb(steps - 1) + climb(steps - 2)
  known.set(steps, ways)
  return ways
}

console.log(climb(30), calls)`,
        focus: [9, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "pave-the-path",
    title: "Pave the path",
    assignment:
      "You pave a garden path with tiles that are 1, 3 or 4 meters long. `pave` returns in how many ways you can do that. A path of 4 meters has 4 ways: `1+1+1+1`, `1+3`, `3+1` and `4`.\n\nThe answers are right, but a path of 70 meters takes far too long. Make it fast, without changing how it calculates an answer.",
    starter: `function pave(length: number): number {
  if (length < 0) return 0
  if (length === 0) return 1
  return pave(length - 1) + pave(length - 3) + pave(length - 4)
}

console.log(pave(4))
`,
    solution: `const known = new Map<number, number>()

function pave(length: number): number {
  if (length < 0) return 0
  if (length === 0) return 1
  const answer = known.get(length)
  if (answer !== undefined) return answer
  const ways = pave(length - 1) + pave(length - 3) + pave(length - 4)
  known.set(length, ways)
  return ways
}

console.log(pave(4))
`,
    checks: {
      tests: [
        {
          label: "Still gives the right answers",
          code: `assert.deepEqual([1, 2, 3, 4, 5, 6].map((length) => pave(length)), [1, 1, 2, 4, 6, 9])`,
        },
        {
          label: "Has one way to pave nothing",
          code: `assert.equal(pave(0), 1)`,
        },
        {
          label: "Is fast for a path of 70 meters",
          code: `assert.equal(pave(70), 222915410843904)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-small-to-large",
    title: "From small to large",
    steps: [
      {
        text: "With memoization, you start at the large question and work down. You can also start at the bottom. There's 1 way to stay at step 0, and 1 way to get to step 1.",
        code: `const steps = 6
const ways = [1, 1]

console.log(ways)`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "From there, you fill in a table, step by step. Every answer needs the two before it, and those are always ready. No recursion, and no check whether you know it already.",
        code: `const steps = 6
const ways = [1, 1]

for (let step = 2; step <= steps; step++) {
  ways[step] = ways[step - 1] + ways[step - 2]
}

console.log(ways)`,
        focus: [4, 5, 6],
        seconds: 12,
      },
      {
        text: "Three words you'll see a lot. The state is what a place in the table means: `ways[step]` is the number of ways to get to that step. Be able to say that in one sentence.",
        code: `const steps = 6
// ways[step]: the number of ways to get to that step.
const ways = [1, 1]

for (let step = 2; step <= steps; step++) {
  ways[step] = ways[step - 1] + ways[step - 2]
}

console.log(ways)`,
        focus: [2],
        seconds: 12,
      },
      {
        text: "The transition is how you get an answer from smaller ones. And the base cases are the answers you know without calculating: the first two.",
        code: `const steps = 6
// ways[step]: the number of ways to get to that step.
const ways = [1, 1]

for (let step = 2; step <= steps; step++) {
  ways[step] = ways[step - 1] + ways[step - 2]
}

console.log(ways)`,
        focus: [3, 6],
        seconds: 10,
      },
      {
        text: "This never looks back more than two steps. So you don't need the whole table, only the last two answers. That takes O(1) memory instead of O(n).",
        code: `const steps = 6
let previous = 1
let current = 1

for (let step = 2; step <= steps; step++) {
  const next = current + previous
  previous = current
  current = next
}

console.log(current)`,
        focus: [2, 3, 6, 7, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "mind-the-broken-step",
    title: "Mind the broken step",
    assignment:
      "These old stairs have a few broken steps, which you can't stand on. You do take larger strides: 1, 2 or 3 steps at a time.\n\nWrite `climb`. It gets the number of steps and a list of the broken ones, and returns in how many ways you can get to the top.\n\nWith 4 steps, of which step 2 is broken, there are 3 ways: you stand on `1, 4`, on `3, 4`, or on `1, 3, 4`.\n\n- You start on the ground, which is step 0. The top is the last step, and it's never broken.\n- There is at least one step.\n- If you can't get there, the answer is 0.\n- It should be fast with 50 steps.",
    starter: `function climb(steps: number, broken: number[]): number {
  throw new Error("todo")
}

console.log(climb(4, [2]))
`,
    solution: `function climb(steps: number, broken: number[]): number {
  // ways[step]: the number of ways to get to that step.
  const ways = [1]
  for (let step = 1; step <= steps; step++) {
    ways[step] = 0
    if (broken.includes(step)) continue
    for (let stride = 1; stride <= 3 && stride <= step; stride++) {
      ways[step] += ways[step - stride]
    }
  }
  return ways[steps]
}

console.log(climb(4, [2]))
`,
    checks: {
      tests: [
        {
          label: "Avoids a broken step",
          code: `assert.equal(climb(4, [2]), 3)
assert.equal(climb(3, [1]), 2)`,
        },
        {
          label: "Works on stairs without broken steps",
          code: `assert.deepEqual([1, 2, 3, 4, 5].map((steps) => climb(steps, [])), [1, 2, 4, 7, 13])`,
        },
        {
          label: "Works with a few broken steps",
          code: `assert.equal(climb(7, [5, 2]), 8)
assert.equal(climb(6, [1, 2, 4, 5]), 1)`,
        },
        {
          label: "Gives 0 if three in a row are broken",
          code: `assert.equal(climb(6, [2, 3, 4]), 0)`,
        },
        {
          label: "Is fast with 50 steps",
          code: `assert.equal(climb(50, [25]), 4030336783593)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "take-it-or-leave-it",
    title: "Take it or leave it",
    steps: [
      {
        text: "This is what you can earn on five days, but you never work two days in a row. Taking the best days first gives 60 and 50, and then nothing fits anymore. That's 110. Can it be more?",
        code: `const pay = [30, 50, 40, 10, 60]

console.log(pay)`,
        focus: [1],
        seconds: 11,
      },
      {
        text: "First the state. `best[day]` is the most you can have earned up to and including that day. It doesn't say whether you worked on the day itself.",
        code: `const pay = [30, 50, 40, 10, 60]
// best[day]: the most you can earn up to and including it.
const best: number[] = []

console.log(best)`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "Then the transition. On each day there are two choices. If you rest, you have what you had yesterday. If you work, you get today's pay, plus the best of two days ago. Take the higher one.",
        code: `const pay = [30, 50, 40, 10, 60]
// best[day]: the most you can earn up to and including it.
const best: number[] = []

for (let day = 0; day < pay.length; day++) {
  const rest = best[day - 1] ?? 0
  const work = pay[day] + (best[day - 2] ?? 0)
  best[day] = Math.max(rest, work)
}

console.log(best)`,
        focus: [6, 7, 8],
        seconds: 13,
      },
      {
        text: "The table is 30, 50, 70, 70, 130. So it can be 130, with 30, 40 and 60. Greedy chose the 50 and could never give it back. Here, both choices stay open until the end.",
        code: `const pay = [30, 50, 40, 10, 60]
// best[day]: the most you can earn up to and including it.
const best: number[] = []

for (let day = 0; day < pay.length; day++) {
  const rest = best[day - 1] ?? 0
  const work = pay[day] + (best[day - 2] ?? 0)
  best[day] = Math.max(rest, work)
}

console.log(best)`,
        focus: [11],
        seconds: 12,
      },
      {
        text: "Do you also want to know which days? Walk back through the table. If the best is the same as the day before, you could rest. Otherwise you worked, and you go two days back.",
        code: `const pay = [30, 50, 40, 10, 60]
// best[day]: the most you can earn up to and including it.
const best: number[] = []

for (let day = 0; day < pay.length; day++) {
  const rest = best[day - 1] ?? 0
  const work = pay[day] + (best[day - 2] ?? 0)
  best[day] = Math.max(rest, work)
}

const days: number[] = []
for (let day = pay.length - 1; day >= 0; day--) {
  if (best[day] === best[day - 1]) continue
  days.unshift(day)
  day--
}

console.log(best, days)`,
        focus: [12, 13, 14, 15],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "time-to-recover",
    title: "Time to recover",
    assignment:
      "A training app gives points for every day you work out. But your body needs rest, so you never train more than **two days in a row**.\n\nWrite `mostPoints`. It gets the points you can earn on each day, and returns the highest total.\n\nFor `[10, 20, 30]` that's 50: you train on the last two days. For `[30, 10, 10, 30]` it's 70, because you only skip one of the middle days.\n\n- The points are never negative.\n- Without any days, the total is 0.\n- It should be fast with 1,000 days.",
    starter: `function mostPoints(points: number[]): number {
  throw new Error("todo")
}

console.log(mostPoints([10, 20, 30]))
`,
    solution: `function mostPoints(points: number[]): number {
  // best[count]: the most points in the first \`count\` days.
  const best = [0]
  for (let count = 1; count <= points.length; count++) {
    const today = points[count - 1]
    const rest = best[count - 1]
    const afterRest = today + (best[count - 2] ?? 0)
    const twoInARow =
      count > 1 ? today + points[count - 2] + (best[count - 3] ?? 0) : 0
    best[count] = Math.max(rest, afterRest, twoInARow)
  }
  return best[points.length]
}

console.log(mostPoints([10, 20, 30]))
`,
    checks: {
      tests: [
        {
          label: "Trains two days, and then rests",
          code: `assert.equal(mostPoints([10, 20, 30]), 50)
assert.equal(mostPoints([30, 10, 10, 30]), 70)`,
        },
        {
          label: "Rests two days in a row if that's better",
          code: `assert.equal(mostPoints([10, 90, 90, 5, 5, 90, 90]), 360)
assert.equal(mostPoints([50, 1, 50, 50]), 150)`,
        },
        {
          label: "Works for a few days, or none",
          code: `assert.equal(mostPoints([]), 0)
assert.equal(mostPoints([7]), 7)
assert.equal(mostPoints([7, 8]), 15)`,
        },
        {
          label: "Is fast with 1,000 days",
          code: `assert.equal(mostPoints(Array(1000).fill(3)), 2001)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "tickets-for-the-train",
    title: "Tickets for the train",
    assignment:
      "You know on which days you'll take the train. There are tickets for 1 day, for 7 days in a row, and for 30 days in a row.\n\nWrite `cheapest`. It gets your travel days, from early to late, and the three prices in that order. It returns the lowest total.\n\nWith days `[1, 3, 5, 6, 20]` and prices `[3, 10, 30]` that's 13: a ticket for days 1 to 7, and one for day 20.\n\n- A ticket for 7 days that you use on day 3 for the first time, is valid from day 3 up to and including day 9.\n- A longer ticket isn't always more expensive.\n- Without travel days, you pay nothing.\n- You can travel on every day of the year, from 1 to 365.",
    starter: `function cheapest(days: number[], prices: [number, number, number]): number {
  throw new Error("todo")
}

console.log(cheapest([1, 3, 5, 6, 20], [3, 10, 30]))
`,
    solution: `function cheapest(days: number[], prices: [number, number, number]): number {
  const travel = new Set(days)
  const [one, seven, thirty] = prices
  // costs[day]: the lowest price for all trips up to and including it.
  const costs = [0]
  for (let day = 1; day <= 365; day++) {
    costs[day] = travel.has(day)
      ? Math.min(
          costs[day - 1] + one,
          costs[Math.max(0, day - 7)] + seven,
          costs[Math.max(0, day - 30)] + thirty
        )
      : costs[day - 1]
  }
  return costs[365]
}

console.log(cheapest([1, 3, 5, 6, 20], [3, 10, 30]))
`,
    checks: {
      tests: [
        {
          label: "Combines different tickets",
          code: `assert.equal(cheapest([1, 3, 5, 6, 20], [3, 10, 30]), 13)
assert.equal(cheapest([5, 80, 200], [3, 10, 30]), 9)`,
        },
        {
          label: "Knows how long a ticket is valid",
          code: `assert.equal(cheapest([3, 9], [6, 10, 30]), 10)
assert.equal(cheapest([3, 10], [6, 10, 30]), 12)
assert.equal(cheapest([10, 39], [20, 25, 30]), 30)
assert.equal(cheapest([10, 40], [20, 25, 30]), 40)`,
        },
        {
          label: "Takes a longer ticket if it's cheaper",
          code: `assert.equal(cheapest([12], [9, 5, 7]), 5)
assert.equal(cheapest([12, 25], [9, 5, 7]), 7)`,
        },
        {
          label: "Costs nothing without travel days",
          code: `assert.equal(cheapest([], [3, 10, 30]), 0)`,
        },
        {
          label: "Is fast if you travel every day",
          code: `const days = Array.from({ length: 365 }, (_, i) => i + 1)
assert.equal(cheapest(days, [3, 10, 35]), 430)
assert.equal(cheapest(days, [1, 10, 35]), 365)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-fewest-coins",
    title: "The fewest coins",
    steps: [
      {
        text: "Taking the largest coin first doesn't always give the fewest. For 6 with coins of 1, 3 and 4, greedy takes 4, 1 and 1. Now we can solve it for any coins. `best[sum]` is how many you need for that sum.",
        code: `const coins = [1, 3, 4]
const amount = 6
// best[sum]: the fewest coins that add up to it.
const best = [0]

console.log(best)`,
        focus: [1, 2, 3, 4],
        seconds: 13,
      },
      {
        text: "Some coin has to be the last one. We don't know which, so we try them all. If it's a 4, then what was there before is the best answer for `sum - 4`, and that's in the table.",
        code: `const coins = [1, 3, 4]
const amount = 6
// best[sum]: the fewest coins that add up to it.
const best = [0]

for (let sum = 1; sum <= amount; sum++) {
  best[sum] = Infinity
  for (const coin of coins) {
    if (coin > sum) continue
    best[sum] = Math.min(best[sum], best[sum - coin] + 1)
  }
}

console.log(best)`,
        focus: [8, 9, 10],
        seconds: 13,
      },
      {
        text: "The last number is 2: two coins of 3. When the loop got to 6, it compared coming from 5, from 3 and from 2. Those need 2, 1 and 2 coins, so 3 was the best place to come from.",
        code: `const coins = [1, 3, 4]
const amount = 6
// best[sum]: the fewest coins that add up to it.
const best = [0]

for (let sum = 1; sum <= amount; sum++) {
  best[sum] = Infinity
  for (const coin of coins) {
    if (coin > sum) continue
    best[sum] = Math.min(best[sum], best[sum - coin] + 1)
  }
}

console.log(best)`,
        focus: [10, 14],
        seconds: 13,
      },
      {
        text: "Every sum starts at `Infinity`, which means: not possible yet. Without a coin of 1, some sums stay that way. And `Infinity + 1` is still `Infinity`, so it never looks like a good answer.",
        code: `const coins = [3, 4]
const amount = 6
// best[sum]: the fewest coins that add up to it.
const best = [0]

for (let sum = 1; sum <= amount; sum++) {
  best[sum] = Infinity
  for (const coin of coins) {
    if (coin > sum) continue
    best[sum] = Math.min(best[sum], best[sum - coin] + 1)
  }
}

console.log(best)`,
        focus: [1, 7],
        seconds: 12,
      },
      {
        text: "How much work is that? There are as many states as the amount, and for each we try every coin. So O(amount × coins). You can almost always find it like that: states times choices.",
        code: `const coins = [3, 4]
const amount = 6
// best[sum]: the fewest coins that add up to it.
const best = [0]

for (let sum = 1; sum <= amount; sum++) {
  best[sum] = Infinity
  for (const coin of coins) {
    if (coin > sum) continue
    best[sum] = Math.min(best[sum], best[sum - coin] + 1)
  }
}

console.log(best)`,
        focus: [6, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "ways-to-pay",
    title: "Ways to pay",
    assignment:
      "Now we don't want the fewest coins, but to know in how many ways you can pay. Write `waysToPay`. It gets the coins, all different, and the amount. There's enough of every coin.\n\nWith coins 1, 2 and 5 you can pay 5 in 4 ways: `5`, `2+2+1`, `2+1+1+1` and `1+1+1+1+1`.\n\n- The order doesn't count. `2+1` and `1+2` are the same way.\n- There is 1 way to pay 0: with nothing.\n- If it isn't possible, there are 0 ways.\n- The amount can be 2,000, with all eight euro coins.\n\nWatch out: with the loops from the lesson, you count `2+1` and `1+2` as two. Think of how backtracking kept groups without an order.",
    starter: `function waysToPay(coins: number[], amount: number): number {
  throw new Error("todo")
}

console.log(waysToPay([1, 2, 5], 5))
`,
    solution: `function waysToPay(coins: number[], amount: number): number {
  // ways[sum]: the number of ways to pay it with the coins so far.
  const ways: number[] = Array(amount + 1).fill(0)
  ways[0] = 1
  // Coin by coin, so a 1 never comes after a 2.
  for (const coin of coins) {
    for (let sum = coin; sum <= amount; sum++) {
      ways[sum] += ways[sum - coin]
    }
  }
  return ways[amount]
}

console.log(waysToPay([1, 2, 5], 5))
`,
    checks: {
      tests: [
        {
          label: "Counts each group of coins once",
          code: `assert.equal(waysToPay([1, 2, 5], 5), 4)
assert.equal(waysToPay([1, 2], 3), 2)`,
        },
        {
          label: "Works whatever the order of the coins is",
          code: `assert.equal(waysToPay([5, 1, 2], 5), 4)
assert.equal(waysToPay([10, 50, 20], 100), 10)`,
        },
        {
          label: "Pays nothing in one way",
          code: `assert.equal(waysToPay([1, 2], 0), 1)`,
        },
        {
          label: "Gives 0 if it isn't possible",
          code: `assert.equal(waysToPay([2, 4], 7), 0)
assert.equal(waysToPay([5], 3), 0)`,
        },
        {
          label: "Is fast with a large amount",
          code: `assert.equal(waysToPay([1, 2, 5, 10, 20, 50, 100, 200], 200), 73682)
assert.equal(waysToPay([1, 2, 5, 10, 20, 50, 100, 200], 2000), 23812353521)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-table-with-two-sides",
    title: "A table with two sides",
    steps: [
      {
        text: "A robot goes from the top left to the bottom right of a field. It only goes right and down. In how many ways? One number isn't enough to say where it is. The state has two: a row and a column.",
        code: `const rows = 3
const cols = 4
// routes[row][col]: the number of ways to get there.
const routes: number[][] = []

console.log(routes)`,
        focus: [3, 4],
        seconds: 13,
      },
      {
        text: "It came from above or from the left, so we add those two. Outside the field there are no ways, so that's 0. And there's 1 way to be at the start.",
        code: `const rows = 3
const cols = 4
// routes[row][col]: the number of ways to get there.
const routes: number[][] = []

for (let row = 0; row < rows; row++) {
  routes[row] = []
  for (let col = 0; col < cols; col++) {
    const above = routes[row - 1]?.[col] ?? 0
    const left = routes[row][col - 1] ?? 0
    const start = row === 0 && col === 0
    routes[row][col] = start ? 1 : above + left
  }
}

console.log(routes)`,
        focus: [9, 10, 11, 12],
        seconds: 12,
      },
      {
        text: "The bottom right says 10. The order of the loops matters: row by row, from left to right, so what's above and to the left is always ready.",
        code: `const rows = 3
const cols = 4
// routes[row][col]: the number of ways to get there.
const routes: number[][] = []

for (let row = 0; row < rows; row++) {
  routes[row] = []
  for (let col = 0; col < cols; col++) {
    const above = routes[row - 1]?.[col] ?? 0
    const left = routes[row][col - 1] ?? 0
    const start = row === 0 && col === 0
    routes[row][col] = start ? 1 : above + left
  }
}

console.log(routes)`,
        focus: [6, 8],
        seconds: 11,
      },
      {
        text: "But we only ever look one row up. So keep a single row, and write the new one over it. Before you change `routes[col]`, it still has the number from above.",
        code: `const rows = 3
const cols = 4
// routes[col]: the number of ways to get there, in this row.
const routes: number[] = Array(cols).fill(0)
routes[0] = 1

for (let row = 0; row < rows; row++) {
  for (let col = 1; col < cols; col++) {
    const above = routes[col]
    const left = routes[col - 1]
    routes[col] = above + left
  }
  console.log(routes)
}`,
        focus: [4, 5, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "It prints the same three rows, but remembers only one. For a field of 10,000 by 10,000, that's 10,000 numbers instead of 100 million. Get it right with the full table first, and do this after.",
        code: `const rows = 3
const cols = 4
// routes[col]: the number of ways to get there, in this row.
const routes: number[] = Array(cols).fill(0)
routes[0] = 1

for (let row = 0; row < rows; row++) {
  for (let col = 1; col < cols; col++) {
    const above = routes[col]
    const left = routes[col - 1]
    routes[col] = above + left
  }
  console.log(routes)
}`,
        focus: [4, 13],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "down-the-slope",
    title: "Down the slope",
    assignment:
      "You ski down a slope, which is a grid of numbers. Each says how hard that square is. You can start at any square in the top row. From there you always go down one row: straight, or one column to the left or right.\n\nWrite `easiest`. It returns the lowest total to get down, with the first and last square included.\n\n```\n3 1 8\n9 7 2\n1 6 5\n```\n\nHere that's 8, over 1, 2 and 5.\n\n- You can end at any square in the bottom row.\n- The slope has at least one row and one column. The numbers are never negative.\n- Going to the easiest square every time isn't always best.\n- It should be fast with 200 rows.",
    starter: `function easiest(slope: number[][]): number {
  throw new Error("todo")
}

console.log(easiest([[3, 1, 8], [9, 7, 2], [1, 6, 5]]))
`,
    solution: `function easiest(slope: number[][]): number {
  // best[col]: the lowest total to get there, in this row.
  let best = slope[0]
  for (const row of slope.slice(1)) {
    best = row.map((square, col) => {
      const left = best[col - 1] ?? Infinity
      const right = best[col + 1] ?? Infinity
      return square + Math.min(left, best[col], right)
    })
  }
  return Math.min(...best)
}

console.log(easiest([[3, 1, 8], [9, 7, 2], [1, 6, 5]]))
`,
    checks: {
      tests: [
        {
          label: "Finds the easiest way down in the example",
          code: `assert.equal(easiest([[3, 1, 8], [9, 7, 2], [1, 6, 5]]), 8)`,
        },
        {
          label: "Looks further than the next row",
          code: `assert.equal(easiest([[1, 5, 5, 5], [2, 3, 5, 5], [90, 90, 90, 1]]), 11)
assert.equal(easiest([[1, 9, 2], [50, 50, 3]]), 5)`,
        },
        {
          label: "Stays on the slope at the edges",
          code: `assert.equal(easiest([[1, 9, 9], [1, 9, 9], [1, 9, 9]]), 3)
assert.equal(easiest([[9, 9, 1], [9, 9, 1]]), 2)`,
        },
        {
          label: "Works with one row, or one column",
          code: `assert.equal(easiest([[4, 2, 7]]), 2)
assert.equal(easiest([[4], [2], [7]]), 13)`,
        },
        {
          label: "Is fast with 200 rows",
          code: `const slope = Array.from({ length: 200 }, () => Array(50).fill(2))
assert.equal(easiest(slope), 400)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "packing-a-bag",
    title: "Packing a bag",
    steps: [
      {
        text: "Your bag can hold 5 kilos. You have three things, each with a weight and a value. The most valuable one weighs 4, and then nothing else fits. The other two are worth more together.",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]

console.log(things)`,
        focus: [1, 2],
        seconds: 12,
      },
      {
        text: "This is the knapsack problem. The state is how much room you have: `best[room]` is the highest value that fits in it. We start without any things, so everything is 0.",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]
// best[room]: the highest value that fits, so far.
let best: number[] = Array(limit + 1).fill(0)

console.log(best)`,
        focus: [3, 4],
        seconds: 12,
      },
      {
        text: "Then we add the things one by one. For each amount of room: leave it, and nothing changes. Or take it, and add its value to the best for the room that's left, without this thing.",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]
// best[room]: the highest value that fits, so far.
let best: number[] = Array(limit + 1).fill(0)

for (const [kg, value] of things) {
  const next = [...best]
  for (let room = kg; room <= limit; room++) {
    next[room] = Math.max(best[room], best[room - kg] + value)
  }
  best = next
  console.log(best)
}`,
        focus: [6, 7, 8, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "The last number is 70, for the first two things. Could we do it without the copy, in one row? Look at the first line now: 80 for 4 kilos. It took the thing of 2 kilos twice.",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]
// best[room]: the highest value that fits, so far.
const best: number[] = Array(limit + 1).fill(0)

for (const [kg, value] of things) {
  for (let room = kg; room <= limit; room++) {
    best[room] = Math.max(best[room], best[room - kg] + value)
  }
  console.log(best)
}`,
        focus: [4, 7, 8],
        seconds: 13,
      },
      {
        text: "At 4 kilos, `best[2]` already had this thing in it. So go from high to low. Then the smaller ones haven't changed yet when you need them, and we get 70 again.",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]
// best[room]: the highest value that fits, so far.
const best: number[] = Array(limit + 1).fill(0)

for (const [kg, value] of things) {
  for (let room = limit; room >= kg; room--) {
    best[room] = Math.max(best[room], best[room - kg] + value)
  }
  console.log(best)
}`,
        focus: [7],
        seconds: 12,
      },
      {
        text: "So the direction decides: low to high if you can take something more than once, like coins, and high to low if there's only one. It takes O(things × limit), while trying every group takes O(2ⁿ).",
        code: `const limit = 5
const things = [[2, 40], [3, 30], [4, 50]]
// best[room]: the highest value that fits, so far.
const best: number[] = Array(limit + 1).fill(0)

for (const [kg, value] of things) {
  for (let room = limit; room >= kg; room--) {
    best[room] = Math.max(best[room], best[room - kg] + value)
  }
  console.log(best)
}`,
        focus: [6, 7],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-equal-suitcases",
    title: "Two equal suitcases",
    assignment:
      "You divide your things over two suitcases, and want them to be as equally heavy as possible. Write `difference`. It gets the weights of everything, and returns the smallest difference you can get.\n\nFor `[10, 7, 5, 4]` that's 2: 10 and 4 together are 14, and 7 and 5 are 12.\n\n- Everything has to go in one of the two suitcases.\n- All weights are whole numbers above 0. The total is at most 10,000.\n- With one thing, the difference is its weight. With nothing, it's 0.\n- Always putting the next thing in the lightest suitcase isn't good enough. Trying every way is too slow with 100 things.\n\nYou only have to think about one suitcase. The rest is in the other one.",
    starter: `function difference(weights: number[]): number {
  throw new Error("todo")
}

console.log(difference([10, 7, 5, 4]))
`,
    solution: `function difference(weights: number[]): number {
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const half = Math.floor(total / 2)
  // possible[sum]: whether some of the things weigh that much together.
  const possible: boolean[] = Array(half + 1).fill(false)
  possible[0] = true
  for (const weight of weights) {
    for (let sum = half; sum >= weight; sum--) {
      if (possible[sum - weight]) possible[sum] = true
    }
  }
  const lightest = possible.lastIndexOf(true)
  return total - 2 * lightest
}

console.log(difference([10, 7, 5, 4]))
`,
    checks: {
      tests: [
        {
          label: "Finds the smallest difference",
          code: `assert.equal(difference([10, 7, 5, 4]), 2)
assert.equal(difference([3, 1, 1]), 1)`,
        },
        {
          label: "Does better than filling the lightest one each time",
          code: `assert.equal(difference([8, 7, 6, 5, 4]), 0)
assert.equal(difference([4, 5, 6, 7, 8]), 0)`,
        },
        {
          label: "Uses everything only once",
          code: `assert.equal(difference([2, 10]), 8)
assert.equal(difference([1, 6, 20]), 13)`,
        },
        {
          label: "Works with one thing, or nothing",
          code: `assert.equal(difference([9]), 9)
assert.equal(difference([]), 0)`,
        },
        {
          label: "Is fast with 100 things",
          code: `const weights = Array.from({ length: 100 }, (_, i) => 2 * i + 2)
assert.equal(difference(weights.slice(0, 99)), 0)
assert.equal(difference(weights.slice(0, 98)), 2)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "comparing-two-texts",
    title: "Comparing two texts",
    steps: [
      {
        text: "How much do two words have in common? We look for the longest series of letters that's in both, in the same order. You may skip letters. That's called the longest common subsequence.",
        code: `const a = "stone"
const b = "toes"

console.log(a, b)`,
        focus: [1, 2],
        seconds: 12,
      },
      {
        text: "With two texts, the state is a piece of both. `same[i][j]` is the answer for the first `i` letters of `a` and the first `j` of `b`. With 0 letters nothing is common, so row 0 is all zeros.",
        code: `const a = "stone"
const b = "toes"
// same[i][j]: for the first i letters of a, and j of b.
const same: number[][] = [Array(b.length + 1).fill(0)]

console.log(same)`,
        focus: [3, 4],
        seconds: 13,
      },
      {
        text: "Now look at the last letters of both pieces. If they're equal, they go together. That's 1 more than the answer without those two letters, which is diagonally up in the table.",
        code: `const a = "stone"
const b = "toes"
// same[i][j]: for the first i letters of a, and j of b.
const same: number[][] = [Array(b.length + 1).fill(0)]

for (let i = 1; i <= a.length; i++) {
  same[i] = [0]
  for (let j = 1; j <= b.length; j++) {
    if (a[i - 1] === b[j - 1]) {
      same[i][j] = same[i - 1][j - 1] + 1
    } else {
      same[i][j] = 0
    }
  }
}

console.log(same)`,
        focus: [9, 10],
        seconds: 13,
      },
      {
        text: "If they're different, at least one of them isn't needed. So leave out the last letter of `a`, or that of `b`, and take the better answer. Those are right above and to the left.",
        code: `const a = "stone"
const b = "toes"
// same[i][j]: for the first i letters of a, and j of b.
const same: number[][] = [Array(b.length + 1).fill(0)]

for (let i = 1; i <= a.length; i++) {
  same[i] = [0]
  for (let j = 1; j <= b.length; j++) {
    if (a[i - 1] === b[j - 1]) {
      same[i][j] = same[i - 1][j - 1] + 1
    } else {
      same[i][j] = Math.max(same[i - 1][j], same[i][j - 1])
    }
  }
}

console.log(same)`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "The bottom right is 3, for `toe`. This is how Git finds which lines you changed: what isn't common was added or removed. It takes O(a × b), one step for each place in the table.",
        code: `const a = "stone"
const b = "toes"
// same[i][j]: for the first i letters of a, and j of b.
const same: number[][] = [Array(b.length + 1).fill(0)]

for (let i = 1; i <= a.length; i++) {
  same[i] = [0]
  for (let j = 1; j <= b.length; j++) {
    if (a[i - 1] === b[j - 1]) {
      same[i][j] = same[i - 1][j - 1] + 1
    } else {
      same[i][j] = Math.max(same[i - 1][j], same[i][j - 1])
    }
  }
}

console.log(same[a.length][b.length])`,
        focus: [17],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "did-you-mean",
    title: "Did you mean",
    assignment:
      'A search box wants to know how much a typed word looks like a real one. For that, it counts the changes you need to turn one into the other. One change is adding a letter, removing one, or replacing one by another.\n\nWrite `changes`. It returns the fewest changes between two words. This is called the edit distance.\n\n- `changes("chese", "cheese")` is 1: add an `e`.\n- `changes("tabel", "table")` is 2: remove the `e`, and add it at the end. Two letters trading places isn\'t one change.\n- `changes("house", "mouse")` is 1: replace the `h`.\n\nOne of the words can be empty. It should be fast for two texts of 500 letters.\n\nStart with the table: what is in its first row and first column?',
    starter: `function changes(from: string, to: string): number {
  throw new Error("todo")
}

console.log(changes("chese", "cheese"))
console.log(changes("tabel", "table"))
`,
    solution: `function changes(from: string, to: string): number {
  // fewest[i][j]: from the first i letters to the first j letters.
  const fewest: number[][] = []
  for (let i = 0; i <= from.length; i++) {
    fewest[i] = []
    for (let j = 0; j <= to.length; j++) {
      if (i === 0 || j === 0) {
        // Add everything, or remove everything.
        fewest[i][j] = i + j
      } else if (from[i - 1] === to[j - 1]) {
        fewest[i][j] = fewest[i - 1][j - 1]
      } else {
        const remove = fewest[i - 1][j]
        const add = fewest[i][j - 1]
        const replace = fewest[i - 1][j - 1]
        fewest[i][j] = 1 + Math.min(remove, add, replace)
      }
    }
  }
  return fewest[from.length][to.length]
}

console.log(changes("chese", "cheese"))
console.log(changes("tabel", "table"))
`,
    checks: {
      tests: [
        {
          label: "Adds, removes and replaces a letter",
          code: `assert.equal(changes("chese", "cheese"), 1)
assert.equal(changes("cheese", "chese"), 1)
assert.equal(changes("house", "mouse"), 1)`,
        },
        {
          label: "Combines different changes",
          code: `assert.equal(changes("tabel", "table"), 2)
assert.equal(changes("saturday", "sunday"), 3)
assert.equal(changes("abc", "xyz"), 3)`,
        },
        {
          label: "Doesn't change equal words",
          code: `assert.equal(changes("same", "same"), 0)`,
        },
        {
          label: "Works with an empty word",
          code: `assert.equal(changes("", "word"), 4)
assert.equal(changes("word", ""), 4)
assert.equal(changes("", ""), 0)`,
        },
        {
          label: "Is fast for two long texts",
          code: `assert.equal(changes("abcde".repeat(100), "eabcd".repeat(100)), 2)
assert.equal(changes("a".repeat(500), "b".repeat(500)), 500)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "finding-the-state",
    title: "Finding the state",
    steps: [
      {
        text: "The hard part is choosing the state. Say you want the longest series of days on which your score keeps rising. You can skip days, but not change their order. Here it's 3, with 3, 4 and 5.",
        code: `const scores = [3, 1, 4, 5, 2]

console.log(scores)`,
        focus: [1],
        seconds: 12,
      },
      {
        text: "First idea: `best[i]` is the longest series in the first `i` days. But can today's score go behind it? You don't know, because the table doesn't say where that series ends. The state misses something.",
        code: `const scores = [3, 1, 4, 5, 2]
// best[i]: the longest series in the first i days.
const best: number[] = []

console.log(best)`,
        focus: [2],
        seconds: 13,
      },
      {
        text: "So we put that in the state: `best[i]` is the longest series that ends with day `i`. A series can always be just that day, so it's at least 1.",
        code: `const scores = [3, 1, 4, 5, 2]
// best[i]: the longest series that ends with day i.
const best: number[] = []

for (let i = 0; i < scores.length; i++) {
  best[i] = 1
}

console.log(best)`,
        focus: [2, 6],
        seconds: 11,
      },
      {
        text: "Now the transition is easy to write. Which day came right before this one? Try every earlier day with a lower score, and make its series one longer.",
        code: `const scores = [3, 1, 4, 5, 2]
// best[i]: the longest series that ends with day i.
const best: number[] = []

for (let i = 0; i < scores.length; i++) {
  best[i] = 1
  for (let j = 0; j < i; j++) {
    if (scores[j] >= scores[i]) continue
    best[i] = Math.max(best[i], best[j] + 1)
  }
}

console.log(best)`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "The answer isn't always in the last place. The longest series can end on any day, so we take the highest of all. This looks at every pair of days, so it's O(n²).",
        code: `const scores = [3, 1, 4, 5, 2]
// best[i]: the longest series that ends with day i.
const best: number[] = []

for (let i = 0; i < scores.length; i++) {
  best[i] = 1
  for (let j = 0; j < i; j++) {
    if (scores[j] >= scores[i]) continue
    best[i] = Math.max(best[i], best[j] + 1)
  }
}

console.log(best, Math.max(...best))`,
        focus: [13],
        seconds: 12,
      },
      {
        text: "So for each problem, ask: what does a place in the table mean? What was the last choice? Which answers do I know already? In which order do I fill it? And where is the final answer?",
        code: `const scores = [3, 1, 4, 5, 2]
// best[i]: the longest series that ends with day i.
const best: number[] = []

for (let i = 0; i < scores.length; i++) {
  best[i] = 1
  for (let j = 0; j < i; j++) {
    if (scores[j] >= scores[i]) continue
    best[i] = Math.max(best[i], best[j] + 1)
  }
}

console.log(best, Math.max(...best))`,
        focus: [2, 5, 6, 9, 13],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "box-in-a-box",
    title: "Box in a box",
    assignment:
      "You want to store empty boxes by putting them inside each other. A box fits in another one if it's smaller in **both** width and height. Equal doesn't fit, and you can't turn a box.\n\nWrite `nested`. It gets the width and height of every box, and returns the most boxes you can get inside each other, with the largest one included.\n\nFor `[[5, 4], [2, 3], [6, 7], [6, 4]]` that's 3: `[2, 3]` goes in `[5, 4]`, and that goes in `[6, 7]`.\n\n- The boxes can be in any order, and two can have the same size.\n- Each box has at most one other box directly in it.\n- Without boxes, the answer is 0.\n- It should be fast with 1,000 boxes.\n\nIn the lesson, the days had an order already. Boxes don't.",
    starter: `function nested(boxes: [number, number][]): number {
  throw new Error("todo")
}

console.log(nested([[5, 4], [2, 3], [6, 7], [6, 4]]))
`,
    solution: `function nested(boxes: [number, number][]): number {
  // A box can only go in one that comes later.
  const sorted = boxes.toSorted((a, b) => a[0] - b[0])
  // best[i]: the most boxes, if box i is the largest.
  const best: number[] = []
  for (let i = 0; i < sorted.length; i++) {
    best[i] = 1
    for (let j = 0; j < i; j++) {
      const fits = sorted[j][0] < sorted[i][0] && sorted[j][1] < sorted[i][1]
      if (fits) best[i] = Math.max(best[i], best[j] + 1)
    }
  }
  return Math.max(0, ...best)
}

console.log(nested([[5, 4], [2, 3], [6, 7], [6, 4]]))
`,
    checks: {
      tests: [
        {
          label: "Puts three boxes in each other",
          code: `assert.equal(nested([[5, 4], [2, 3], [6, 7], [6, 4]]), 3)`,
        },
        {
          label: "Doesn't fit a box with the same width or height",
          code: `assert.equal(nested([[4, 4], [4, 4], [4, 4]]), 1)
assert.equal(nested([[3, 1], [3, 2], [3, 3]]), 1)
assert.equal(nested([[1, 3], [2, 3], [3, 3]]), 1)`,
        },
        {
          label: "Leaves out a box that blocks others",
          code: `assert.equal(nested([[1, 1], [2, 9], [3, 2], [4, 3], [5, 4]]), 4)
assert.equal(nested([[7, 1], [1, 7], [2, 8], [3, 9], [8, 2]]), 3)`,
        },
        {
          label: "Works with one box, or none",
          code: `assert.equal(nested([[2, 5]]), 1)
assert.equal(nested([]), 0)`,
        },
        {
          label: "Is fast with 1,000 boxes",
          code: `const boxes = Array.from({ length: 1000 }, (_, i): [number, number] => [1000 - i, 1000 - i])
assert.equal(nested(boxes), 1000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "what-changed",
    title: "What changed",
    assignment:
      'The last one: you make your own `git diff`. Write `diff`. It gets the lines of the old and the new version of a file, and returns what happened to every line, from top to bottom. Each line gets one character in front of it:\n\n- a space if the line stayed\n- `-` if it was removed\n- `+` if it was added\n\nFrom `["milk", "eggs", "bread"]` to `["milk", "bread", "tea"]` is:\n\n```\n[" milk", "-eggs", " bread", "+tea"]\n```\n\n- Keep as many lines as possible, so there are as few `-` and `+` as possible.\n- Whoever leaves out all the `+` lines should get the old version, and without the `-` lines the new one.\n- Often there is more than one good answer, for example with `-` before `+` or the other way around. Any of them is fine.\n- Both versions can be empty, and the same line can be in there more than once.\n- It should be fast with 400 lines.\n\nFirst find out how many lines can stay. The table you make for that also knows which ones, if you walk back through it.',
    starter: `function diff(before: string[], after: string[]): string[] {
  throw new Error("todo")
}

console.log(diff(["milk", "eggs", "bread"], ["milk", "bread", "tea"]))
`,
    solution: `function diff(before: string[], after: string[]): string[] {
  // common[i][j]: for the first i lines of before, and j of after.
  const common: number[][] = [Array(after.length + 1).fill(0)]
  for (let i = 1; i <= before.length; i++) {
    common[i] = [0]
    for (let j = 1; j <= after.length; j++) {
      common[i][j] =
        before[i - 1] === after[j - 1]
          ? common[i - 1][j - 1] + 1
          : Math.max(common[i - 1][j], common[i][j - 1])
    }
  }

  // Walk back from the end, so the last line comes first.
  const lines: string[] = []
  let i = before.length
  let j = after.length
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && before[i - 1] === after[j - 1]) {
      lines.push(" " + before[i - 1])
      i--
      j--
    } else if (j > 0 && (i === 0 || common[i][j - 1] >= common[i - 1][j])) {
      lines.push("+" + after[j - 1])
      j--
    } else {
      lines.push("-" + before[i - 1])
      i--
    }
  }
  return lines.reverse()
}

console.log(diff(["milk", "eggs", "bread"], ["milk", "bread", "tea"]))
`,
    checks: {
      tests: [
        {
          label: "Shows what was removed and added",
          code: `assert.deepEqual(diff(["milk", "eggs", "bread"], ["milk", "bread", "tea"]), [" milk", "-eggs", " bread", "+tea"])
assert.deepEqual(diff(["a", "b"], ["a", "b"]), [" a", " b"])`,
        },
        {
          label: "Works with an empty version",
          code: `assert.deepEqual(diff([], ["a", "b"]), ["+a", "+b"])
assert.deepEqual(diff(["a", "b"], []), ["-a", "-b"])
assert.deepEqual(diff([], []), [])`,
        },
        {
          label: "Leads back to both versions",
          code: `const before = [..."abcabba"]
const after = [..."cbabac"]
const lines = diff(before, after)
const without = (mark: string) => lines.filter((line) => line[0] !== mark).map((line) => line.slice(1))
assert.deepEqual(without("+"), before)
assert.deepEqual(without("-"), after)`,
        },
        {
          label: "Keeps as many lines as possible",
          code: `const kept = (before: string, after: string) =>
  diff([...before], [...after]).filter((line) => line[0] === " ").length
assert.equal(kept("abcabba", "cbabac"), 4)
assert.equal(kept("xabcd", "abcdx"), 4)
assert.equal(kept("abcdx", "xabcd"), 4)`,
        },
        {
          label: "Is fast with 400 lines",
          code: `const before = Array.from({ length: 400 }, (_, i) => "line " + (i % 7))
const after = Array.from({ length: 400 }, (_, i) => "line " + (i % 5))
const lines = diff(before, after)
const kept = lines.filter((line) => line[0] === " ").length
assert.equal(lines.length, 800 - kept)
assert.equal(kept, 286)`,
        },
      ],
    },
  },
]
