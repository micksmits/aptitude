import type { Item } from "@/lib/roadmaps/types"

export const sorting: Item[] = [
  {
    kind: "lesson",
    slug: "who-goes-first",
    title: "Who goes first",
    steps: [
      {
        text: "This doesn't go from low to high. If you don't say how, `sort` turns everything into text first. And as a text, “100” comes before “30”, because 1 comes before 3.",
        code: `const ages = [9, 30, 100]
ages.sort()

console.log(ages)`,
        focus: [2],
        seconds: 11,
      },
      {
        text: "So you pass a compare function. It gets two values, and says who goes first. Below zero means `a`, above zero means `b`, and 0 means they're equal. For numbers, `a - b` does exactly that.",
        code: `const ages = [9, 30, 100]
ages.sort((a, b) => a - b)

console.log(ages)`,
        focus: [2],
        seconds: 12,
      },
      {
        text: "Turn it around, and you sort from high to low. `sort` itself knows nothing about ages. It only asks your function about two values at a time.",
        code: `const ages = [9, 30, 100]
ages.sort((a, b) => b - a)

console.log(ages)`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "`a > b` looks logical, but it only gives you true or false. That counts as 1 or 0, so you never say that `a` goes first. Here, nothing even moves. TypeScript warns you about it.",
        code: `const ages = [100, 9, 30]
// @ts-expect-error: a boolean isn't a number.
ages.sort((a, b) => a > b)

console.log(ages)`,
        focus: [3],
        seconds: 12,
      },
      {
        text: "`sort` changes the list itself. If someone else still needs the old order, use `toSorted`. It leaves the list alone and gives you a new one.",
        code: `const ages = [100, 9, 30]
const sorted = ages.toSorted((a, b) => a - b)

console.log(ages)
console.log(sorted)`,
        focus: [2, 4, 5],
        seconds: 10,
      },
      {
        text: "Text without a compare function goes by character code, and all capitals come before the small letters. `localeCompare` compares like a dictionary. It also gives a number below, above or equal to zero.",
        code: `const names = ["emma", "Zoë", "Bo"]

console.log(names.toSorted())
console.log(names.toSorted((a, b) => a.localeCompare(b)))`,
        focus: [3, 4],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-top-three",
    title: "The top three",
    assignment:
      "`topThree` should return the three highest scores, from high to low. For `[80, 200, 9, 100]`, that's `[200, 100, 80]`.\n\nRun it, and look at both lines that it prints. There is more than one thing wrong. Fix it, and make sure that the list you pass in stays as it was.\n\nIf there are fewer than three scores, return the ones there are.",
    starter: `const scores = [80, 200, 9, 100]
console.log("Top three:", topThree(scores))
console.log("Scores:   ", scores)

function topThree(scores: number[]): number[] {
  return scores.sort().slice(0, 3)
}
`,
    solution: `const scores = [80, 200, 9, 100]
console.log("Top three:", topThree(scores))
console.log("Scores:   ", scores)

function topThree(scores: number[]): number[] {
  return scores.toSorted((a, b) => b - a).slice(0, 3)
}
`,
    checks: {
      tests: [
        {
          label: "Finds the three highest scores",
          code: `assert.deepEqual(topThree([80, 200, 9, 100]), [200, 100, 80])
assert.deepEqual(topThree([1, 2, 3, 40, 5]), [40, 5, 3])`,
        },
        {
          label: "Leaves the original list alone",
          code: `const scores = [80, 200, 9, 100]
topThree(scores)
assert.deepEqual(scores, [80, 200, 9, 100])`,
        },
        {
          label: "Works with fewer than three scores",
          code: `assert.deepEqual(topThree([9, 10]), [10, 9])
assert.deepEqual(topThree([]), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "more-than-one-rule",
    title: "More than one rule",
    steps: [
      {
        text: "We sort people by city. Cas and Bo both live in Delft, so the compare function gives 0 for them. Who goes first now?",
        code: `const people = [
  { name: "Cas", city: "Delft", age: 30 },
  { name: "Ada", city: "Utrecht", age: 41 },
  { name: "Bo", city: "Delft", age: 52 },
]

people.sort((a, b) => a.city.localeCompare(b.city))
for (const p of people) console.log(p.city, p.name)`,
        focus: [2, 4, 7],
        seconds: 9,
      },
      {
        text: "Cas was before Bo, and still is. A sort that keeps equal values in the order they had is called stable. In JavaScript, `sort` is always stable. In some other languages, it isn't.",
        code: `const people = [
  { name: "Cas", city: "Delft", age: 30 },
  { name: "Ada", city: "Utrecht", age: 41 },
  { name: "Bo", city: "Delft", age: 52 },
]

people.sort((a, b) => a.city.localeCompare(b.city))
for (const p of people) console.log(p.city, p.name)`,
        focus: [2, 4, 7],
        seconds: 12,
      },
      {
        text: "That's useful. Sort by name first, and by city after that. Within a city, the names stay in order. The rule that matters most comes last.",
        code: `const people = [
  { name: "Cas", city: "Delft", age: 30 },
  { name: "Ada", city: "Utrecht", age: 41 },
  { name: "Bo", city: "Delft", age: 52 },
]

people.sort((a, b) => a.name.localeCompare(b.name))
people.sort((a, b) => a.city.localeCompare(b.city))
for (const p of people) console.log(p.city, p.name)`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "You can also do it in one go. If the cities are equal, the first part is 0. That counts as false, so `||` goes on to the names. Now the most important rule comes first.",
        code: `const people = [
  { name: "Cas", city: "Delft", age: 30 },
  { name: "Ada", city: "Utrecht", age: 41 },
  { name: "Bo", city: "Delft", age: 52 },
]

people.sort(
  (a, b) =>
    a.city.localeCompare(b.city) ||
    a.name.localeCompare(b.name)
)
for (const p of people) console.log(p.city, p.name)`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "Each rule can have its own direction. This is by city from A to Z, and within a city from old to young.",
        code: `const people = [
  { name: "Cas", city: "Delft", age: 30 },
  { name: "Ada", city: "Utrecht", age: 41 },
  { name: "Bo", city: "Delft", age: 52 },
]

people.sort(
  (a, b) =>
    a.city.localeCompare(b.city) ||
    b.age - a.age
)
for (const p of people) console.log(p.city, p.name, p.age)`,
        focus: [9, 10],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-ranking",
    title: "The ranking",
    assignment:
      "A quiz is over. Write `ranking`, which returns the names of the players, from first to last place:\n\n- The player with the most points wins.\n- With the same number of points, the one who needed fewer seconds goes first.\n- If that's equal too, sort by name from A to Z, with `localeCompare`.\n\nDon't change the list that you get.",
    starter: `type Player = { name: string; points: number; seconds: number }

const players: Player[] = [
  { name: "Ada", points: 8, seconds: 95 },
  { name: "Linus", points: 10, seconds: 120 },
  { name: "Grace", points: 8, seconds: 70 },
]
console.log(ranking(players)) // [ 'Linus', 'Grace', 'Ada' ]

function ranking(players: Player[]): string[] {
  throw new Error("todo")
}
`,
    solution: `type Player = { name: string; points: number; seconds: number }

const players: Player[] = [
  { name: "Ada", points: 8, seconds: 95 },
  { name: "Linus", points: 10, seconds: 120 },
  { name: "Grace", points: 8, seconds: 70 },
]
console.log(ranking(players)) // [ 'Linus', 'Grace', 'Ada' ]

function ranking(players: Player[]): string[] {
  return players
    .toSorted(
      (a, b) =>
        b.points - a.points ||
        a.seconds - b.seconds ||
        a.name.localeCompare(b.name)
    )
    .map((player) => player.name)
}
`,
    checks: {
      tests: [
        {
          label: "Puts the most points first",
          code: `const players = [["Ada", 9], ["Bo", 100], ["Cas", 20]]
  .map(([name, points]) => ({ name, points, seconds: 60 }))
assert.deepEqual(ranking(players), ["Bo", "Cas", "Ada"])`,
        },
        {
          label: "Then looks at the seconds",
          code: `const players = [["Ada", 8, 95], ["Linus", 10, 120], ["Grace", 8, 70], ["Bo", 8, 100]]
  .map(([name, points, seconds]) => ({ name, points, seconds }))
assert.deepEqual(ranking(players), ["Linus", "Grace", "Ada", "Bo"])`,
        },
        {
          label: "Then looks at the name",
          code: `const players = [["Zoë", 8, 70], ["emma", 8, 70], ["Bo", 8, 70], ["Ada", 7, 10]]
  .map(([name, points, seconds]) => ({ name, points, seconds }))
assert.deepEqual(ranking(players), ["Bo", "emma", "Zoë", "Ada"])`,
        },
        {
          label: "Leaves the original list alone",
          code: `const players = [["Ada", 1], ["Bo", 2]]
  .map(([name, points]) => ({ name, points, seconds: 60 }))
ranking(players)
assert.deepEqual(players.map((player) => player.name), ["Ada", "Bo"])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-largest-number",
    title: "The largest number",
    assignment:
      'You have a few cards, each with a number on it. You put them next to each other, so they become one long number. Write `largest`, which returns the largest number you can make, as a text.\n\n- With `[3, 30, 34]`, that\'s `"34330"`. Not `"34303"`, so 3 has to go before 30.\n- You have to use all the cards. There is always at least one, and the numbers are whole and 0 or more.\n- If there are only zeros, return `"0"`, and not `"000"`.\n\nThe highest number first doesn\'t work, and alphabetical order doesn\'t either. If you only have two cards, how do you decide which one goes first?',
    starter: `console.log(largest([3, 30, 34])) // 34330

function largest(cards: number[]): string {
  throw new Error("todo")
}
`,
    solution: `console.log(largest([3, 30, 34])) // 34330

function largest(cards: number[]): string {
  const number = cards
    .map(String)
    .toSorted((a, b) => Number(b + a) - Number(a + b))
    .join("")
  return number.startsWith("0") ? "0" : number
}
`,
    checks: {
      tests: [
        {
          label: "Puts the cards in the right order",
          code: `assert.equal(largest([3, 30, 34]), "34330")
assert.equal(largest([10, 2]), "210")
assert.equal(largest([3, 30, 34, 5, 9]), "9534330")`,
        },
        {
          label: "Works if one number starts with the other",
          code: `assert.equal(largest([121, 12]), "12121")
assert.equal(largest([12, 128]), "12812")
assert.equal(largest([8, 89, 87]), "89887")`,
        },
        {
          label: "Works with one card, and with a zero",
          code: `assert.equal(largest([7]), "7")
assert.equal(largest([0, 5, 10]), "5100")`,
        },
        {
          label: "Makes one zero out of only zeros",
          code: `assert.equal(largest([0, 0, 0]), "0")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "like-cards-in-your-hand",
    title: "Like cards in your hand",
    steps: [
      {
        text: "How does sorting work inside? You start with the way people sort cards in their hand. Everything on the left is already sorted. You take the next card, and look for its place.",
        code: `const cards = [5, 2, 4, 1]

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  console.log("sorted:", cards.slice(0, i), "next:", card)
}`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "Go back from there. As long as the card before it is higher, that one moves up a place. That leaves a gap, and our card goes in there.",
        code: `const cards = [5, 2, 4, 1]

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  let place = i
  while (place > 0 && cards[place - 1] > card) {
    cards[place] = cards[place - 1]
    place--
  }
  cards[place] = card
  console.log("place for", card, "is", place)
}`,
        focus: [5, 6, 7, 8, 10],
        seconds: 12,
      },
      {
        text: "After every round, one more card is in the sorted part. After the last one, all of them are. This is insertion sort.",
        code: `const cards = [5, 2, 4, 1]

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  let place = i
  while (place > 0 && cards[place - 1] > card) {
    cards[place] = cards[place - 1]
    place--
  }
  cards[place] = card
  console.log(cards)
}`,
        focus: [11],
        seconds: 9,
      },
      {
        text: "How much work is it? With 1000 cards in reverse, every card has to pass all the cards before it. That's 499,500 moves. For twice as many cards, it's four times as much: O(n²).",
        code: `const cards = Array.from({ length: 1000 }, (_, i) => 1000 - i)
let moves = 0

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  let place = i
  while (place > 0 && cards[place - 1] > card) {
    cards[place] = cards[place - 1]
    place--
    moves++
  }
  cards[place] = card
}
console.log(moves)`,
        focus: [1, 7, 10],
        seconds: 12,
      },
      {
        text: "But if only the first two cards are swapped, there's only one move. On a list that's almost sorted, insertion sort is close to O(n).",
        code: `const cards = Array.from({ length: 1000 }, (_, i) => i)
cards[0] = 1
cards[1] = 0
let moves = 0

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  let place = i
  while (place > 0 && cards[place - 1] > card) {
    cards[place] = cards[place - 1]
    place--
    moves++
  }
  cards[place] = card
}
console.log(moves)`,
        focus: [2, 3, 12],
        seconds: 10,
      },
      {
        text: "It's also fast for short lists, because it's so simple. That's why many built-in sorts use it for small pieces, also the one in Node. And `>` makes it stable: equal cards never pass each other.",
        code: `const cards = [5, 2, 4, 1]

for (let i = 1; i < cards.length; i++) {
  const card = cards[i]
  let place = i
  while (place > 0 && cards[place - 1] > card) {
    cards[place] = cards[place - 1]
    place--
  }
  cards[place] = card
}
console.log(cards)`,
        focus: [6],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-late-finish",
    title: "A late finish",
    assignment:
      "The results of a race are sorted by time, from fast to slow. Now one more runner finishes. Write `insert`, which puts the new result in the right place, **in the same list**. It doesn't return anything.\n\nIf someone else has exactly the same time, the new one goes after them.\n\nThe list is already sorted, so don't sort it again: the checks turn off `sort` on it. You need O(n) steps at most.",
    starter: `type Result = { name: string; seconds: number }

const results: Result[] = [
  { name: "Ada", seconds: 61 },
  { name: "Linus", seconds: 75 },
]
insert(results, { name: "Grace", seconds: 68 })
console.log(results.map((result) => result.name))

function insert(results: Result[], added: Result): void {
  throw new Error("todo")
}
`,
    solution: `type Result = { name: string; seconds: number }

const results: Result[] = [
  { name: "Ada", seconds: 61 },
  { name: "Linus", seconds: 75 },
]
insert(results, { name: "Grace", seconds: 68 })
console.log(results.map((result) => result.name))

function insert(results: Result[], added: Result): void {
  let place = results.length
  while (place > 0 && results[place - 1].seconds > added.seconds) {
    results[place] = results[place - 1]
    place--
  }
  results[place] = added
}
`,
    checks: {
      tests: [
        {
          label: "Puts the result in the right place",
          code: `const list = [["A", 61], ["B", 75], ["C", 90]].map(([name, seconds]) => ({ name, seconds }))
list.sort = () => assert.fail("The list is already sorted, so don't sort it again")
insert(list, { name: "New", seconds: 80 })
assert.equal(list.map((result) => result.name).join(" "), "A B New C")`,
        },
        {
          label: "Works at the start and at the end",
          code: `const list = [["A", 61], ["B", 75]].map(([name, seconds]) => ({ name, seconds }))
list.sort = () => assert.fail("The list is already sorted, so don't sort it again")
insert(list, { name: "Last", seconds: 100 })
insert(list, { name: "First", seconds: 9 })
assert.equal(list.map((result) => result.name).join(" "), "First A B Last")`,
        },
        {
          label: "Goes after someone with the same time",
          code: `const list = [["A", 61], ["B", 75], ["C", 75], ["D", 90]].map(([name, seconds]) => ({ name, seconds }))
list.sort = () => assert.fail("The list is already sorted, so don't sort it again")
insert(list, { name: "New", seconds: 75 })
assert.equal(list.map((result) => result.name).join(" "), "A B C New D")`,
        },
        {
          label: "Works with an empty list",
          code: `const list = []
insert(list, { name: "New", seconds: 75 })
assert.deepEqual(list, [{ name: "New", seconds: 75 }])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "split-and-merge",
    title: "Split and merge",
    steps: [
      {
        text: "Say you have two lists that are each sorted. Then the lowest value of all is at the front of one of them. Take the lowest of the two fronts, again and again, until one list is empty.",
        code: `function merge(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged
}

console.log(merge([2, 5], [1, 4, 8]))`,
        focus: [5, 6, 7],
        seconds: 12,
      },
      {
        text: "The 8 is missing. What's left in the other list is already sorted, and higher than everything before it. So it can go behind it in one go. Merging takes O(n).",
        code: `function merge(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}

console.log(merge([2, 5], [1, 4, 8]))`,
        focus: [9],
        seconds: 11,
      },
      {
        text: "How do you get two sorted halves? With recursion. Split the list, sort both halves the same way, and merge them. A list with one value is always sorted. This is merge sort.",
        code: `function merge(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}

function sort(list: number[]): number[] {
  if (list.length < 2) return list
  const mid = Math.floor(list.length / 2)
  return merge(sort(list.slice(0, mid)), sort(list.slice(mid)))
}

console.log(sort([5, 2, 4, 1]))`,
        focus: [12, 13, 14, 15],
        seconds: 12,
      },
      {
        text: "Let's print every merge. First pieces of 1 become pieces of 2, and those become one of 4. All the real work happens in `merge`.",
        code: `function merge(left: number[], right: number[]): number[] {
  console.log("merge", left, right)
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}

function sort(list: number[]): number[] {
  if (list.length < 2) return list
  const mid = Math.floor(list.length / 2)
  return merge(sort(list.slice(0, mid)), sort(list.slice(mid)))
}

console.log(sort([5, 2, 4, 1]))`,
        focus: [2, 16],
        seconds: 10,
      },
      {
        text: "You can halve n values about log₂ n times: 20 times for a million. On each of those levels, all values get merged once. So that's n times log n: O(n log n), whatever order the list was in.",
        code: `function merge(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}

function sort(list: number[]): number[] {
  if (list.length < 2) return list
  const mid = Math.floor(list.length / 2)
  return merge(sort(list.slice(0, mid)), sort(list.slice(mid)))
}

console.log(Math.log2(1_000_000))`,
        focus: [14, 15, 18],
        seconds: 12,
      },
      {
        text: "With `<=`, the left one goes first if two values are equal, so merge sort is stable. The price is memory: it needs new lists for all n values.",
        code: `function merge(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}

function sort(list: number[]): number[] {
  if (list.length < 2) return list
  const mid = Math.floor(list.length / 2)
  return merge(sort(list.slice(0, mid)), sort(list.slice(mid)))
}

console.log(sort([5, 2, 4, 1]))`,
        focus: [2, 6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "your-own-sort",
    title: "Your own sort",
    assignment:
      "Write `sorted`, your own version of `toSorted`. It gets a list of anything, and a compare function that works like you're used to: below zero if `a` goes first, above zero if `b` does, and 0 if they're equal.\n\n- Return a new list, and don't change the old one.\n- It has to be stable: equal values stay in the order they had.\n- One check sorts 50,000 values, and stops you after 3 million comparisons. Insertion sort needs over a billion.\n\nOf course you don't use the built-in `sort` or `toSorted`.",
    starter: `const words = ["pear", "fig", "banana", "kiwi"]
console.log(sorted(words, (a, b) => a.length - b.length))

function sorted<T>(list: T[], compare: (a: T, b: T) => number): T[] {
  throw new Error("todo")
}
`,
    solution: `const words = ["pear", "fig", "banana", "kiwi"]
console.log(sorted(words, (a, b) => a.length - b.length))

function sorted<T>(list: T[], compare: (a: T, b: T) => number): T[] {
  if (list.length < 2) return [...list]
  const half = Math.floor(list.length / 2)
  const left = sorted(list.slice(0, half), compare)
  const right = sorted(list.slice(half), compare)

  const merged: T[] = []
  let l = 0
  let r = 0
  while (l < left.length && r < right.length) {
    if (compare(left[l], right[r]) <= 0) merged.push(left[l++])
    else merged.push(right[r++])
  }
  return merged.concat(left.slice(l), right.slice(r))
}
`,
    checks: {
      tests: [
        {
          label: "Uses the compare function",
          code: `assert.deepEqual(sorted([5, 2, 40, 1, 2], (a, b) => a - b), [1, 2, 2, 5, 40])
assert.deepEqual(sorted([5, 2, 40, 1, 2], (a, b) => b - a), [40, 5, 2, 2, 1])
assert.deepEqual(sorted(["b", "a"], (a, b) => a.localeCompare(b)), ["a", "b"])`,
        },
        {
          label: "Works with an empty list, and with one value",
          code: `assert.deepEqual(sorted([], (a, b) => a - b), [])
assert.deepEqual(sorted([3], (a, b) => a - b), [3])`,
        },
        {
          label: "Returns a new list, and leaves the old one alone",
          code: `const list = [3, 1, 2]
sorted(list, (a, b) => a - b)
assert.deepEqual(list, [3, 1, 2])
const one = [3]
assert(sorted(one, (a, b) => a - b) !== one, "This is the same list, not a new one")`,
        },
        {
          label: "Keeps equal values in the same order",
          code: `const words = ["pear", "fig", "banana", "kiwi", "nut", "plum", "yam"]
assert.deepEqual(
  sorted(words, (a, b) => a.length - b.length),
  ["fig", "nut", "yam", "pear", "kiwi", "plum", "banana"]
)`,
        },
        {
          label: "Sorts 50,000 values with few comparisons",
          code: `for (const next of [(i) => (i * 7919) % 50_000, (i) => 50_000 - i, (i) => i]) {
  const list = Array.from({ length: 50_000 }, (_, i) => next(i))
  let comparisons = 0
  const result = sorted(list, (a, b) => {
    if (++comparisons > 3_000_000) throw new Error("This takes more than 3 million comparisons")
    return a - b
  })
  assert.equal(result.length, 50_000)
  assert(result.every((value, i) => i === 0 || result[i - 1] <= value), "The list isn't sorted")
}`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "around-a-pivot",
    title: "Around a pivot",
    steps: [
      {
        text: "Quicksort works in the list itself. Choose one value: the pivot. Here it's the last one, 5. Every lower value gets swapped to the front, and `edge` is where the next one goes.",
        code: `function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    if (list[i] < pivot) swap(list, i, edge++)
  }
}

const list = [6, 2, 9, 1, 5]
sort(list)
console.log(list)`,
        focus: [6, 7, 8, 9],
        seconds: 12,
      },
      {
        text: "Then the pivot itself trades places with the value at `edge`. Everything on its left is lower, and nothing on its right is. So the pivot is already where it belongs.",
        code: `function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    if (list[i] < pivot) swap(list, i, edge++)
  }
  swap(list, edge, to)
}

const list = [6, 2, 9, 1, 5]
sort(list)
console.log(list)`,
        focus: [11],
        seconds: 12,
      },
      {
        text: "Now do the same with the part on the left and the part on the right, until there's nothing left to split. You don't have to merge: everything is already in the right part.",
        code: `function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  if (from >= to) return
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    if (list[i] < pivot) swap(list, i, edge++)
  }
  swap(list, edge, to)
  sort(list, from, edge - 1)
  sort(list, edge + 1, to)
}

const list = [6, 2, 9, 1, 5]
sort(list)
console.log(list)`,
        focus: [6, 13, 14],
        seconds: 12,
      },
      {
        text: "If the pivot ends up around the middle, the parts halve each time, just like in merge sort. For 1000 values in a mixed order, we count about 11,000 comparisons: O(n log n).",
        code: `let count = 0

function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  if (from >= to) return
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    count++
    if (list[i] < pivot) swap(list, i, edge++)
  }
  swap(list, edge, to)
  sort(list, from, edge - 1)
  sort(list, edge + 1, to)
}

sort(Array.from({ length: 1000 }, (_, i) => (i * 387) % 1000))
console.log(count)`,
        focus: [12, 20, 21],
        seconds: 12,
      },
      {
        text: "But if the list is already sorted, the last value is always the highest. Then one part is empty, and the other only one shorter. That's 499,500 comparisons: O(n²), and 1000 calls deep.",
        code: `let count = 0

function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  if (from >= to) return
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    count++
    if (list[i] < pivot) swap(list, i, edge++)
  }
  swap(list, edge, to)
  sort(list, from, edge - 1)
  sort(list, edge + 1, to)
}

sort(Array.from({ length: 1000 }, (_, i) => i))
console.log(count)`,
        focus: [9, 20],
        seconds: 12,
      },
      {
        text: "So take a value from the middle as the pivot, or a random one. Then bad luck is very rare. Many equal values are still a problem here: with only fives, one part is always empty.",
        code: `let count = 0

function swap(list: number[], a: number, b: number) {
  [list[a], list[b]] = [list[b], list[a]]
}

function sort(list: number[], from = 0, to = list.length - 1) {
  if (from >= to) return
  swap(list, Math.floor((from + to) / 2), to)
  const pivot = list[to]
  let edge = from
  for (let i = from; i < to; i++) {
    count++
    if (list[i] < pivot) swap(list, i, edge++)
  }
  swap(list, edge, to)
  sort(list, from, edge - 1)
  sort(list, edge + 1, to)
}

sort(Array.from({ length: 1000 }, (_, i) => i))
console.log(count)`,
        focus: [9, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "three-piles",
    title: "Three piles",
    assignment:
      "Parcels come by on a belt, and you want them in three piles. Write `threePiles(weights, limit)`. It moves the weights around **in the same list**: first everything below the limit, then everything that is exactly the limit, and then everything above it.\n\nFor `[7, 3, 9, 5, 1, 5]` and limit 5, a good answer is `[3, 1, 5, 5, 9, 7]`. Within the first and the last pile, the order doesn't matter. The function returns nothing.\n\n- The limit doesn't have to be in the list, and a pile can be empty.\n- Sorting is more work than you need, so the checks turn it off. Go through the list once, and don't make a second list.\n\nSplitting in two piles is what the loop in quicksort does. With three, you need to keep track of a place at the end, too.",
    starter: `const weights = [7, 3, 9, 5, 1, 5]
threePiles(weights, 5)
console.log(weights)

function threePiles(weights: number[], limit: number): void {
  throw new Error("todo")
}
`,
    solution: `const weights = [7, 3, 9, 5, 1, 5]
threePiles(weights, 5)
console.log(weights)

function threePiles(weights: number[], limit: number): void {
  let low = 0
  let high = weights.length - 1
  let i = 0
  while (i <= high) {
    const weight = weights[i]
    if (weight < limit) {
      weights[i++] = weights[low]
      weights[low++] = weight
    } else if (weight > limit) {
      // The one we get back is new, so look at this place again.
      weights[i] = weights[high]
      weights[high--] = weight
    } else {
      i++
    }
  }
}
`,
    checks: {
      tests: [
        {
          label: "Makes three piles",
          code: `const check = (start, limit) => {
  const list = [...start]
  list.sort = () => assert.fail("Do it without sorting")
  threePiles(list, limit)
  const got = [...list]
  const pile = (weight) => Math.sign(weight - limit)
  assert(
    got.every((weight, i) => i === 0 || pile(got[i - 1]) <= pile(weight)),
    "These aren't three piles for limit " + limit + ": " + got.join(" ")
  )
  assert.deepEqual(got.sort((a, b) => a - b), [...start].sort((a, b) => a - b))
}
check([7, 3, 9, 5, 1, 5], 5)
check([5, 9, 9, 1, 1, 5, 9, 1], 5)
check([9, 8, 7, 6, 5, 4, 3, 2, 1], 5)`,
        },
        {
          label: "Works for every order of a small list",
          code: `for (let code = 0; code < 3 ** 6; code++) {
  const start = Array.from({ length: 6 }, (_, i) => Math.floor(code / 3 ** i) % 3)
  const list = [...start]
  threePiles(list, 1)
  assert.equal(
    list.join(" "),
    [...start].sort().join(" "),
    start.join(" ") + " with limit 1 became " + list.join(" ")
  )
}`,
        },
        {
          label: "Works if a pile is empty",
          code: `const piles = (list, limit) => {
  threePiles(list, limit)
  return list
}
assert.deepEqual(piles([], 5), [])
assert.deepEqual(piles([5, 5], 5), [5, 5])
assert.deepEqual(piles([8, 2], 5), [2, 8])
assert.deepEqual(piles([9, 7], 5).toSorted(), [7, 9])
assert.deepEqual(piles([3, 1], 5).toSorted(), [1, 3])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-limit-of-comparing",
    title: "The limit of comparing",
    steps: [
      {
        text: "Can a sort be faster than n log n? Three cards can lie in 6 different orders. You don't know which one you have, and the only thing you can do is compare two cards.",
        code: `function orders(n: number): number {
  let total = 1
  for (let i = 2; i <= n; i++) total *= i
  return total
}

console.log(orders(3))`,
        focus: [1, 2, 3, 4],
        seconds: 11,
      },
      {
        text: "A comparison has two outcomes, so it splits the possible orders in two groups. In the worst case, you're left with the larger one, which has at least half. From 6 you go to 3, 2 and 1.",
        code: `function orders(n: number): number {
  let total = 1
  for (let i = 2; i <= n; i++) total *= i
  return total
}

const needed = (n: number) => Math.ceil(Math.log2(orders(n)))
console.log(orders(3), "orders,", needed(3), "comparisons")`,
        focus: [7],
        seconds: 12,
      },
      {
        text: "`log2` counts how often you have to halve. With 10 cards, there are over 3.6 million orders. So no method can always do it in fewer than 22 comparisons, however smart it is.",
        code: `function orders(n: number): number {
  let total = 1
  for (let i = 2; i <= n; i++) total *= i
  return total
}

const needed = (n: number) => Math.ceil(Math.log2(orders(n)))
for (const n of [3, 10]) {
  console.log(n, orders(n), needed(n))
}`,
        focus: [7, 8, 9, 10],
        seconds: 12,
      },
      {
        text: "Put it next to n log n, and you see that they grow in the same way. So merge sort can't be beaten by more than a constant factor, at least if all you do is compare.",
        code: `function orders(n: number): number {
  let total = 1
  for (let i = 2; i <= n; i++) total *= i
  return total
}

const needed = (n: number) => Math.ceil(Math.log2(orders(n)))
for (const n of [10, 50, 100, 150]) {
  console.log(n, needed(n), Math.round(n * Math.log2(n)))
}`,
        focus: [8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "lesson",
    slug: "counting-instead",
    title: "Counting instead",
    steps: [
      {
        text: "Sometimes you know more about the values. These are throws with a die, so they're always 1 to 6. Then you don't have to compare them. Make a counter for each possible value.",
        code: `const throws = [3, 1, 6, 3, 2, 1]
const counts: number[] = Array(7).fill(0)

console.log(counts)`,
        focus: [1, 2],
        seconds: 11,
      },
      {
        text: "Go through the list once, and count. The value itself is the index, so there's nothing to search. Index 0 stays empty here.",
        code: `const throws = [3, 1, 6, 3, 2, 1]
const counts: number[] = Array(7).fill(0)

for (const value of throws) counts[value]++
console.log(counts)`,
        focus: [4],
        seconds: 9,
      },
      {
        text: "Two ones, one two, two threes, and one six. Write that down from low to high, and the list is sorted. This is counting sort.",
        code: `const throws = [3, 1, 6, 3, 2, 1]
const counts: number[] = Array(7).fill(0)

for (const value of throws) counts[value]++

const sorted: number[] = []
for (const [value, count] of counts.entries()) {
  for (let i = 0; i < count; i++) sorted.push(value)
}
console.log(sorted)`,
        focus: [6, 7, 8, 9],
        seconds: 10,
      },
      {
        text: "With n values and k possible ones, it takes O(n + k). No comparison anywhere, so the limit of n log n doesn't apply. For a million throws, that's a lot less work.",
        code: `const throws = [3, 1, 6, 3, 2, 1]
const counts: number[] = Array(7).fill(0)

for (const value of throws) counts[value]++

const sorted: number[] = []
for (const [value, count] of counts.entries()) {
  for (let i = 0; i < count; i++) sorted.push(value)
}
console.log(sorted)`,
        focus: [2, 4, 7, 8],
        seconds: 11,
      },
      {
        text: "But k has to be small. For six prices in cents up to 10,000, you'd go through 10,001 counters to sort six values. For phone numbers, it would be billions of them.",
        code: `const prices = [399, 1250, 9999, 399, 50, 10_000]
const counts: number[] = Array(10_001).fill(0)

for (const value of prices) counts[value]++

const sorted: number[] = []
for (const [value, count] of counts.entries()) {
  for (let i = 0; i < count; i++) sorted.push(value)
}
console.log(sorted, counts.length)`,
        focus: [1, 2, 7],
        seconds: 11,
      },
      {
        text: "Also notice that the sorted list has new values. We never moved the old ones, we only counted them. For numbers that's fine, but if they belong to something, you need more than a count.",
        code: `const throws = [3, 1, 6, 3, 2, 1]
const counts: number[] = Array(7).fill(0)

for (const value of throws) counts[value]++

const sorted: number[] = []
for (const [value, count] of counts.entries()) {
  for (let i = 0; i < count; i++) sorted.push(value)
}
console.log(sorted)`,
        focus: [4, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "all-the-exams",
    title: "All the exams",
    assignment:
      "A whole country took the same exam. Every grade is a whole number from 0 to 100. Write `byGrade`, which returns a new list with the students from the lowest to the highest grade.\n\n- Students with the same grade stay in the order they had.\n- Return the same student objects, not copies.\n- It has to be O(n). One check has 100,000 students, and stops you if you read a `grade` more than 1 million times. A sort that compares grades reads them over 2 million times.",
    starter: `type Student = { name: string; grade: number }

const students: Student[] = [
  { name: "Ada", grade: 90 },
  { name: "Linus", grade: 70 },
  { name: "Grace", grade: 90 },
  { name: "Alan", grade: 8 },
]
console.log(byGrade(students).map((student) => student.name))

function byGrade(students: Student[]): Student[] {
  throw new Error("todo")
}
`,
    solution: `type Student = { name: string; grade: number }

const students: Student[] = [
  { name: "Ada", grade: 90 },
  { name: "Linus", grade: 70 },
  { name: "Grace", grade: 90 },
  { name: "Alan", grade: 8 },
]
console.log(byGrade(students).map((student) => student.name))

function byGrade(students: Student[]): Student[] {
  // One list for each possible grade.
  const piles: Student[][] = Array.from({ length: 101 }, () => [])
  for (const student of students) piles[student.grade].push(student)
  return piles.flat()
}
`,
    checks: {
      tests: [
        {
          label: "Sorts from the lowest to the highest grade",
          code: `const students = [90, 70, 8, 100, 0].map((grade) => ({ name: "Student " + grade, grade }))
assert.deepEqual(byGrade(students).map((student) => student.grade), [0, 8, 70, 90, 100])`,
        },
        {
          label: "Keeps the order if grades are equal",
          code: `const students = [["Zed", 90], ["Linus", 70], ["Ada", 90], ["Bo", 70], ["Max", 90]]
  .map(([name, grade]) => ({ name, grade }))
assert.deepEqual(
  byGrade(students).map((student) => student.name),
  ["Linus", "Bo", "Zed", "Ada", "Max"]
)`,
        },
        {
          label: "Returns the same students in a new list",
          code: `const students = [{ name: "Ada", grade: 9 }, { name: "Bo", grade: 5 }]
const result = byGrade(students)
assert(result[0] === students[1] && result[1] === students[0], "These aren't the same objects")
assert.equal(students[0].name, "Ada", "The original list changed")
assert.deepEqual(byGrade([]), [])`,
        },
        {
          label: "Sorts 100,000 students in O(n)",
          code: `let reads = 0
class Student {
  constructor(i) { this.name = "Student " + i; this.secret = (i * 7919) % 101 }
  get grade() {
    if (++reads > 1_000_000) throw new Error("This reads a grade more than 1 million times")
    return this.secret
  }
}
const result = byGrade(Array.from({ length: 100_000 }, (_, i) => new Student(i)))
assert.equal(result.length, 100_000)
assert(result.every((student, i) => i === 0 || result[i - 1].secret <= student.secret), "The list isn't sorted")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "just-one-place",
    title: "Just one place",
    assignment:
      "In a game with hundreds of thousands of players, you want to know which score is in place 10. Write `scoreAt(scores, place)`. Place 1 is the highest score.\n\n- Equal scores each get their own place. In `[7, 9, 7, 5]`, place 2 and place 3 are both 7.\n- `place` always exists, and the list may not change.\n\nYou could sort everything, but that's more work than you need. One time around a pivot tells you how many scores are higher. So you know in which part to look, and you can forget about the rest. If the parts halve each time, that's n + n/2 + n/4 + …, which is less than 2n. This is called quickselect.\n\nThe checks turn off sorting. The scores can already be sorted, and there can be very many equal ones, so choose your pivot well and think about what happens to equal scores.",
    starter: `console.log(scoreAt([7, 9, 7, 5], 1)) // 9
console.log(scoreAt([7, 9, 7, 5], 3)) // 7

function scoreAt(scores: number[], place: number): number {
  throw new Error("todo")
}
`,
    solution: `console.log(scoreAt([7, 9, 7, 5], 1)) // 9
console.log(scoreAt([7, 9, 7, 5], 3)) // 7

function scoreAt(scores: number[], place: number): number {
  const pivot = scores[Math.floor(scores.length / 2)]
  const higher = scores.filter((score) => score > pivot)
  const lower = scores.filter((score) => score < pivot)
  const equal = scores.length - higher.length - lower.length

  if (place <= higher.length) return scoreAt(higher, place)
  if (place <= higher.length + equal) return pivot
  return scoreAt(lower, place - higher.length - equal)
}
`,
    checks: {
      tests: [
        {
          label: "Finds every place in a small list",
          code: `const places = [1, 2, 3, 4, 5].map((place) => scoreAt([30, 100, 5, 72, 41], place))
assert.deepEqual(places, [100, 72, 41, 30, 5])
assert.equal(scoreAt([3], 1), 3)`,
        },
        {
          label: "Gives equal scores their own place",
          code: `const places = [1, 2, 3, 4].map((place) => scoreAt([7, 9, 7, 5], place))
assert.deepEqual(places, [9, 7, 7, 5])
assert.equal(scoreAt([4, 4, 4], 3), 4)`,
        },
        {
          label: "Leaves the list alone",
          code: `const scores = [30, 100, 5, 72, 41]
scoreAt(scores, 2)
assert.deepEqual(scores, [30, 100, 5, 72, 41])`,
        },
        {
          label: "Works without sorting",
          code: `const { sort, toSorted } = Array.prototype
const off = () => { throw new Error("Do it without sorting") }
let score
try {
  Array.prototype.sort = off
  Array.prototype.toSorted = off
  score = scoreAt([30, 100, 5, 72, 41], 2)
} finally {
  Array.prototype.sort = sort
  Array.prototype.toSorted = toSorted
}
assert.equal(score, 72)`,
        },
        {
          label: "Stays fast with 400,000 scores, sorted or equal",
          code: `const rising = Array.from({ length: 400_000 }, (_, i) => i)
assert.equal(scoreAt(rising, 1), 399_999)
assert.equal(scoreAt(rising, 400_000), 0)
assert.equal(scoreAt(rising.toReversed(), 200_000), 200_000)
assert.equal(scoreAt(Array(400_000).fill(5), 200_000), 5)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "a-different-taste",
    title: "A different taste",
    assignment:
      'The last one, and the hardest. Two people each put the same films in order, from best to worst. How much do they disagree? Write `disagreements`, which counts the pairs of films that they put in a different order.\n\nSay I have `["Up", "Jaws", "Alien"]`, and you have `["Alien", "Up", "Jaws"]`. We agree about Up and Jaws. But I prefer Up to Alien, and also Jaws to Alien, and you don\'t. So the answer is 2.\n\n- Both lists have the same films, and each film is in them once.\n- With the same order it\'s 0, and also with no films at all.\n- Checking all pairs is too slow. There can be 400,000 films, and that\'s 80 billion pairs. It has to be O(n log n).\n\nIt helps to give each film a number first, so that one of the lists becomes 0, 1, 2, and so on. Then ask yourself what is wrong with the other list. And remember merge sort: at the moment it takes a value from the right half, what do you know about everything that\'s still in the left half?',
    starter: `const mine = ["Up", "Jaws", "Alien"]
const yours = ["Alien", "Up", "Jaws"]
console.log(disagreements(mine, yours)) // 2

function disagreements(mine: string[], yours: string[]): number {
  throw new Error("todo")
}
`,
    solution: `const mine = ["Up", "Jaws", "Alien"]
const yours = ["Alien", "Up", "Jaws"]
console.log(disagreements(mine, yours)) // 2

function disagreements(mine: string[], yours: string[]): number {
  const places = new Map(mine.map((film, place) => [film, place]))
  return sortAndCount(yours.map((film) => places.get(film)!)).count
}

/** Counts the pairs with the higher number in front, while sorting. */
function sortAndCount(list: number[]): { sorted: number[]; count: number } {
  if (list.length < 2) return { sorted: list, count: 0 }
  const half = Math.floor(list.length / 2)
  const left = sortAndCount(list.slice(0, half))
  const right = sortAndCount(list.slice(half))

  const sorted: number[] = []
  let count = left.count + right.count
  let l = 0
  let r = 0
  while (l < left.sorted.length && r < right.sorted.length) {
    if (left.sorted[l] < right.sorted[r]) {
      sorted.push(left.sorted[l++])
    } else {
      // It passes everything that is still waiting on the left.
      sorted.push(right.sorted[r++])
      count += left.sorted.length - l
    }
  }
  return {
    sorted: sorted.concat(left.sorted.slice(l), right.sorted.slice(r)),
    count,
  }
}
`,
    checks: {
      tests: [
        {
          label: "Counts the pairs in a different order",
          code: `assert.equal(disagreements(["Up", "Jaws", "Alien"], ["Alien", "Up", "Jaws"]), 2)
assert.equal(disagreements([..."ABCDE"], [..."BADCE"]), 2)
assert.equal(disagreements([..."ABCDEF"], [..."DFAECB"]), 10)`,
        },
        {
          label: "Finds nothing if the order is the same",
          code: `assert.equal(disagreements([..."ZXY"], [..."ZXY"]), 0)
assert.equal(disagreements(["Up"], ["Up"]), 0)
assert.equal(disagreements([], []), 0)`,
        },
        {
          label: "Counts all pairs if the order is reversed",
          code: `assert.equal(disagreements([..."MADE"], [..."EDAM"]), 6)`,
        },
        {
          label: "Leaves both lists alone",
          code: `const mine = [..."MADE"]
const yours = [..."EDAM"]
disagreements(mine, yours)
assert.equal(mine.join("") + yours.join(""), "MADEEDAM")`,
        },
        {
          label: "Stays fast with 400,000 films",
          code: `const mine = Array.from({ length: 400_000 }, (_, i) => "Film " + i)
assert.equal(disagreements(mine, mine.toReversed()), 79_999_800_000)`,
        },
      ],
    },
  },
]
