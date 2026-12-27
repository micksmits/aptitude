import type { Item } from "@/lib/roadmaps/types"

export const greedyAndIntervals: Item[] = [
  {
    kind: "lesson",
    slug: "the-best-choice-now",
    title: "The best choice now",
    steps: [
      {
        text: "You give back 80 cents, and want to use as few coins as possible. So you take the largest coin that fits, again and again. That gives 50, 20 and 10.",
        code: `const coins = [50, 20, 10]
let left = 80
const used: number[] = []

for (const coin of coins) {
  while (left >= coin) {
    used.push(coin)
    left -= coin
  }
}

console.log(used)`,
        focus: [5, 6, 7, 8, 9, 10],
        seconds: 11,
      },
      {
        text: "This is a greedy algorithm. It takes what looks best right now, and never comes back to that choice. Backtracking undoes choices, greedy doesn't. That's why it's so fast.",
        code: `const coins = [50, 20, 10]
let left = 80
const used: number[] = []

for (const coin of coins) {
  while (left >= coin) {
    used.push(coin)
    left -= coin
  }
}

console.log(used)`,
        focus: [6, 7, 8],
        seconds: 12,
      },
      {
        text: "But it isn't always right. In a country with coins of 40, 30 and 10, you pay 60 cents with 40, 10 and 10. Two coins of 30 would be better.",
        code: `const coins = [40, 30, 10]
let left = 60
const used: number[] = []

for (const coin of coins) {
  while (left >= coin) {
    used.push(coin)
    left -= coin
  }
}

console.log(used)`,
        focus: [1, 2],
        seconds: 11,
      },
      {
        text: "That's a counterexample: one input where the algorithm fails. You only need one to know that it's wrong. So before you trust a greedy idea, try to break it with small inputs.",
        code: `const coins = [40, 30, 10]
let left = 60
const used: number[] = []

for (const coin of coins) {
  while (left >= coin) {
    used.push(coin)
    left -= coin
  }
}

console.log(used)`,
        focus: [1, 2],
        seconds: 12,
      },
      {
        text: "To trust it, you need a reason. With 50, 20 and 10, small coins can always be traded for larger ones: two of 10 become a 20, and three of 20 become 50 and 10. You never regret a large coin.",
        code: `const coins = [50, 20, 10]
let left = 80
const used: number[] = []

for (const coin of coins) {
  while (left >= coin) {
    used.push(coin)
    left -= coin
  }
}

console.log(used)`,
        focus: [1],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "as-many-as-you-can",
    title: "As many as you can",
    assignment:
      "You're at a flea market with a small budget, and want to go home with as many things as possible. `mostItems` gets all the prices and your budget, and returns how many things you can buy.\n\nWith prices `[50, 20, 30, 10]` and a budget of 60, that's 3: the ones of 10, 20 and 30. But the function says 1.\n\nFind out which choice it makes each time, and fix that. You only have to add one line.",
    starter: `function mostItems(prices: number[], budget: number): number {
  let count = 0
  for (const price of prices) {
    if (price > budget) break
    budget -= price
    count++
  }
  return count
}

console.log(mostItems([50, 20, 30, 10], 60))
`,
    solution: `function mostItems(prices: number[], budget: number): number {
  let count = 0
  prices = prices.toSorted((a, b) => a - b)
  for (const price of prices) {
    if (price > budget) break
    budget -= price
    count++
  }
  return count
}

console.log(mostItems([50, 20, 30, 10], 60))
`,
    checks: {
      tests: [
        {
          label: "Buys the three cheapest things",
          code: `assert.equal(mostItems([50, 20, 30, 10], 60), 3)`,
        },
        {
          label: "Works with prices of different lengths",
          code: `assert.equal(mostItems([100, 20, 3], 23), 2)
assert.equal(mostItems([9, 10, 80], 19), 2)`,
        },
        {
          label: "Can buy everything, or nothing",
          code: `assert.equal(mostItems([5, 5, 5], 15), 3)
assert.equal(mostItems([5, 8], 4), 0)
assert.equal(mostItems([], 10), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "trick-the-cashier",
    title: "Trick the cashier",
    assignment:
      "A cashier always gives change by taking the largest coin that fits. Prove that this is a bad idea.\n\nThe country has coins of 1 and 10, and you choose the third one. Change `third` and `amount`, so that the cashier uses **at least 3 coins more** than needed.\n\n- `third` is a whole number from 11 to 99.\n- `amount` is a whole number from 1 to 1000.\n\nThe program shows how many coins the cashier uses, and what the fewest is. `fewest` is always right. How it works is something for the next topic. Leave both functions as they are.",
    starter: `const third = 20
const amount = 40

function cashier(coins: number[], amount: number): number {
  let count = 0
  for (const coin of coins.toSorted((a, b) => b - a)) {
    count += Math.floor(amount / coin)
    amount %= coin
  }
  return count
}

function fewest(coins: number[], amount: number): number {
  const best = [0]
  for (let sum = 1; sum <= amount; sum++) {
    const fitting = coins.filter((coin) => coin <= sum)
    best[sum] = 1 + Math.min(...fitting.map((coin) => best[sum - coin]))
  }
  return best[amount]
}

console.log("Cashier:", cashier([1, 10, third], amount))
console.log("Fewest: ", fewest([1, 10, third], amount))
`,
    solution: `const third = 25
const amount = 30

function cashier(coins: number[], amount: number): number {
  let count = 0
  for (const coin of coins.toSorted((a, b) => b - a)) {
    count += Math.floor(amount / coin)
    amount %= coin
  }
  return count
}

function fewest(coins: number[], amount: number): number {
  const best = [0]
  for (let sum = 1; sum <= amount; sum++) {
    const fitting = coins.filter((coin) => coin <= sum)
    best[sum] = 1 + Math.min(...fitting.map((coin) => best[sum - coin]))
  }
  return best[amount]
}

console.log("Cashier:", cashier([1, 10, third], amount))
console.log("Fewest: ", fewest([1, 10, third], amount))
`,
    checks: {
      tests: [
        {
          label: "Uses a coin and an amount that are allowed",
          code: `assert(Number.isInteger(third) && third >= 11 && third <= 99, "third should be a whole number from 11 to 99")
assert(Number.isInteger(amount) && amount >= 1 && amount <= 1000, "amount should be a whole number from 1 to 1000")`,
        },
        {
          label: "Makes the cashier use at least 3 coins too many",
          code: `const greedy = Math.floor(amount / third) + Math.floor((amount % third) / 10) + ((amount % third) % 10)
let best = amount
for (let a = 0; a * third <= amount; a++) {
  const left = amount - a * third
  best = Math.min(best, a + Math.floor(left / 10) + (left % 10))
}
assert(greedy >= best + 3, "The cashier uses " + greedy + " coins, and the fewest is " + best)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "sorting-first",
    title: "Sorting first",
    steps: [
      {
        text: "Three helpers each carry one box, but only if they're strong enough. Everyone takes the first box they can lift. The helper of 12 takes the 7, so nothing is left for the one of 8. Only 2 boxes get moved.",
        code: `const helpers = [12, 5, 8]
const boxes = [7, 4, 11, 9]
let moved = 0

for (const strength of helpers) {
  const i = boxes.findIndex((box) => box <= strength)
  if (i === -1) continue
  boxes.splice(i, 1)
  moved++
}

console.log(moved)`,
        focus: [5, 6, 7, 8, 9],
        seconds: 13,
      },
      {
        text: "A greedy choice often only works in the right order. We sort both lists from low to high. Now 5 takes the 4, 8 takes the 7, and 12 takes the 9. All three carry something.",
        code: `const helpers = [12, 5, 8].sort((a, b) => a - b)
const boxes = [7, 4, 11, 9].sort((a, b) => a - b)
let moved = 0

for (const strength of helpers) {
  const i = boxes.findIndex((box) => box <= strength)
  if (i === -1) continue
  boxes.splice(i, 1)
  moved++
}

console.log(moved)`,
        focus: [1, 2],
        seconds: 12,
      },
      {
        text: "Why does that work? Say the best plan gives the lightest box to someone else. Swap it with the weakest helper: the other one is stronger, so can lift what the weakest had. The plan stays just as good.",
        code: `const helpers = [12, 5, 8].sort((a, b) => a - b)
const boxes = [7, 4, 11, 9].sort((a, b) => a - b)
let moved = 0

for (const strength of helpers) {
  const i = boxes.findIndex((box) => box <= strength)
  if (i === -1) continue
  boxes.splice(i, 1)
  moved++
}

console.log(moved)`,
        focus: [5, 6],
        seconds: 14,
      },
      {
        text: "This is called an exchange argument. If you can swap any best plan into your greedy one without making it worse, then greedy is right. Look for such a swap before you trust an idea.",
        code: `const helpers = [12, 5, 8].sort((a, b) => a - b)
const boxes = [7, 4, 11, 9].sort((a, b) => a - b)
let moved = 0

for (const strength of helpers) {
  const i = boxes.findIndex((box) => box <= strength)
  if (i === -1) continue
  boxes.splice(i, 1)
  moved++
}

console.log(moved)`,
        focus: [5, 6],
        seconds: 12,
      },
      {
        text: "Sorted boxes also save work. If someone can't lift the lightest box that's left, they can't lift any. So we only look at that one, and `moved` is its place. Sorting is now the slowest part: O(n log n).",
        code: `const helpers = [12, 5, 8].sort((a, b) => a - b)
const boxes = [7, 4, 11, 9].sort((a, b) => a - b)
let moved = 0

for (const strength of helpers) {
  if (boxes[moved] <= strength) moved++
}

console.log(moved)`,
        focus: [6],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "across-the-river",
    title: "Across the river",
    assignment:
      "A group wants to cross a river in small boats. A boat takes one or two people, and together they can't be heavier than the limit.\n\nWrite `boats`. It gets everyone's weight and the limit of a boat, and returns how few boats you need.\n\nWith weights `[60, 80, 50, 40]` and a limit of 120 you need 2: 80 with 40, and 60 with 50.\n\n- Nobody is heavier than the limit.\n- Without people you need 0 boats.\n\nThink about the heaviest person first. Who should go with them, if anyone can?",
    starter: `function boats(weights: number[], limit: number): number {
  throw new Error("todo")
}

console.log(boats([60, 80, 50, 40], 120))
`,
    solution: `function boats(weights: number[], limit: number): number {
  const sorted = weights.toSorted((a, b) => a - b)
  let lightest = 0
  let heaviest = sorted.length - 1
  let count = 0
  while (lightest <= heaviest) {
    // If the lightest doesn't fit with the heaviest, nobody does.
    if (sorted[lightest] + sorted[heaviest] <= limit) lightest++
    heaviest--
    count++
  }
  return count
}

console.log(boats([60, 80, 50, 40], 120))
`,
    checks: {
      tests: [
        {
          label: "Puts heavy and light people together",
          code: `assert.equal(boats([60, 80, 50, 40], 120), 2)
assert.equal(boats([10, 20, 30, 40, 50, 60], 70), 3)`,
        },
        {
          label: "Never puts three people in a boat",
          code: `assert.equal(boats([10, 10, 10, 10, 10], 100), 3)`,
        },
        {
          label: "Lets people go alone if they have to",
          code: `assert.equal(boats([90, 80, 70], 100), 3)
assert.equal(boats([100, 30, 70, 90], 100), 3)`,
        },
        {
          label: "Works with one person, and with nobody",
          code: `assert.equal(boats([75], 75), 1)
assert.equal(boats([], 100), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "two-offices",
    title: "Two offices",
    assignment:
      "A company has an office in Amsterdam and one in Berlin. Everyone who applies for a job visits one of them, and exactly half of the people go to each.\n\nWrite `cheapestTrips`. For each person it gets what a trip to Amsterdam costs, and one to Berlin. It returns the lowest total.\n\nFor `[[30, 50], [40, 45], [90, 10], [20, 60]]` that's 105. The first and the last go to Amsterdam for 30 and 20, the others to Berlin for 45 and 10.\n\nThe number of people is always even. Sorting helps, but not by the price of a trip. What does it cost you extra to send someone to the wrong office?",
    starter: `function cheapestTrips(costs: [number, number][]): number {
  throw new Error("todo")
}

console.log(cheapestTrips([[30, 50], [40, 45], [90, 10], [20, 60]]))
`,
    solution: `function cheapestTrips(costs: [number, number][]): number {
  // Whoever saves the most by going to Amsterdam comes first.
  const sorted = costs.toSorted((a, b) => a[0] - a[1] - (b[0] - b[1]))
  const half = sorted.length / 2
  let total = 0
  sorted.forEach(([amsterdam, berlin], index) => {
    total += index < half ? amsterdam : berlin
  })
  return total
}

console.log(cheapestTrips([[30, 50], [40, 45], [90, 10], [20, 60]]))
`,
    checks: {
      tests: [
        {
          label: "Finds the cheapest plan from the example",
          code: `assert.equal(cheapestTrips([[30, 50], [40, 45], [90, 10], [20, 60]]), 105)`,
        },
        {
          label: "Sends half to each office, even if one is always cheaper",
          code: `assert.equal(cheapestTrips([[10, 100], [20, 50]]), 60)
assert.equal(cheapestTrips([[5, 6], [5, 7], [5, 8], [5, 9]]), 23)`,
        },
        {
          label: "Looks at the difference, not at the lowest price",
          code: `assert.equal(cheapestTrips([[10, 11], [20, 100]]), 31)
assert.equal(cheapestTrips([[200, 300], [10, 15], [180, 190], [70, 75]]), 470)`,
        },
        {
          label: "Costs nothing without people",
          code: `assert.equal(cheapestTrips([]), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "merging-intervals",
    title: "Merging intervals",
    steps: [
      {
        text: "An interval is a piece of time, or of anything else, with a start and an end. These are the hours you're busy. Some of them overlap, and we want to know when you're busy in total.",
        code: `const busy = [[13, 17], [9, 11], [14, 16], [10, 12]]

console.log(busy)`,
        focus: [1],
        seconds: 11,
      },
      {
        text: "In this order, any two could overlap, so you'd have to compare all pairs. Sorted by start, you only have to look at the one before.",
        code: `const busy = [[13, 17], [9, 11], [14, 16], [10, 12]]
busy.sort((a, b) => a[0] - b[0])

console.log(busy)`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "If an interval starts before the last one is over, they belong together. Then we make the last one longer. Otherwise, it's a new one. This gives 9 to 12, and 13 to 16.",
        code: `const busy = [[13, 17], [9, 11], [14, 16], [10, 12]]
busy.sort((a, b) => a[0] - b[0])

const merged: number[][] = []
for (const [start, end] of busy) {
  const last = merged.at(-1)
  if (last && start <= last[1]) {
    last[1] = end
  } else {
    merged.push([start, end])
  }
}

console.log(merged)`,
        focus: [5, 6, 7, 8, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "Did you see the mistake? You were busy until 17. The meeting from 14 to 16 falls inside that one, so it made the end earlier. We need the later of the two ends.",
        code: `const busy = [[13, 17], [9, 11], [14, 16], [10, 12]]
busy.sort((a, b) => a[0] - b[0])

const merged: number[][] = []
for (const [start, end] of busy) {
  const last = merged.at(-1)
  if (last && start <= last[1]) {
    last[1] = Math.max(last[1], end)
  } else {
    merged.push([start, end])
  }
}

console.log(merged)`,
        focus: [8],
        seconds: 12,
      },
      {
        text: "Always decide what touching means. With `<=`, 9 to 11 and 11 to 12 become one interval. With `<` they stay apart. This takes O(n log n) for sorting, and then one pass.",
        code: `const busy = [[13, 17], [9, 11], [14, 16], [11, 12]]
busy.sort((a, b) => a[0] - b[0])

const merged: number[][] = []
for (const [start, end] of busy) {
  const last = merged.at(-1)
  if (last && start <= last[1]) {
    last[1] = Math.max(last[1], end)
  } else {
    merged.push([start, end])
  }
}

console.log(merged)`,
        focus: [1, 7],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "time-for-coffee",
    title: "Time for coffee",
    assignment:
      "Your team wants to drink coffee together. You have all the meetings of everyone in one list, and want to know when nobody is busy.\n\nWrite `freeTimes`. It gets the meetings, and when the office opens and closes. It returns the free intervals, from early to late.\n\nWith meetings `[[13, 15], [9, 11], [10, 12]]` in an office that's open from 8 to 17, everyone is free at `[[8, 9], [12, 13], [15, 17]]`.\n\n- Meetings can be in any order, overlap, touch, or fall inside each other.\n- Some start before the office opens, or end after it closes. Only return time in which it's open.\n- Never return an interval without any time in it, like `[12, 12]`.\n- If there's no free time at all, return an empty list.",
    starter: `function freeTimes(
  meetings: [number, number][],
  open: number,
  close: number
): [number, number][] {
  throw new Error("todo")
}

console.log(freeTimes([[13, 15], [9, 11], [10, 12]], 8, 17))
`,
    solution: `function freeTimes(
  meetings: [number, number][],
  open: number,
  close: number
): [number, number][] {
  const free: [number, number][] = []
  let busyUntil = open
  for (const [start, end] of meetings.toSorted((a, b) => a[0] - b[0])) {
    if (start >= close) break
    if (start > busyUntil) free.push([busyUntil, start])
    busyUntil = Math.max(busyUntil, end)
  }
  if (busyUntil < close) free.push([busyUntil, close])
  return free
}

console.log(freeTimes([[13, 15], [9, 11], [10, 12]], 8, 17))
`,
    checks: {
      tests: [
        {
          label: "Finds the time before, between and after meetings",
          code: `assert.deepEqual(freeTimes([[13, 15], [9, 11], [10, 12]], 8, 17), [[8, 9], [12, 13], [15, 17]])`,
        },
        {
          label: "Works with a meeting inside another one",
          code: `assert.deepEqual(freeTimes([[9, 14], [10, 11], [15, 16]], 9, 17), [[14, 15], [16, 17]])`,
        },
        {
          label: "Leaves no empty intervals",
          code: `assert.deepEqual(freeTimes([[9, 12], [12, 17]], 9, 17), [])
assert.deepEqual(freeTimes([[9, 10], [10, 11]], 9, 12), [[11, 12]])`,
        },
        {
          label: "Stays between opening and closing",
          code: `assert.deepEqual(freeTimes([[6, 9], [16, 20]], 8, 17), [[9, 16]])
assert.deepEqual(freeTimes([[5, 6], [19, 20]], 8, 17), [[8, 17]])
assert.deepEqual(freeTimes([[7, 19]], 8, 17), [])`,
        },
        {
          label: "Is free all day without meetings",
          code: `assert.deepEqual(freeTimes([], 8, 17), [[8, 17]])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "one-room-many-meetings",
    title: "One room, many meetings",
    steps: [
      {
        text: "There's one room, and four groups want it. How many meetings can you plan? The first idea is to take them by start time. But the long one from 8 to 16 comes first, and blocks everything.",
        code: `const meetings = [[8, 16], [9, 12], [11, 13], [12, 16]]
meetings.sort((a, b) => a[0] - b[0])

const plan: number[][] = []
for (const [start, end] of meetings) {
  const fits = plan.every(([s, e]) => end <= s || start >= e)
  if (fits) plan.push([start, end])
}

console.log(plan)`,
        focus: [2, 5, 6, 7],
        seconds: 13,
      },
      {
        text: "Then the shortest first? That's 11 to 13. But it overlaps with both others, so again we plan only one meeting.",
        code: `const meetings = [[8, 16], [9, 12], [11, 13], [12, 16]]
meetings.sort((a, b) => a[1] - a[0] - (b[1] - b[0]))

const plan: number[][] = []
for (const [start, end] of meetings) {
  const fits = plan.every(([s, e]) => end <= s || start >= e)
  if (fits) plan.push([start, end])
}

console.log(plan)`,
        focus: [2],
        seconds: 9,
      },
      {
        text: "What does work is taking the one that ends first. That gives 9 to 12, and then 12 to 16.",
        code: `const meetings = [[8, 16], [9, 12], [11, 13], [12, 16]]
meetings.sort((a, b) => a[1] - b[1])

const plan: number[][] = []
for (const [start, end] of meetings) {
  const fits = plan.every(([s, e]) => end <= s || start >= e)
  if (fits) plan.push([start, end])
}

console.log(plan)`,
        focus: [2],
        seconds: 8,
      },
      {
        text: "The exchange argument: take any best plan, and swap its first meeting for the one that ends first. It's over earlier or at the same time, so everything after it still fits.",
        code: `const meetings = [[8, 16], [9, 12], [11, 13], [12, 16]]
meetings.sort((a, b) => a[1] - b[1])

const plan: number[][] = []
for (const [start, end] of meetings) {
  const fits = plan.every(([s, e]) => end <= s || start >= e)
  if (fits) plan.push([start, end])
}

console.log(plan)`,
        focus: [2],
        seconds: 12,
      },
      {
        text: "In this order, you also don't have to compare with every planned meeting. It's enough to know when the room is free again. After sorting, that's one pass.",
        code: `const meetings = [[8, 16], [9, 12], [11, 13], [12, 16]]
meetings.sort((a, b) => a[1] - b[1])

const plan: number[][] = []
let freeFrom = 0
for (const [start, end] of meetings) {
  if (start < freeFrom) continue
  plan.push([start, end])
  freeFrom = end
}

console.log(plan)`,
        focus: [5, 7, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "everyone-in-a-photo",
    title: "Everyone in a photo",
    assignment:
      "Guests come and go at a party. The photographer wants everyone to be in at least one photo, with as few photos as possible. A photo has everyone in it who is there at that moment.\n\nWrite `fewestPhotos`. It gets when every guest arrives and leaves, and returns how many photos are needed.\n\nFor `[[1, 4], [3, 6], [5, 8]]` that's 2. One at 4 has the first two guests, and one at 8 has the last.\n\n- Someone who arrives or leaves at the moment of the photo is still in it. So `[[1, 2], [2, 3]]` needs only 1.\n- Without guests, no photos are needed.\n\nThe first photo has to be taken at some point. What is the latest moment you can wait for?",
    starter: `function fewestPhotos(guests: [number, number][]): number {
  throw new Error("todo")
}

console.log(fewestPhotos([[1, 4], [3, 6], [5, 8]]))
`,
    solution: `function fewestPhotos(guests: [number, number][]): number {
  let photos = 0
  let lastPhoto = -Infinity
  for (const [arrives, leaves] of guests.toSorted((a, b) => a[1] - b[1])) {
    if (arrives <= lastPhoto) continue
    // Wait until just before this guest leaves.
    lastPhoto = leaves
    photos++
  }
  return photos
}

console.log(fewestPhotos([[1, 4], [3, 6], [5, 8]]))
`,
    checks: {
      tests: [
        {
          label: "Needs two photos in the example",
          code: `assert.equal(fewestPhotos([[1, 4], [3, 6], [5, 8]]), 2)`,
        },
        {
          label: "Counts guests who just arrive or leave",
          code: `assert.equal(fewestPhotos([[1, 2], [2, 3]]), 1)
assert.equal(fewestPhotos([[4, 4], [1, 4], [4, 9]]), 1)`,
        },
        {
          label: "Doesn't wait for a guest who stays long",
          code: `assert.equal(fewestPhotos([[1, 10], [2, 3], [4, 5]]), 2)
assert.equal(fewestPhotos([[1, 20], [2, 3], [5, 6], [8, 9], [7, 12]]), 3)`,
        },
        {
          label: "Needs a photo for each guest if nobody meets",
          code: `assert.equal(fewestPhotos([[7, 8], [1, 2], [4, 5]]), 3)`,
        },
        {
          label: "Works from the start of the day, and without guests",
          code: `assert.equal(fewestPhotos([[0, 0], [0, 5]]), 1)
assert.equal(fewestPhotos([]), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "how-many-rooms",
    title: "How many rooms",
    steps: [
      {
        text: "Now every meeting has to happen, and we want to use as few rooms as possible. So the question is: how many meetings are there at the busiest moment?",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]

console.log(meetings.length)`,
        focus: [1],
        seconds: 10,
      },
      {
        text: "We walk through the day. Only two things can happen: a meeting starts, or a meeting ends. So we put all the starts in one sorted list, and all the ends in another.",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]
const starts = meetings.map(([start]) => start)
const ends = meetings.map(([, end]) => end)
starts.sort((a, b) => a - b)
ends.sort((a, b) => a - b)

console.log(starts, ends)`,
        focus: [2, 3, 4, 5],
        seconds: 12,
      },
      {
        text: "For every start we look at the first end that we haven't used yet. If that meeting is over, its room is free, and we use it again. Otherwise we need one more room.",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]
const starts = meetings.map(([start]) => start)
const ends = meetings.map(([, end]) => end)
starts.sort((a, b) => a - b)
ends.sort((a, b) => a - b)

let rooms = 0
let over = 0
for (const start of starts) {
  if (ends[over] <= start) over++
  else rooms++
}

console.log(rooms)`,
        focus: [7, 8, 9, 10, 11, 12],
        seconds: 13,
      },
      {
        text: "With a line for each start, you see it happen. At 9 and 10 we need a new room. At 11 the meeting of 10 is over, and at 13 the one of 9 is. So 2 rooms are enough.",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]
const starts = meetings.map(([start]) => start)
const ends = meetings.map(([, end]) => end)
starts.sort((a, b) => a - b)
ends.sort((a, b) => a - b)

let rooms = 0
let over = 0
for (const start of starts) {
  if (ends[over] <= start) over++
  else rooms++
  console.log("from", start, "rooms:", rooms)
}`,
        focus: [12],
        seconds: 13,
      },
      {
        text: "It can't be done with fewer. We only add a room if none of the meetings in the other rooms is over yet. At that moment, all those meetings are really going on at the same time.",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]
const starts = meetings.map(([start]) => start)
const ends = meetings.map(([, end]) => end)
starts.sort((a, b) => a - b)
ends.sort((a, b) => a - b)

let rooms = 0
let over = 0
for (const start of starts) {
  if (ends[over] <= start) over++
  else rooms++
  console.log("from", start, "rooms:", rooms)
}`,
        focus: [10, 11],
        seconds: 12,
      },
      {
        text: "We mixed up which start belongs to which end, but that doesn't matter for counting. If you do need to know who goes where, you keep the end time of each room, for example in a heap.",
        code: `const meetings = [[9, 12], [10, 11], [11, 14], [13, 15]]
const starts = meetings.map(([start]) => start)
const ends = meetings.map(([, end]) => end)
starts.sort((a, b) => a - b)
ends.sort((a, b) => a - b)

let rooms = 0
let over = 0
for (const start of starts) {
  if (ends[over] <= start) over++
  else rooms++
  console.log("from", start, "rooms:", rooms)
}`,
        focus: [2, 3],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "which-room",
    title: "Which room",
    assignment:
      "A hotel gives its guests a room when they arrive: always the free room with the lowest number. Rooms are numbered from 1, and there are enough of them.\n\nWrite `roomNumbers`. It gets the day on which every guest arrives and leaves, and returns the room of each guest, **in the order of the list you got**.\n\nFor `[[4, 6], [1, 5], [2, 4]]` that's `[2, 1, 2]`. The second guest arrives first and gets room 1, and the third gets room 2. That one is free again on day 4, just in time for the first guest.\n\n- Everyone stays at least one night.\n- If someone leaves on the day another arrives, the room is free in time.\n- If two guests arrive on the same day, the one who is first in the list gets a room first.\n\nIn JavaScript, sorting keeps equal items in the same order.",
    starter: `function roomNumbers(guests: [number, number][]): number[] {
  throw new Error("todo")
}

console.log(roomNumbers([[4, 6], [1, 5], [2, 4]]))
`,
    solution: `function roomNumbers(guests: [number, number][]): number[] {
  const numbers: number[] = Array(guests.length)
  // For each room, the day on which it's free again.
  const freeFrom: number[] = []

  const order = guests.map(([arrives, leaves], index) => ({
    arrives,
    leaves,
    index,
  }))
  order.sort((a, b) => a.arrives - b.arrives)

  for (const { arrives, leaves, index } of order) {
    let room = freeFrom.findIndex((day) => day <= arrives)
    if (room === -1) room = freeFrom.length
    freeFrom[room] = leaves
    numbers[index] = room + 1
  }
  return numbers
}

console.log(roomNumbers([[4, 6], [1, 5], [2, 4]]))
`,
    checks: {
      tests: [
        {
          label: "Gives the rooms in the order of the list",
          code: `assert.deepEqual(roomNumbers([[4, 6], [1, 5], [2, 4]]), [2, 1, 2])
assert.deepEqual(roomNumbers([[8, 9], [1, 2]]), [1, 1])`,
        },
        {
          label: "Uses the free room with the lowest number",
          code: `assert.deepEqual(roomNumbers([[1, 6], [2, 5], [3, 4], [7, 9], [7, 8]]), [1, 2, 3, 1, 2])
assert.deepEqual(roomNumbers([[1, 4], [1, 9], [1, 3], [5, 6]]), [1, 2, 3, 1])`,
        },
        {
          label: "Goes by the list if guests arrive on the same day",
          code: `assert.deepEqual(roomNumbers([[2, 9], [2, 3], [2, 4], [1, 2]]), [1, 2, 3, 1])`,
        },
        {
          label: "Works without guests",
          code: `assert.deepEqual(roomNumbers([]), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "how-far-can-you-get",
    title: "How far can you get",
    steps: [
      {
        text: "You cross a river over stones. Each number says how far you can jump from that stone at most. If you always jump as far as you can, you land on the 0 at place 2, and you're stuck.",
        code: `const jumps = [2, 3, 0, 1, 4]
let at = 0

while (at < jumps.length - 1 && jumps[at] > 0) {
  at += jumps[at]
}

console.log(at)`,
        focus: [1, 4, 5],
        seconds: 13,
      },
      {
        text: "A jump of 1 would have been better, because the next stone goes on to the end. So don't choose a jump at all. Only keep track of the furthest stone you can reach from any stone so far.",
        code: `const jumps = [2, 3, 0, 1, 4]
let reach = 0

for (let at = 0; at < jumps.length; at++) {
  reach = Math.max(reach, at + jumps[at])
  console.log("stone", at, "reach", reach)
}`,
        focus: [2, 4, 5],
        seconds: 13,
      },
      {
        text: "Stone 0 reaches to 2, and stone 1 to 4, which is the last one. One number is enough, because you may also jump less far. So you can get to every stone before `reach` too.",
        code: `const jumps = [2, 3, 0, 1, 4]
let reach = 0

for (let at = 0; at < jumps.length; at++) {
  reach = Math.max(reach, at + jumps[at])
  console.log("stone", at, "reach", reach)
}`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "Here it goes wrong. You can't get past stone 2, but the loop just walks on and uses stone 3, where you can never be.",
        code: `const jumps = [2, 1, 0, 3, 1]
let reach = 0

for (let at = 0; at < jumps.length; at++) {
  reach = Math.max(reach, at + jumps[at])
  console.log("stone", at, "reach", reach)
}`,
        focus: [1, 5],
        seconds: 9,
      },
      {
        text: "So stop at the first stone that's out of reach. Trying out every series of jumps would take exponential time. This looks at each stone once: O(n).",
        code: `const jumps = [2, 1, 0, 3, 1]
let reach = 0

for (let at = 0; at < jumps.length; at++) {
  if (at > reach) break
  reach = Math.max(reach, at + jumps[at])
  console.log("stone", at, "reach", reach)
}

console.log(reach >= jumps.length - 1)`,
        focus: [5, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-fewest-jumps",
    title: "The fewest jumps",
    assignment:
      "The same river, but now you want to get to the last stone in as few jumps as possible. Write `fewestJumps`. Every number says how many stones you can jump ahead at most.\n\n`fewestJumps([2, 3, 1, 1, 4])` is 2: first one stone ahead, and then three.\n\n- You start on the first stone, so with one stone you need 0 jumps.\n- If you can't get to the last stone, return -1.\n- The river can be very wide: with a million stones and long jumps, it should still take one pass.\n\nThink in rounds. If you know all the stones you can reach in 2 jumps, which ones can you reach in 3?",
    starter: `function fewestJumps(jumps: number[]): number {
  throw new Error("todo")
}

console.log(fewestJumps([2, 3, 1, 1, 4]))
`,
    solution: `function fewestJumps(jumps: number[]): number {
  let count = 0
  // The furthest stone with this many jumps, and with one more.
  let end = 0
  let reach = 0
  for (let at = 0; at < jumps.length - 1; at++) {
    reach = Math.max(reach, at + jumps[at])
    if (at < end) continue
    if (reach === at) return -1
    count++
    end = reach
  }
  return count
}

console.log(fewestJumps([2, 3, 1, 1, 4]))
`,
    checks: {
      tests: [
        {
          label: "Takes a shorter jump if that's better later",
          code: `assert.equal(fewestJumps([2, 3, 1, 1, 4]), 2)
assert.equal(fewestJumps([4, 1, 5, 1, 1, 1, 1, 0]), 2)`,
        },
        {
          label: "Works stone by stone, and in one jump",
          code: `assert.equal(fewestJumps([1, 1, 1, 1]), 3)
assert.equal(fewestJumps([9, 0, 0, 0]), 1)`,
        },
        {
          label: "Doesn't jump if you're already there",
          code: `assert.equal(fewestJumps([0]), 0)
assert.equal(fewestJumps([5]), 0)`,
        },
        {
          label: "Says -1 if you can't get there",
          code: `assert.equal(fewestJumps([2, 1, 0, 3, 1]), -1)
assert.equal(fewestJumps([0, 4]), -1)`,
        },
        {
          label: "Is fast with a million stones",
          code: `assert.equal(fewestJumps(Array(1_000_001).fill(100_000)), 10)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-round-trip",
    title: "The round trip",
    assignment:
      "You drive an electric car around an island, with charging points along the road. At point `i` you can charge `charge[i]` kilometers, and it's `distance[i]` kilometers to the next point. After the last point you're back at the first.\n\nWrite `startAt`. You start with an empty battery at one of the points, and first charge there. It returns the point from which you can drive the whole circle, counting from 0.\n\nWith `charge` `[1, 5, 2]` and `distance` `[3, 2, 3]` that's 1. You leave with 5, and arrive with 3. You charge 2, and drive 3. Then you charge 1, and have just enough for the last 3.\n\n- The battery never gets full.\n- If it works from more than one point, return the first of them.\n- If it doesn't work from any point, return -1.\n- There is at least one point, and there can be 300,000. So you can't try to drive the whole circle from each of them.\n\nSay you start at 2, and your battery is empty before you reach 6. Do you still have to try 3, 4 and 5?",
    starter: `function startAt(charge: number[], distance: number[]): number {
  throw new Error("todo")
}

console.log(startAt([1, 5, 2], [3, 2, 3]))
`,
    solution: `function startAt(charge: number[], distance: number[]): number {
  let start = 0
  let battery = 0
  let total = 0
  for (let i = 0; i < charge.length; i++) {
    const change = charge[i] - distance[i]
    battery += change
    total += change
    // You came to every point in between with something in the battery, or
    // with nothing. So starting there with nothing doesn't get you further.
    if (battery < 0) {
      start = i + 1
      battery = 0
    }
  }
  return total < 0 ? -1 : start
}

console.log(startAt([1, 5, 2], [3, 2, 3]))
`,
    checks: {
      tests: [
        {
          label: "Finds the right point to start",
          code: `assert.equal(startAt([1, 5, 2], [3, 2, 3]), 1)
assert.equal(startAt([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), 3)`,
        },
        {
          label: "Doesn't just start where you can charge the most",
          code: `assert.equal(startAt([4, 9, 1, 6], [3, 12, 2, 2]), 3)
assert.equal(startAt([6, 4, 8, 1], [2, 5, 10, 2]), 0)`,
        },
        {
          label: "Returns the first point if there are more",
          code: `assert.equal(startAt([3, 3, 3], [3, 3, 3]), 0)
assert.equal(startAt([1, 4, 4], [2, 3, 3]), 1)`,
        },
        {
          label: "Says -1 if the island is too large",
          code: `assert.equal(startAt([2, 3, 4], [3, 4, 3]), -1)
assert.equal(startAt([1], [2]), -1)
assert.equal(startAt([2], [2]), 0)`,
        },
        {
          label: "Is fast with 300,000 points",
          code: `const size = 300_000
const charge = Array(size).fill(1)
charge[size - 2] = 0
charge[size - 1] = 2
assert.equal(startAt(charge, Array(size).fill(1)), size - 1)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "water-the-hedge",
    title: "Water the hedge",
    assignment:
      "A long hedge has sprinklers along it. Each one stands at some place `at`, and waters everything up to `radius` meters to its left and right. You want to turn on as few as possible, and still water the whole hedge.\n\nWrite `fewestSprinklers`. It gets the length of the hedge and all sprinklers. The hedge goes from 0 to `length`.\n\nFor a hedge of 10 meters with sprinklers at 2, 5 and 8, which reach 2, 4 and 3 meters, you need all 3. The first waters 0 to 4, the second 1 to 9, and the third 5 to 11.\n\n- Two sprinklers are close enough if the places they water just touch.\n- They can water past the ends of the hedge, and can be in any order in the list.\n- If the hedge can't be watered completely, return -1.\n- The length is always above 0.\n\nIt looks like something you've done before, if you see each sprinkler in a different way.",
    starter: `type Sprinkler = { at: number; radius: number }

function fewestSprinklers(length: number, sprinklers: Sprinkler[]): number {
  throw new Error("todo")
}

console.log(
  fewestSprinklers(10, [
    { at: 2, radius: 2 },
    { at: 5, radius: 4 },
    { at: 8, radius: 3 },
  ])
)
`,
    solution: `type Sprinkler = { at: number; radius: number }

function fewestSprinklers(length: number, sprinklers: Sprinkler[]): number {
  const intervals = sprinklers
    .map(({ at, radius }) => [at - radius, at + radius])
    .sort((a, b) => a[0] - b[0])

  let count = 0
  let wetUntil = 0
  let next = 0
  while (wetUntil < length) {
    // Of all that start in time, take the one that gets furthest.
    let reach = wetUntil
    while (next < intervals.length && intervals[next][0] <= wetUntil) {
      reach = Math.max(reach, intervals[next][1])
      next++
    }
    if (reach === wetUntil) return -1
    wetUntil = reach
    count++
  }
  return count
}

console.log(
  fewestSprinklers(10, [
    { at: 2, radius: 2 },
    { at: 5, radius: 4 },
    { at: 8, radius: 3 },
  ])
)
`,
    checks: {
      tests: [
        {
          label: "Needs all three from the example",
          code: `assert.equal(fewestSprinklers(10, [
  { at: 2, radius: 2 },
  { at: 5, radius: 4 },
  { at: 8, radius: 3 },
]), 3)`,
        },
        {
          label: "Leaves out sprinklers that aren't needed",
          code: `assert.equal(fewestSprinklers(10, [
  { at: 7, radius: 3 },
  { at: 1, radius: 1 },
  { at: 3, radius: 1 },
  { at: 2, radius: 3 },
  { at: 5, radius: 2 },
]), 2)
assert.equal(fewestSprinklers(6, [{ at: 1, radius: 1 }, { at: 3, radius: 9 }]), 1)`,
        },
        {
          label: "Doesn't just start with the largest one",
          code: `assert.equal(fewestSprinklers(12, [
  { at: 6, radius: 4 },
  { at: 3, radius: 3 },
  { at: 9, radius: 3 },
]), 2)`,
        },
        {
          label: "Says -1 if a part stays dry",
          code: `assert.equal(fewestSprinklers(10, [{ at: 2, radius: 2 }, { at: 8, radius: 3 }]), -1)
assert.equal(fewestSprinklers(10, [{ at: 6, radius: 5 }]), -1)
assert.equal(fewestSprinklers(10, [{ at: 4, radius: 5 }]), -1)
assert.equal(fewestSprinklers(5, []), -1)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "promise-less",
    title: "Promise less",
    assignment:
      "The last one, where one simple greedy choice isn't enough. You have a list of jobs. Each takes a number of hours, and has to be **finished** before or at its deadline. You do one at a time, without breaks, and start at hour 0.\n\nWrite `mostJobs`. It returns how many jobs you can finish in time, if you choose the right ones.\n\n```\n{ hours: 10, deadline: 10 }\n{ hours: 2, deadline: 11 }\n{ hours: 3, deadline: 12 }\n```\n\nHere it's 2. If you start with the first job, there's no time left for the others. Without it, you finish the other two at hour 2 and 5.\n\n- The jobs can be in any order, and you choose in which order you do them.\n- Some jobs can't be finished in time at all.\n- There can be a few hundred jobs, so you can't try every group.\n\nFirst find out in which order you'd do jobs that all fit. Then think about what to do when one doesn't fit anymore. The answer isn't always to skip that one.",
    starter: `type Job = { hours: number; deadline: number }

function mostJobs(jobs: Job[]): number {
  throw new Error("todo")
}

console.log(
  mostJobs([
    { hours: 10, deadline: 10 },
    { hours: 2, deadline: 11 },
    { hours: 3, deadline: 12 },
  ])
)
`,
    solution: `type Job = { hours: number; deadline: number }

function mostJobs(jobs: Job[]): number {
  const chosen: number[] = []
  let time = 0
  for (const { hours, deadline } of jobs.toSorted(
    (a, b) => a.deadline - b.deadline
  )) {
    chosen.push(hours)
    time += hours
    if (time <= deadline) continue
    // One has to go. Without the longest, you have the most time left.
    // A heap would find it faster.
    const longest = Math.max(...chosen)
    chosen.splice(chosen.indexOf(longest), 1)
    time -= longest
  }
  return chosen.length
}

console.log(
  mostJobs([
    { hours: 10, deadline: 10 },
    { hours: 2, deadline: 11 },
    { hours: 3, deadline: 12 },
  ])
)
`,
    checks: {
      tests: [
        {
          label: "Drops the long job from the example",
          code: `assert.equal(mostJobs([
  { hours: 10, deadline: 10 },
  { hours: 2, deadline: 11 },
  { hours: 3, deadline: 12 },
]), 2)`,
        },
        {
          label: "Doesn't just start with the shortest job",
          code: `assert.equal(mostJobs([
  { hours: 4, deadline: 9 },
  { hours: 5, deadline: 5 },
]), 2)`,
        },
        {
          label: "Skips jobs that never fit",
          code: `assert.equal(mostJobs([{ hours: 5, deadline: 4 }]), 0)
assert.equal(mostJobs([
  { hours: 9, deadline: 8 },
  { hours: 3, deadline: 3 },
  { hours: 4, deadline: 7 },
]), 2)`,
        },
        {
          label: "Drops more than one job if needed",
          code: `assert.equal(mostJobs([
  { hours: 3, deadline: 14 },
  { hours: 7, deadline: 7 },
  { hours: 2, deadline: 12 },
  { hours: 6, deadline: 13 },
  { hours: 2, deadline: 9 },
  { hours: 4, deadline: 11 },
]), 4)
assert.equal(mostJobs([]), 0)`,
        },
        {
          label: "Is fast with 300 jobs",
          code: `const jobs = Array.from({ length: 300 }, (_, i) => ({ hours: 1 + ((i * 7) % 10), deadline: 100 + i }))
assert.equal(mostJobs(jobs), 139)`,
        },
      ],
    },
  },
]
