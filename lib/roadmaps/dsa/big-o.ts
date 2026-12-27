import type { Item } from "@/lib/roadmaps/types"

export const bigO: Item[] = [
  {
    kind: "lesson",
    slug: "counting-steps",
    title: "Counting steps",
    steps: [
      {
        text: "Is this function fast? Measuring seconds says little, because every computer is different. So we count steps instead.",
        code: `function find(names: string[], name: string) {
  for (const other of names) {
    if (other === name) return true
  }
  return false
}

const names = ["Ada", "Linus", "Grace", "Alan"]
console.log(find(names, "Grace"))`,
        focus: [1, 2, 3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "One step here is looking at one name. Grace is the third, so finding her takes 3 steps.",
        code: `let steps = 0

function find(names: string[], name: string) {
  for (const other of names) {
    steps++
    if (other === name) return true
  }
  return false
}

const names = ["Ada", "Linus", "Grace", "Alan"]
console.log(find(names, "Grace"), steps)`,
        focus: [1, 5, 12],
        seconds: 8,
      },
      {
        text: "With some luck, the name is at the front. Then you need only 1 step. That's the best case.",
        code: `let steps = 0

function find(names: string[], name: string) {
  for (const other of names) {
    steps++
    if (other === name) return true
  }
  return false
}

const names = ["Ada", "Linus", "Grace", "Alan"]
console.log(find(names, "Ada"), steps)`,
        focus: [6, 12],
        seconds: 8,
      },
      {
        text: "Bob isn't in the list, but you only know that after looking at all 4 names. That's the worst case. It's the one people usually talk about, because it never gets slower than that.",
        code: `let steps = 0

function find(names: string[], name: string) {
  for (const other of names) {
    steps++
    if (other === name) return true
  }
  return false
}

const names = ["Ada", "Linus", "Grace", "Alan"]
console.log(find(names, "Bob"), steps)`,
        focus: [8, 12],
        seconds: 11,
      },
      {
        text: "With 1,000 names, the worst case is 1,000 steps. So `n` names take up to `n` steps. You write that as O(n), say “big O of n”, and call it linear time.",
        code: `let steps = 0

function find(names: string[], name: string) {
  for (const other of names) {
    steps++
    if (other === name) return true
  }
  return false
}

const names = new Array(1000).fill("Ada")
console.log(find(names, "Bob"), steps)`,
        focus: [11, 12],
        seconds: 12,
      },
      {
        text: "Reading one place in a list is a single step, no matter how long the list is. That's O(1), or constant time. It doesn't grow at all.",
        code: `let steps = 0

function find(names: string[], name: string) {
  for (const other of names) {
    steps++
    if (other === name) return true
  }
  return false
}

const names = new Array(1000).fill("Ada")
console.log(find(names, "Bob"), steps)
console.log(names[500])`,
        focus: [13],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "stop-looking",
    title: "Stop looking",
    assignment:
      'This `search` returns two things: if the name is in the list, and how many names it looked at. The first is right, but it does too much work. It looks at every name, even if the one you want is at the front.\n\nChange it, so it stops as soon as it knows the answer:\n\n- `search(["Ada", "Linus", "Grace"], "Ada")` returns `{ found: true, steps: 1 }`.\n- If the name isn\'t there, it still has to look at all of them.\n- If a name is in the list twice, it stops at the first one.',
    starter: `function search(names: string[], name: string) {
  let found = false
  let steps = 0
  for (const other of names) {
    steps++
    if (other === name) {
      found = true
    }
  }
  return { found, steps }
}

console.log(search(["Ada", "Linus", "Grace"], "Ada"))
`,
    solution: `function search(names: string[], name: string) {
  let found = false
  let steps = 0
  for (const other of names) {
    steps++
    if (other === name) {
      found = true
      break
    }
  }
  return { found, steps }
}

console.log(search(["Ada", "Linus", "Grace"], "Ada"))
`,
    checks: {
      tests: [
        {
          label: "Takes one step in the best case",
          code: `assert.deepEqual(search(["Ada", "Linus", "Grace"], "Ada"), { found: true, steps: 1 })`,
        },
        {
          label: "Counts the name it finds as well",
          code: `assert.deepEqual(search(["Ada", "Linus", "Grace", "Alan"], "Grace"), { found: true, steps: 3 })`,
        },
        {
          label: "Looks at everything in the worst case",
          code: `assert.deepEqual(search(["Ada", "Linus", "Grace"], "Bob"), { found: false, steps: 3 })
assert.deepEqual(search([], "Bob"), { found: false, steps: 0 })`,
        },
        {
          label: "Stops at the first of two",
          code: `assert.deepEqual(search(["Ada", "Linus", "Ada", "Linus"], "Linus"), { found: true, steps: 2 })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-loop-in-a-loop",
    title: "A loop in a loop",
    steps: [
      {
        text: "In this competition, every team meets every team. For each of the 10 teams, the inner loop runs 10 times. That's 100 steps.",
        code: `function count(teams: number) {
  let steps = 0
  for (let home = 0; home < teams; home++) {
    for (let away = 0; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10))`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "Twice as many teams is not twice as much work, but four times: 400 steps. With 1,000 teams it's a million. This is O(n²), or quadratic time.",
        code: `function count(teams: number) {
  let steps = 0
  for (let home = 0; home < teams; home++) {
    for (let away = 0; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10), count(20), count(1000))`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "A team can't play itself, and every pair has to meet only once. So the inner loop can start right after `home`. That saves more than half: 45, 190 and 499,500 steps.",
        code: `function count(teams: number) {
  let steps = 0
  for (let home = 0; home < teams; home++) {
    for (let away = home + 1; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10), count(20), count(1000))`,
        focus: [4, 11],
        seconds: 12,
      },
      {
        text: "But look at how it grows. From 10 to 20 teams, it's still about four times as much. So this is O(n²) too. Big O leaves out constants, like “half of”.",
        code: `function count(teams: number) {
  let steps = 0
  for (let home = 0; home < teams; home++) {
    for (let away = home + 1; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10), count(20), count(1000))`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "A loop after another loop only adds its steps. For 1,000 teams, that's 1,000 on top of half a million. You hardly notice it.",
        code: `function count(teams: number) {
  let steps = 0
  for (let team = 0; team < teams; team++) {
    steps++
  }
  for (let home = 0; home < teams; home++) {
    for (let away = home + 1; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10), count(20), count(1000))`,
        focus: [3, 4, 5],
        seconds: 10,
      },
      {
        text: "So Big O only keeps the part that grows fastest. This isn't O(n² + n), but simply O(n²). It tells you what happens when `n` gets large.",
        code: `function count(teams: number) {
  let steps = 0
  for (let team = 0; team < teams; team++) {
    steps++
  }
  for (let home = 0; home < teams; home++) {
    for (let away = home + 1; away < teams; away++) {
      steps++
    }
  }
  return steps
}

console.log(count(10), count(20), count(1000))`,
        focus: [6, 7, 8, 9, 10],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "handshakes",
    title: "Handshakes",
    assignment:
      "At a party, everyone shakes hands with everyone else, once. `handshakes` returns how many handshakes that are. With 5 people it's 10.\n\nIt works, but it counts them one by one, and that's O(n²). Make it O(1): a calculation without any loop, so 50 million people take no longer than 5.\n\nWith 0 or 1 people there are no handshakes.",
    starter: `function handshakes(people: number) {
  let count = 0
  for (let one = 0; one < people; one++) {
    for (let other = one + 1; other < people; other++) {
      count++
    }
  }
  return count
}

console.log(handshakes(5))
`,
    solution: `function handshakes(people: number) {
  // Everyone shakes all other hands, but that counts each handshake twice.
  return (people * (people - 1)) / 2
}

console.log(handshakes(5))
`,
    checks: {
      tests: [
        {
          label: "Counts every handshake once",
          code: `assert.equal(handshakes(5), 10)
assert.equal(handshakes(4), 6)
assert.equal(handshakes(2), 1)`,
        },
        {
          label: "Needs no handshakes for 0 or 1 people",
          code: `assert(handshakes(1) === 0, "handshakes(1) should be 0")
assert(handshakes(0) === 0, "handshakes(0) should be 0")`,
        },
        {
          label: "Answers 2,000 large questions right away",
          code: `for (let i = 0; i < 2000; i++) handshakes(50_000_000 + i)
assert.equal(handshakes(50_000_000), 1249999975000000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "hidden-loops",
    title: "Hidden loops",
    steps: [
      {
        text: "This function leaves out numbers it already has. There's only one loop, so it looks like O(n).",
        code: `function unique(numbers: number[]) {
  const result: number[] = []
  for (const number of numbers) {
    if (!result.includes(number)) result.push(number)
  }
  return result
}

console.log(unique([3, 1, 3, 2, 1]))`,
        focus: [3, 4],
        seconds: 8,
      },
      {
        text: "But how does `includes` know the answer? It goes through the list, just like you would. Write it yourself, and you see the second loop.",
        code: `let steps = 0
function has(list: number[], number: number) {
  for (const other of list) {
    steps++
    if (other === number) return true
  }
  return false
}

function unique(numbers: number[]) {
  const result: number[] = []
  for (const number of numbers) {
    if (!has(result, number)) result.push(number)
  }
  return result
}

console.log(unique([3, 1, 3, 2, 1]), steps)`,
        focus: [2, 3, 4, 5, 6, 7, 8, 13],
        seconds: 10,
      },
      {
        text: "With 1,000 different numbers, those are 499,500 steps. So the first version was O(n²) as well. It was only harder to see.",
        code: `let steps = 0
function has(list: number[], number: number) {
  for (const other of list) {
    steps++
    if (other === number) return true
  }
  return false
}

function unique(numbers: number[]) {
  const result: number[] = []
  for (const number of numbers) {
    if (!has(result, number)) result.push(number)
  }
  return result
}

unique(Array.from({ length: 1000 }, (_, i) => i))
console.log(steps)`,
        focus: [18, 19],
        seconds: 9,
      },
      {
        text: "Three dots hide a loop too. `[...result, number]` makes a new list, and copies everything that was in the old one. Now it's 999,000 steps.",
        code: `let steps = 0
function has(list: number[], number: number) {
  for (const other of list) {
    steps++
    if (other === number) return true
  }
  return false
}

function unique(numbers: number[]) {
  let result: number[] = []
  for (const number of numbers) {
    if (has(result, number)) continue
    steps += result.length
    result = [...result, number]
  }
  return result
}

unique(Array.from({ length: 1000 }, (_, i) => i))
console.log(steps)`,
        focus: [14, 15],
        seconds: 10,
      },
      {
        text: "`unshift` puts a number at the front, so all the others have to move up one place. That's just as much work. `shift`, which takes the first one out, has the same problem.",
        code: `let steps = 0
function has(list: number[], number: number) {
  for (const other of list) {
    steps++
    if (other === number) return true
  }
  return false
}

function unique(numbers: number[]) {
  const result: number[] = []
  for (const number of numbers) {
    if (has(result, number)) continue
    steps += result.length
    result.unshift(number)
  }
  return result
}

unique(Array.from({ length: 1000 }, (_, i) => i))
console.log(steps)`,
        focus: [14, 15],
        seconds: 12,
      },
      {
        text: "`push` and `pop` work at the end, where nothing else has to move. They're O(1). Methods like `indexOf`, `slice`, `filter` and `reverse` are O(n), so be careful with them inside a loop.",
        code: `let steps = 0
function has(list: number[], number: number) {
  for (const other of list) {
    steps++
    if (other === number) return true
  }
  return false
}

function unique(numbers: number[]) {
  const result: number[] = []
  for (const number of numbers) {
    if (has(result, number)) continue
    steps++
    result.push(number)
  }
  return result
}

unique(Array.from({ length: 1000 }, (_, i) => i))
console.log(steps)`,
        focus: [14, 15],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-slow-copy",
    title: "The slow copy",
    assignment:
      "`withShipping` adds 5 euros to every price. The answers are right, and a list of 10 prices is done in no time. But a shop with 500,000 products has to wait for minutes.\n\nFind the hidden loop, and make the function O(n). It has to return a new list, and leave `prices` as it is.",
    starter: `function withShipping(prices: number[]) {
  let result: number[] = []
  for (const price of prices) {
    result = [...result, price + 5]
  }
  return result
}

console.log(withShipping([10, 25, 40]))
`,
    solution: `function withShipping(prices: number[]) {
  const result: number[] = []
  for (const price of prices) {
    result.push(price + 5)
  }
  return result
}

console.log(withShipping([10, 25, 40]))
`,
    checks: {
      tests: [
        {
          label: "Adds 5 to every price",
          code: `assert.deepEqual(withShipping([10, 25, 40]), [15, 30, 45])
assert.deepEqual(withShipping([]), [])`,
        },
        {
          label: "Leaves the old list as it is",
          code: `const prices = [10, 25]
withShipping(prices)
assert.deepEqual(prices, [10, 25])`,
        },
        {
          label: "Is fast with 500,000 prices",
          code: `const result = withShipping(Array.from({ length: 500_000 }, (_, i) => i))
assert.equal(result.length, 500_000)
assert.equal(result[499_999], 500_004)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "record-highs",
    title: "Record highs",
    assignment:
      "A weather station wants to know the record on every day: the highest temperature up to and including that day. For `[12, 15, 11, 18]` that's `[12, 15, 15, 18]`.\n\nThis version works, but it hides more than one loop. Make it O(n).\n\n- It can freeze, so temperatures can be below zero.\n- Without temperatures, there are no records either: return an empty list.",
    starter: `function records(temperatures: number[]) {
  const result: number[] = []
  for (let day = 0; day < temperatures.length; day++) {
    const soFar = temperatures.slice(0, day + 1)
    result.push(Math.max(...soFar))
  }
  return result
}

console.log(records([12, 15, 11, 18]))
`,
    solution: `function records(temperatures: number[]) {
  const result: number[] = []
  let highest = -Infinity
  for (const temperature of temperatures) {
    highest = Math.max(highest, temperature)
    result.push(highest)
  }
  return result
}

console.log(records([12, 15, 11, 18]))
`,
    checks: {
      tests: [
        {
          label: "Keeps the record until a day is warmer",
          code: `assert.deepEqual(records([12, 15, 11, 18]), [12, 15, 15, 18])
assert.deepEqual(records([20, 19, 18]), [20, 20, 20])`,
        },
        {
          label: "Works below zero",
          code: `assert.deepEqual(records([-8, -12, -3, -5]), [-8, -8, -3, -3])`,
        },
        {
          label: "Returns an empty list without temperatures",
          code: `assert.deepEqual(records([]), [])`,
        },
        {
          label: "Is fast with 500,000 days",
          code: `const result = records(Array.from({ length: 500_000 }, (_, i) => i % 1000))
assert.equal(result.length, 500_000)
assert.equal(result[500], 500)
assert.equal(result[499_999], 999)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "halving",
    title: "Halving",
    steps: [
      {
        text: "I have a number from 1 to 8 in mind, and only say “higher” or “lower”. If you always guess the middle, half of the numbers are gone each time. After 3 rounds, there's 1 left.",
        code: `function rounds(n: number) {
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps++
  }
  return steps
}

console.log(rounds(8))`,
        focus: [3, 4, 5, 10],
        seconds: 12,
      },
      {
        text: "With twice as many numbers, you need only one round more. The first guess already brings you back to 8.",
        code: `function rounds(n: number) {
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps++
  }
  return steps
}

console.log(rounds(8), rounds(16))`,
        focus: [10],
        seconds: 8,
      },
      {
        text: "That stays small for a very long time. For a million numbers it's 20 rounds, and for a billion it's 30.",
        code: `function rounds(n: number) {
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps++
  }
  return steps
}

console.log(rounds(8), rounds(16))
console.log(rounds(1_000_000), rounds(1_000_000_000))`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "How often you can halve a number until you reach 1 is its logarithm, or log. So this is O(log n). When you see something being halved each time, think of this.",
        code: `function rounds(n: number) {
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps++
  }
  return steps
}

console.log(rounds(8), rounds(16))
console.log(rounds(1_000_000), rounds(1_000_000_000))`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "Sometimes you have to go through everything in each of those rounds. For 8 values, that's 3 rounds of 8 steps, so 24.",
        code: `function rounds(n: number) {
  const all = n
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps += all
  }
  return steps
}

console.log(rounds(8), rounds(16))
console.log(rounds(1_000_000), rounds(1_000_000_000))`,
        focus: [2, 6, 11],
        seconds: 10,
      },
      {
        text: "This is O(n log n). Sorting works like that, so `sort` is in this group. A million values take about 20 million steps, while O(n²) would take a trillion.",
        code: `function rounds(n: number) {
  const all = n
  let steps = 0
  while (n > 1) {
    n = n / 2
    steps += all
  }
  return steps
}

console.log(rounds(8), rounds(16))
console.log(rounds(1_000_000), rounds(1_000_000_000))`,
        focus: [12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "knockout",
    title: "Knockout",
    assignment:
      "In a knockout tournament, players meet in pairs. The winner goes on to the next round, and the loser goes home. If someone has no opponent, they go on without playing.\n\nWrite `rounds`, which returns how many rounds it takes until there's one winner. With 5 players it's 3: from 5 to 3, to 2, to 1.\n\n- One player has already won, so that takes 0 rounds.\n- There is always at least one player.\n- It has to be O(log n), because the numbers in the checks get very large.",
    starter: `function rounds(players: number): number {
  throw new Error("todo")
}

console.log(rounds(5))
`,
    solution: `function rounds(players: number): number {
  let count = 0
  while (players > 1) {
    players = Math.ceil(players / 2)
    count++
  }
  return count
}

console.log(rounds(5))
`,
    checks: {
      tests: [
        {
          label: "Works if everyone always has an opponent",
          code: `assert.equal(rounds(2), 1)
assert.equal(rounds(8), 3)
assert.equal(rounds(64), 6)`,
        },
        {
          label: "Lets the player without an opponent go on",
          code: `assert.equal(rounds(3), 2)
assert.equal(rounds(5), 3)
assert.equal(rounds(9), 4)`,
        },
        {
          label: "Takes no rounds for one player",
          code: `assert.equal(rounds(1), 0)`,
        },
        {
          label: "Is fast with a trillion players",
          code: `assert.equal(rounds(1_000_000_000_000), 40)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "time-and-memory",
    title: "Time and memory",
    steps: [
      {
        text: "Has a ticket been sold twice? This compares every pair, so it takes O(n²) time.",
        code: `function hasDouble(tickets: number[]) {
  for (let i = 0; i < tickets.length; i++) {
    for (let j = i + 1; j < tickets.length; j++) {
      if (tickets[i] === tickets[j]) return true
    }
  }
  return false
}

console.log(hasDouble([4, 1, 3, 1]))`,
        focus: [2, 3, 4],
        seconds: 8,
      },
      {
        text: "You can also use Big O for memory. This only remembers `i` and `j`, no matter how many tickets there are. That's O(1) memory. The list you get doesn't count.",
        code: `function hasDouble(tickets: number[]) {
  for (let i = 0; i < tickets.length; i++) {
    for (let j = i + 1; j < tickets.length; j++) {
      if (tickets[i] === tickets[j]) return true
    }
  }
  return false
}

console.log(hasDouble([4, 1, 3, 1]))`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "In a sorted list, equal tickets are next to each other. One loop is enough then. Sorting takes O(n log n) time, and `toSorted` makes a copy, so it takes O(n) memory.",
        code: `function hasDouble(tickets: number[]) {
  const sorted = tickets.toSorted((a, b) => a - b)
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true
  }
  return false
}

console.log(hasDouble([4, 1, 3, 1]))`,
        focus: [2, 3, 4, 5],
        seconds: 12,
      },
      {
        text: "It can be faster still. For every ticket, we put a mark in a second list, at the place with that number. If there's already a mark, the ticket is double.",
        code: `function hasDouble(tickets: number[]) {
  const sold = new Array(tickets.length + 1).fill(false)
  for (const ticket of tickets) {
    if (sold[ticket]) return true
    sold[ticket] = true
  }
  return false
}

console.log(hasDouble([4, 1, 3, 1]))`,
        focus: [2, 4, 5],
        seconds: 11,
      },
      {
        text: "This is O(n) time, for O(n) memory. You often see this trade: by remembering something, you don't have to look for it again. It works here because no number is higher than the number of tickets.",
        code: `function hasDouble(tickets: number[]) {
  const sold = new Array(tickets.length + 1).fill(false)
  for (const ticket of tickets) {
    if (sold[ticket]) return true
    sold[ticket] = true
  }
  return false
}

console.log(hasDouble([4, 1, 3, 1]))`,
        focus: [2, 3],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-missing-ticket",
    title: "The missing ticket",
    assignment:
      "A roll had tickets numbered from 1, without gaps. They all came back in a random order, except one. Write `missing`, which returns the number of the lost ticket.\n\nThe list always has one ticket less than the roll had. So for `[3, 1, 4, 5]` there were 5 tickets, and number 2 is missing.\n\n- The first or the last ticket can be the missing one. For `[1, 2]` it's 3.\n- If the roll had only one ticket, the list is empty, and the answer is 1.\n- It has to take O(n) time.\n\nTry to do it with O(1) memory, so without a second list. The checks can't see that, but you can.",
    starter: `function missing(tickets: number[]): number {
  throw new Error("todo")
}

console.log(missing([3, 1, 4, 5]))
`,
    solution: `function missing(tickets: number[]): number {
  const count = tickets.length + 1
  // What all tickets add up to, just like the handshakes.
  let left = (count * (count + 1)) / 2
  for (const ticket of tickets) {
    left -= ticket
  }
  return left
}

console.log(missing([3, 1, 4, 5]))
`,
    checks: {
      tests: [
        {
          label: "Finds a ticket in the middle",
          code: `assert.equal(missing([3, 1, 4, 5]), 2)
assert.equal(missing([6, 2, 1, 5, 3]), 4)`,
        },
        {
          label: "Finds the first and the last one",
          code: `assert.equal(missing([4, 3, 2]), 1)
assert.equal(missing([1, 2]), 3)`,
        },
        {
          label: "Works if the only ticket is lost",
          code: `assert.equal(missing([]), 1)`,
        },
        {
          label: "Is fast with a million tickets",
          code: `const tickets: number[] = []
for (let ticket = 1_000_000; ticket > 0; ticket--) {
  if (ticket !== 900_000) tickets.push(ticket)
}
assert.equal(missing(tickets), 900_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "what-push-really-costs",
    title: "What push really costs",
    steps: [
      {
        text: "An array gets a piece of memory with a bit of space left. This one has space for 4 values. As long as there's space, `push` only has to put the value down.",
        code: `let space = 4
let used = 0

function push() {
  used++
}

for (let i = 0; i < 4; i++) push()
console.log({ used, space })`,
        focus: [1, 5, 8],
        seconds: 11,
      },
      {
        text: "The fifth doesn't fit. What's behind it in memory may belong to something else, so we need a new and larger piece. Everything has to be copied to it: 4 values.",
        code: `let space = 4
let used = 0
let copied = 0

function push() {
  if (used === space) {
    copied += used
    space += 1
  }
  used++
}

for (let i = 0; i < 5; i++) push()
console.log({ used, space, copied })`,
        focus: [6, 7, 8, 9, 13],
        seconds: 12,
      },
      {
        text: "If we make space for one more each time, every next `push` copies everything again. For 1,000 values, that's 499,494 copies. Adding `n` values this way is O(n²).",
        code: `let space = 4
let used = 0
let copied = 0

function push() {
  if (used === space) {
    copied += used
    space += 1
  }
  used++
}

for (let i = 0; i < 1000; i++) push()
console.log({ used, space, copied })`,
        focus: [8, 13],
        seconds: 11,
      },
      {
        text: "The trick is to double the space. Copying still happens, but less and less often. Now 1,000 values take only 1,020 copies.",
        code: `let space = 4
let used = 0
let copied = 0

function push() {
  if (used === space) {
    copied += used
    space *= 2
  }
  used++
}

for (let i = 0; i < 1000; i++) push()
console.log({ used, space, copied })`,
        focus: [8],
        seconds: 9,
      },
      {
        text: "One unlucky `push` is O(n), but spread over all of them, it's about 1 copy each. That's called amortized O(1). JavaScript's arrays also grow by more than they need, so you can use `push` in a loop without worries.",
        code: `let space = 4
let used = 0
let copied = 0

function push() {
  if (used === space) {
    copied += used
    space *= 2
  }
  used++
}

for (let i = 0; i < 1000; i++) push()
console.log({ used, space, copied })`,
        focus: [5, 6, 7, 8, 9, 10, 11],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "count-the-copies",
    title: "Count the copies",
    assignment:
      "An array starts with space for 1 value. If a value is added and there's no space left, the space doubles, and all values that were already in it are copied.\n\nWrite `copies`. It returns how many values are copied in total when you add `n` values.\n\nFor 5 values it's 7: it copies 1 for the second value, 2 for the third, and 4 for the fifth. The fourth one fits.\n\n- For 0 or 1 values, nothing is copied.\n- `n` can be extremely large, so there's no time to add the values one by one. It has to be O(log n).",
    starter: `function copies(n: number): number {
  throw new Error("todo")
}

console.log(copies(5))
`,
    solution: `function copies(n: number): number {
  let copied = 0
  // Only the moments when the array is full matter.
  for (let space = 1; space < n; space *= 2) {
    copied += space
  }
  return copied
}

console.log(copies(5))
`,
    checks: {
      tests: [
        {
          label: "Counts all the copies",
          code: `assert.equal(copies(2), 1)
assert.equal(copies(3), 3)
assert.equal(copies(5), 7)`,
        },
        {
          label: "Doesn't copy as long as there is space",
          code: `assert.equal(copies(4), 3)
assert.equal(copies(8), 7)
assert.equal(copies(9), 15)`,
        },
        {
          label: "Copies nothing for 0 or 1 values",
          code: `assert.equal(copies(0), 0)
assert.equal(copies(1), 0)`,
        },
        {
          label: "Is fast with a quadrillion values",
          code: `assert.equal(copies(2 ** 50), 2 ** 50 - 1)
assert.equal(copies(2 ** 50 + 1), 2 ** 51 - 1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "adding-it-all-up",
    title: "Adding it all up",
    steps: [
      {
        text: "Which two prices are closest together? Here it's 12 and 18, with 6 between them. We compare all pairs, so this is O(n²). For 100,000 prices, it's 5 billion steps.",
        code: `function closest(prices: number[]) {
  let best = Infinity
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      best = Math.min(best, Math.abs(prices[i] - prices[j]))
    }
  }
  return best
}

console.log(closest([40, 12, 75, 33, 18]))`,
        focus: [3, 4, 5],
        seconds: 12,
      },
      {
        text: "Most of that work is wasted. In a sorted list, the closest two are always neighbours. So we sort first, and compare each price only with the one before it.",
        code: `function closest(prices: number[]) {
  const sorted = prices.toSorted((a, b) => a - b)
  let best = Infinity
  for (let i = 1; i < sorted.length; i++) {
    best = Math.min(best, sorted[i] - sorted[i - 1])
  }
  return best
}

console.log(closest([40, 12, 75, 33, 18]))`,
        focus: [2, 4, 5],
        seconds: 11,
      },
      {
        text: "What does it cost? Sorting is O(n log n), and the loop after it is O(n). What happens after each other, you add up. Only the largest part counts, so together it's O(n log n).",
        code: `function closest(prices: number[]) {
  const sorted = prices.toSorted((a, b) => a - b)
  let best = Infinity
  for (let i = 1; i < sorted.length; i++) {
    best = Math.min(best, sorted[i] - sorted[i - 1])
  }
  return best
}

console.log(closest([40, 12, 75, 33, 18]))`,
        focus: [2, 4],
        seconds: 12,
      },
      {
        text: "What happens inside a loop, you multiply. This gives the same answer, but it sorts again in every round. That makes it O(n² log n), which is even slower than where we started.",
        code: `function closest(prices: number[]) {
  let best = Infinity
  for (let i = 1; i < prices.length; i++) {
    const sorted = prices.toSorted((a, b) => a - b)
    best = Math.min(best, sorted[i] - sorted[i - 1])
  }
  return best
}

console.log(closest([40, 12, 75, 33, 18]))`,
        focus: [3, 4],
        seconds: 12,
      },
      {
        text: "So do expensive work once, before the loop. From fast to slow, you now know O(1), O(log n), O(n), O(n log n) and O(n²).",
        code: `function closest(prices: number[]) {
  const sorted = prices.toSorted((a, b) => a - b)
  let best = Infinity
  for (let i = 1; i < sorted.length; i++) {
    best = Math.min(best, sorted[i] - sorted[i - 1])
  }
  return best
}

console.log(closest([40, 12, 75, 33, 18]))`,
        focus: [2],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "all-the-distances",
    title: "All the distances",
    assignment:
      "The last one, and the hardest. A post office has a list of houses on one long street. Each number is how many metres a house is from the start. `totalDistance` adds up the distance between every pair of houses.\n\nFor `[6, 1, 4]` that's 10: from 1 to 4 is 3, from 4 to 6 is 2, and from 1 to 6 is 5.\n\nThis version works, but it's O(n²). Make it O(n log n).\n\n- The houses can be in any order. Leave the list as it is.\n- Several houses can be at the same distance from the start.\n- With 0 or 1 houses, the total is 0.\n\nStart on paper, with four houses in order. Write out all the pairs, and look at how often each house is added, and how often it's subtracted.",
    starter: `function totalDistance(houses: number[]): number {
  let total = 0
  for (let i = 0; i < houses.length; i++) {
    for (let j = i + 1; j < houses.length; j++) {
      total += Math.abs(houses[i] - houses[j])
    }
  }
  return total
}

console.log(totalDistance([6, 1, 4]))
`,
    solution: `function totalDistance(houses: number[]): number {
  const sorted = houses.toSorted((a, b) => a - b)
  let total = 0
  for (let i = 0; i < sorted.length; i++) {
    // Added once for every house before it, subtracted for every one after.
    const before = i
    const after = sorted.length - 1 - i
    total += sorted[i] * (before - after)
  }
  return total
}

console.log(totalDistance([6, 1, 4]))
`,
    checks: {
      tests: [
        {
          label: "Adds up the distance of every pair",
          code: `assert.equal(totalDistance([1, 4, 6]), 10)
assert.equal(totalDistance([2, 3, 5, 10]), 26)`,
        },
        {
          label: "Works in any order, and leaves the list as it is",
          code: `const houses = [100, 9, 20]
assert.equal(totalDistance(houses), 182)
assert.deepEqual(houses, [100, 9, 20])`,
        },
        {
          label: "Works with houses at the same place",
          code: `assert.equal(totalDistance([7, 7, 7]), 0)
assert.equal(totalDistance([5, 2, 5]), 6)`,
        },
        {
          label: "Returns 0 for 0 or 1 houses",
          code: `assert(totalDistance([]) === 0, "totalDistance([]) should be 0")
assert(totalDistance([8]) === 0, "totalDistance([8]) should be 0")`,
        },
        {
          label: "Is fast with 400,000 houses",
          code: `const houses = Array.from({ length: 400_000 }, (_, i) => (i % 2) * 3)
assert.equal(totalDistance(houses), 120_000_000_000)`,
        },
      ],
    },
  },
]
