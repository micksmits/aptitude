import type { Item } from "@/lib/roadmaps/types"

export const hashMaps: Item[] = [
  {
    kind: "lesson",
    slug: "finding-things-right-away",
    title: "Finding things right away",
    steps: [
      {
        text: "Is Grace on the guest list? `includes` starts at the front and looks at every name, until it finds her. For a list that's O(n).",
        code: `const guests = ["Ada", "Linus", "Grace"]

console.log(guests.includes("Grace"))`,
        focus: [1, 3],
        seconds: 9,
      },
      {
        text: "A `Set` holds every value only once, and `has` finds it right away. It doesn't matter if there are 3 guests or 3 million: this is O(1). You'll see how that's possible later in this topic.",
        code: `const guests = new Set(["Ada", "Linus", "Grace"])

console.log(guests.has("Grace"))`,
        focus: [1, 3],
        seconds: 12,
      },
      {
        text: "`add` and `delete` are O(1) too. Adding someone who's already in it changes nothing.",
        code: `const guests = new Set(["Ada", "Linus", "Grace"])

guests.add("Alan")
guests.add("Ada")
guests.delete("Linus")
console.log(guests.has("Grace"), guests.size)`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "A `Map` also remembers something for each key. Here the name is the key, and the table is the value. Other languages call this a hash map or a dictionary.",
        code: `const tables = new Map([
  ["Ada", 4],
  ["Linus", 2],
  ["Grace", 4],
])

console.log(tables.get("Grace"))`,
        focus: [1, 2, 3, 4, 5, 7],
        seconds: 11,
      },
      {
        text: "`set` adds a key, or replaces its value. If a key isn't there, `get` returns `undefined`.",
        code: `const tables = new Map([
  ["Ada", 4],
  ["Linus", 2],
  ["Grace", 4],
])

tables.set("Linus", 7)
console.log(tables.get("Linus"), tables.get("Alan"))`,
        focus: [7, 8],
        seconds: 9,
      },
      {
        text: "Making a `Set` or `Map` from a list is O(n), because every value has to go in. So it's worth it if you look things up many times. Make it once, before the loop.",
        code: `const tables = new Map([
  ["Ada", 4],
  ["Linus", 2],
  ["Grace", 4],
])

for (const name of ["Ada", "Alan", "Grace"]) {
  console.log(name, tables.get(name) ?? "no table")
}`,
        focus: [1, 7, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "not-on-the-list",
    title: "Not on the list",
    assignment:
      "`notInvited` returns everyone who came to the party without being invited, in the order they arrived. It works, but with 200,000 guests the queue doesn't move at all.\n\nFind out what is slow, and make the function O(n).\n\n- If two people without an invitation have the same name, both stay in the result.\n- An invited name can also arrive more than once.",
    starter: `function notInvited(arrived: string[], invited: string[]): string[] {
  const result: string[] = []
  for (const name of arrived) {
    if (!invited.includes(name)) result.push(name)
  }
  return result
}

console.log(notInvited(["Bob", "Ada", "Eve"], ["Ada", "Linus"]))
`,
    solution: `function notInvited(arrived: string[], invited: string[]): string[] {
  const list = new Set(invited)
  const result: string[] = []
  for (const name of arrived) {
    if (!list.has(name)) result.push(name)
  }
  return result
}

console.log(notInvited(["Bob", "Ada", "Eve"], ["Ada", "Linus"]))
`,
    checks: {
      tests: [
        {
          label: "Returns who wasn't invited, in order",
          code: `assert.deepEqual(notInvited(["Bob", "Ada", "Eve"], ["Ada", "Linus"]), ["Bob", "Eve"])
assert.deepEqual(notInvited(["Eve", "Bob"], []), ["Eve", "Bob"])`,
        },
        {
          label: "Keeps people with the same name",
          code: `assert.deepEqual(notInvited(["Bob", "Ada", "Bob", "Ada"], ["Ada"]), ["Bob", "Bob"])`,
        },
        {
          label: "Returns an empty list if everyone was invited",
          code: `assert.deepEqual(notInvited(["Ada"], ["Linus", "Ada"]), [])
assert.deepEqual(notInvited([], ["Ada"]), [])`,
        },
        {
          label: "Is fast with 200,000 guests",
          code: `const arrived = Array.from({ length: 200_000 }, (_, i) => "Guest " + (i + 100_000))
const invited = Array.from({ length: 200_000 }, (_, i) => "Guest " + i)
assert.equal(notInvited(arrived, invited).length, 100_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "counting-and-grouping",
    title: "Counting and grouping",
    steps: [
      {
        text: "How many of these words start with each letter? The letter is the key, and the count is the value. If the letter is new, `get` returns `undefined`, so we start at 0.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const counts = new Map<string, number>()
for (const word of words) {
  const letter = word[0]
  counts.set(letter, (counts.get(letter) ?? 0) + 1)
}
console.log(counts)`,
        focus: [3, 5, 6],
        seconds: 13,
      },
      {
        text: "One time through the list is enough, so it's O(n). Without a `Map`, you'd go through all words again for every letter.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const counts = new Map<string, number>()
for (const word of words) {
  const letter = word[0]
  counts.set(letter, (counts.get(letter) ?? 0) + 1)
}
console.log(counts)`,
        focus: [4, 5, 6],
        seconds: 9,
      },
      {
        text: "To keep the words themselves, make the value a list. If there's no list for this letter yet, we first put an empty one in.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const groups = new Map<string, string[]>()
for (const word of words) {
  const letter = word[0]
  if (!groups.has(letter)) groups.set(letter, [])
}
console.log(groups)`,
        focus: [3, 6],
        seconds: 10,
      },
      {
        text: "Then we get the list and add the word to it. You don't have to put it back: the `Map` holds a reference to the same list. TypeScript can't know that it's there, so we add a `!`.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const groups = new Map<string, string[]>()
for (const word of words) {
  const letter = word[0]
  if (!groups.has(letter)) groups.set(letter, [])
  groups.get(letter)!.push(word)
}
console.log(groups)`,
        focus: [7],
        seconds: 13,
      },
      {
        text: "`keys` and `values` give you what's in it, in the order in which the keys were added. So the group of the first word comes first.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const groups = new Map<string, string[]>()
for (const word of words) {
  const letter = word[0]
  if (!groups.has(letter)) groups.set(letter, [])
  groups.get(letter)!.push(word)
}
console.log([...groups.keys()])
console.log([...groups.values()])`,
        focus: [9, 10],
        seconds: 10,
      },
      {
        text: "The hard part is choosing the key. Everything with the same key ends up together. If you group by length instead, only that one line changes, and the type of the key.",
        code: `const words = ["pear", "plum", "apple", "peach", "apricot"]

const groups = new Map<number, string[]>()
for (const word of words) {
  const length = word.length
  if (!groups.has(length)) groups.set(length, [])
  groups.get(length)!.push(word)
}
console.log([...groups.keys()])
console.log([...groups.values()])`,
        focus: [3, 5],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-odd-sock",
    title: "The odd sock",
    assignment:
      'Every sock has a code, and only socks with the same code belong together. Write `firstSingle`, which returns the **place** of the first sock whose code is in the list exactly once.\n\nFor `["red", "blue", "red", "green"]` that\'s 1. Green is on its own too, but blue comes first.\n\n- If there\'s no such sock, return -1.\n- A code can be in the list three times or more. Those socks aren\'t single.\n- It has to be O(n).',
    starter: `function firstSingle(socks: string[]): number {
  throw new Error("todo")
}

console.log(firstSingle(["red", "blue", "red", "green"]))
`,
    solution: `function firstSingle(socks: string[]): number {
  const counts = new Map<string, number>()
  for (const sock of socks) {
    counts.set(sock, (counts.get(sock) ?? 0) + 1)
  }
  for (let i = 0; i < socks.length; i++) {
    if (counts.get(socks[i]) === 1) return i
  }
  return -1
}

console.log(firstSingle(["red", "blue", "red", "green"]))
`,
    checks: {
      tests: [
        {
          label: "Finds the first single sock",
          code: `assert.equal(firstSingle(["red", "blue", "red", "green"]), 1)
assert.equal(firstSingle(["red", "blue"]), 0)`,
        },
        {
          label: "Knows that three socks aren't single",
          code: `assert.equal(firstSingle(["red", "red", "red", "blue"]), 3)`,
        },
        {
          label: "Returns -1 if there is none",
          code: `assert.equal(firstSingle(["red", "blue", "blue", "red"]), -1)
assert.equal(firstSingle([]), -1)`,
        },
        {
          label: "Is fast with 400,000 socks",
          code: `const socks = Array.from({ length: 400_000 }, (_, i) => "sock " + (i % 200_000))
socks.push("single")
assert.equal(firstSingle(socks), 400_000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-same-letters",
    title: "The same letters",
    assignment:
      'Two words are anagrams if they have exactly the same letters, in another order. Like "listen" and "silent". Write `groupAnagrams`, which puts all words that are anagrams of each other in one group.\n\nFor `["dog", "listen", "god", "silent", "cat"]` it returns:\n\n```\n[["dog", "god"], ["listen", "silent"], ["cat"]]\n```\n\n- The groups are in the order of their first word, and the words in a group keep their order.\n- How often a letter is used matters: "too" and "to" don\'t belong together.\n- If a word is in the list twice, it\'s in the group twice.\n- Comparing every word with every other is too slow.',
    starter: `function groupAnagrams(words: string[]): string[][] {
  throw new Error("todo")
}

console.log(groupAnagrams(["dog", "listen", "god", "silent", "cat"]))
`,
    solution: `function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>()
  for (const word of words) {
    // Anagrams are the same once their letters are in order.
    const key = [...word].sort().join("")
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(word)
  }
  return [...groups.values()]
}

console.log(groupAnagrams(["dog", "listen", "god", "silent", "cat"]))
`,
    checks: {
      tests: [
        {
          label: "Groups the anagrams, in order",
          code: `assert.deepEqual(groupAnagrams(["dog", "listen", "god", "silent", "cat"]), [
  ["dog", "god"],
  ["listen", "silent"],
  ["cat"],
])`,
        },
        {
          label: "Looks at how often a letter is used",
          code: `assert.deepEqual(groupAnagrams(["too", "to", "oot"]), [["too", "oot"], ["to"]])
assert.deepEqual(groupAnagrams(["aab", "abb"]), [["aab"], ["abb"]])`,
        },
        {
          label: "Doesn't mix up letters that add up to the same",
          code: `assert.deepEqual(groupAnagrams(["ad", "bc"]), [["ad"], ["bc"]])`,
        },
        {
          label: "Works with double words, and without words",
          code: `assert.deepEqual(groupAnagrams(["tea", "tea"]), [["tea", "tea"]])
assert.deepEqual(groupAnagrams([]), [])`,
        },
        {
          label: "Is fast with 200,000 words",
          code: `const words: string[] = []
for (let i = 0; i < 100_000; i++) {
  const one = String.fromCharCode(1000 + (i % 400))
  const other = String.fromCharCode(2000 + Math.floor(i / 400))
  words.push(one + other, other + one)
}
const groups = groupAnagrams(words)
assert.equal(groups.length, 100_000)
assert(groups.every((group) => group.length === 2), "Every group should have 2 words")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "keys-from-several-values",
    title: "Keys from several values",
    steps: [
      {
        text: "In a cinema, a seat has a row and a number. An object with both seems a good key. We put one in a `Set`, and ask if it's there.",
        code: `const taken = new Set<{ row: number; seat: number }>()
taken.add({ row: 3, seat: 14 })

console.log(taken.has({ row: 3, seat: 14 }))`,
        focus: [1, 2, 4],
        seconds: 10,
      },
      {
        text: "It says `false`. For objects, a `Set` or `Map` looks at whether it's the very same object, and not at what's in it. These are two different objects.",
        code: `const taken = new Set<{ row: number; seat: number }>()
taken.add({ row: 3, seat: 14 })

console.log(taken.has({ row: 3, seat: 14 }))`,
        focus: [2, 4],
        seconds: 11,
      },
      {
        text: "Two texts are equal if they have the same letters. So we make one text from both numbers, and use that as the key. Now it's `true`.",
        code: `const taken = new Set<string>()
taken.add("3" + "14")

console.log(taken.has("3" + "14"))`,
        focus: [1, 2, 4],
        seconds: 10,
      },
      {
        text: "But there's a mistake in this. Row 31, seat 4 also becomes 314. So that seat looks taken, while it isn't.",
        code: `const taken = new Set<string>()
taken.add("3" + "14")

console.log(taken.has("3" + "14"))
console.log(taken.has("31" + "4"))`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "Always put something in between that can't be in the values themselves. A small function makes sure you do it the same way everywhere.",
        code: `const key = (row: number, seat: number) => \`\${row},\${seat}\`

const taken = new Set<string>()
taken.add(key(3, 14))

console.log(taken.has(key(3, 14)))
console.log(taken.has(key(31, 4)))`,
        focus: [1, 4, 6, 7],
        seconds: 11,
      },
      {
        text: "To get the numbers back, you can split the key. Or use a `Map`, and store what you need as the value.",
        code: `const key = (row: number, seat: number) => \`\${row},\${seat}\`

const taken = new Map<string, string>()
taken.set(key(3, 14), "Ada")

console.log(taken.get(key(3, 14)))
for (const place of taken.keys()) {
  console.log(place.split(",").map(Number))
}`,
        focus: [3, 4, 6, 8],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "been-here-before",
    title: "Been here before",
    assignment:
      'A robot vacuum starts at `{ x: 0, y: 0 }`, and gets a text with moves. `U` is up (`y` + 1), `D` is down (`y` - 1), `R` is right (`x` + 1) and `L` is left (`x` - 1).\n\nWrite `firstRevisit`. It returns the first place where the robot comes for the second time, or `null` if that never happens.\n\nFor `"URRDLU"` that\'s `{ x: 1, y: 1 }`. It gets there after the second move, and again after the last one.\n\n- The start counts as visited. So `"UD"` gives `{ x: 0, y: 0 }`.\n- Places can be negative.\n- It has to be O(n), so don\'t search through a list of places.',
    starter: `type Place = { x: number; y: number }

function firstRevisit(moves: string): Place | null {
  throw new Error("todo")
}

console.log(firstRevisit("URRDLU"))
`,
    solution: `type Place = { x: number; y: number }

function firstRevisit(moves: string): Place | null {
  let x = 0
  let y = 0
  const visited = new Set<string>(["0,0"])
  for (const move of moves) {
    if (move === "U") y++
    if (move === "D") y--
    if (move === "R") x++
    if (move === "L") x--
    const key = \`\${x},\${y}\`
    if (visited.has(key)) return { x, y }
    visited.add(key)
  }
  return null
}

console.log(firstRevisit("URRDLU"))
`,
    checks: {
      tests: [
        {
          label: "Finds the first place it visits again",
          code: `assert.deepEqual(firstRevisit("URRDLU"), { x: 1, y: 1 })
assert.deepEqual(firstRevisit("RRLLUU"), { x: 1, y: 0 })`,
        },
        {
          label: "Counts the start as visited",
          code: `const place = firstRevisit("UD")
assert(place && place.x === 0 && place.y === 0, "UD should end where it started")`,
        },
        {
          label: "Works with negative places",
          code: `assert.deepEqual(firstRevisit("LDLDRL"), { x: -2, y: -2 })`,
        },
        {
          label: "Returns null if every place is new",
          code: `assert.equal(firstRevisit("UURRDR"), null)
assert.equal(firstRevisit(""), null)`,
        },
        {
          label: "Doesn't mix up 1, 11 and 11, 1",
          code: `assert.equal(firstRevisit("R" + "U".repeat(11) + "R".repeat(10) + "D".repeat(10)), null)`,
        },
        {
          label: "Is fast with 300,000 moves",
          code: `assert.equal(firstRevisit("RU".repeat(150_000)), null)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "seen-before",
    title: "Seen before",
    steps: [
      {
        text: "Your gift card has 14 euros on it. Which two products cost exactly that together? The prices aren't sorted, so we could try every pair. That's O(n²).",
        code: `function pair(prices: number[], total: number) {
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      if (prices[i] + prices[j] === total) return [i, j]
    }
  }
}

console.log(pair([7, 2, 9, 12, 5], 14))`,
        focus: [2, 3, 4, 9],
        seconds: 11,
      },
      {
        text: "Turn the question around. For a product of 2 euros, there's only one price that fits: 12. So we don't have to try them all, but only have to know if that price is there.",
        code: `function pair(prices: number[], total: number) {
  for (let i = 0; i < prices.length; i++) {
    const needed = total - prices[i]
    console.log(prices[i], "needs", needed)
  }
}

pair([7, 2, 9, 12, 5], 14)`,
        focus: [3, 4],
        seconds: 12,
      },
      {
        text: "That's a job for a `Map`. While we go through the prices, we remember each one, and where we saw it.",
        code: `function pair(prices: number[], total: number) {
  const seen = new Map<number, number>()
  for (let i = 0; i < prices.length; i++) {
    const needed = total - prices[i]
    console.log(prices[i], "needs", needed, seen)
    seen.set(prices[i], i)
  }
}

pair([7, 2, 9, 12, 5], 14)`,
        focus: [2, 6],
        seconds: 9,
      },
      {
        text: "When we get to 12, it needs a 2. We've seen that one, at place 1. It doesn't matter that 2 didn't find 12, because the last of the two always finds the first.",
        code: `function pair(prices: number[], total: number) {
  const seen = new Map<number, number>()
  for (let i = 0; i < prices.length; i++) {
    const needed = total - prices[i]
    if (seen.has(needed)) return [seen.get(needed), i]
    seen.set(prices[i], i)
  }
}

console.log(pair([7, 2, 9, 12, 5], 14))`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "The order of these two lines matters. The first product costs 7, and also needs 7. If you store it before you look, it finds itself.",
        code: `function pair(prices: number[], total: number) {
  const seen = new Map<number, number>()
  for (let i = 0; i < prices.length; i++) {
    const needed = total - prices[i]
    seen.set(prices[i], i)
    if (seen.has(needed)) return [seen.get(needed), i]
  }
}

console.log(pair([7, 2, 9, 12, 5], 14))`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "So first look, then store. It's one loop with O(1) work in each round, so O(n) time. The price is O(n) memory for the `Map`.",
        code: `function pair(prices: number[], total: number) {
  const seen = new Map<number, number>()
  for (let i = 0; i < prices.length; i++) {
    const needed = total - prices[i]
    if (seen.has(needed)) return [seen.get(needed), i]
    seen.set(prices[i], i)
  }
}

console.log(pair([7, 2, 9, 12, 5], 14))`,
        focus: [5, 6],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "every-pair-that-fits",
    title: "Every pair that fits",
    assignment:
      "Now you don't want one pair, but to know how many there are. Write `countPairs`, which returns how many pairs in the list add up to exactly `total`.\n\nFor `[1, 9, 1, 5, 5]` and a total of 10 it's 3: the 9 goes with either 1, and the two fives go together.\n\n- Every pair is two different places in the list. Equal numbers at different places make different pairs, so `[5, 5, 5]` has 3 pairs for 10.\n- A number never makes a pair with itself.\n- Numbers can be negative.\n- It has to be O(n), even if the number of pairs is much larger than that.",
    starter: `function countPairs(numbers: number[], total: number): number {
  throw new Error("todo")
}

console.log(countPairs([1, 9, 1, 5, 5], 10))
`,
    solution: `function countPairs(numbers: number[], total: number): number {
  const seen = new Map<number, number>()
  let pairs = 0
  for (const number of numbers) {
    // It makes a pair with every matching number before it.
    pairs += seen.get(total - number) ?? 0
    seen.set(number, (seen.get(number) ?? 0) + 1)
  }
  return pairs
}

console.log(countPairs([1, 9, 1, 5, 5], 10))
`,
    checks: {
      tests: [
        {
          label: "Counts every pair once",
          code: `assert.equal(countPairs([1, 9, 1, 5, 5], 10), 3)
assert.equal(countPairs([1, 9, 9, 1], 10), 4)`,
        },
        {
          label: "Works if all numbers are equal",
          code: `assert.equal(countPairs([5, 5, 5], 10), 3)
assert.equal(countPairs([5, 5, 5, 5], 10), 6)`,
        },
        {
          label: "Doesn't pair a number with itself",
          code: `assert.equal(countPairs([5, 1, 2], 10), 0)
assert.equal(countPairs([], 10), 0)`,
        },
        {
          label: "Works with negative numbers",
          code: `assert.equal(countPairs([-3, 3, 0, 8, -8], 0), 2)`,
        },
        {
          label: "Is fast with 400,000 numbers",
          code: `const numbers = Array.from({ length: 400_000 }, () => 5)
assert.equal(countPairs(numbers, 10), 79_999_800_000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-longest-series",
    title: "The longest series",
    assignment:
      "Someone collects comics, and the numbers lie in a pile in no particular order. Write `longestSeries`, which returns how many numbers follow each other without a gap, in the longest series.\n\nFor `[8, 3, 20, 5, 4, 9, 6]` it's 4: numbers 3, 4, 5 and 6. The 8 and 9 are only 2.\n\n- Some comics are in the pile twice. That doesn't make a series longer.\n- An empty pile gives 0.\n- Sorting is O(n log n). Do it in O(n), without sorting.\n\nWith a `Set` you can ask if the next number is there. Think about which numbers are worth starting from. The checks have a pile with one series of 300,000 comics.",
    starter: `function longestSeries(comics: number[]): number {
  throw new Error("todo")
}

console.log(longestSeries([8, 3, 20, 5, 4, 9, 6]))
`,
    solution: `function longestSeries(comics: number[]): number {
  const pile = new Set(comics)
  let longest = 0
  for (const comic of pile) {
    // Only count from the start of a series, so each one is counted once.
    if (pile.has(comic - 1)) continue
    let length = 1
    while (pile.has(comic + length)) length++
    longest = Math.max(longest, length)
  }
  return longest
}

console.log(longestSeries([8, 3, 20, 5, 4, 9, 6]))
`,
    checks: {
      tests: [
        {
          label: "Finds the longest series",
          code: `assert.equal(longestSeries([8, 3, 20, 5, 4, 9, 6]), 4)
assert.equal(longestSeries([1, 2, 3, 10, 11, 12, 13]), 4)`,
        },
        {
          label: "Counts double comics once",
          code: `assert.equal(longestSeries([2, 1, 2, 3, 3, 2]), 3)
assert.equal(longestSeries([7, 7, 7]), 1)`,
        },
        {
          label: "Works if no number follows another",
          code: `assert.equal(longestSeries([10, 30, 20]), 1)`,
        },
        {
          label: "Returns 0 for an empty pile",
          code: `assert.equal(longestSeries([]), 0)`,
        },
        {
          label: "Is fast with a series of 300,000",
          code: `const comics = Array.from({ length: 300_000 }, (_, i) => 300_000 - i)
assert.equal(longestSeries(comics), 300_000)
assert.equal(longestSeries(comics.toReversed()), 300_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "totals-seen-before",
    title: "Totals seen before",
    steps: [
      {
        text: "This is what came in and went out of an account each day. Were there days in a row that add up to exactly 7? A sliding window doesn't work here, because there are negative numbers.",
        code: `const amounts = [4, -1, 5, 2, 3]

let total = 0
for (const amount of amounts) {
  total += amount
  console.log(total)
}`,
        focus: [1],
        seconds: 13,
      },
      {
        text: "Remember the prefix sums from the last topic. The total was 3 after the second day, and 10 after the fourth. So the days in between, 5 and 2, add up to 7.",
        code: `const amounts = [4, -1, 5, 2, 3]

let total = 0
for (const amount of amounts) {
  total += amount
  console.log(total)
}`,
        focus: [5, 6],
        seconds: 12,
      },
      {
        text: "So for each total, we ask: was it exactly 7 lower at some moment before? That's the same trick as with the gift card, so we remember all totals.",
        code: `const amounts = [4, -1, 5, 2, 3]

const seen = new Set<number>()
let total = 0
for (const amount of amounts) {
  total += amount
  if (seen.has(total - 7)) console.log("found at", total)
  seen.add(total)
}`,
        focus: [3, 7, 8],
        seconds: 11,
      },
      {
        text: "But what if we look for 8? The first three days are 8 together, and it finds nothing. There's no moment before with a total of 0, because we only started after the first day.",
        code: `const amounts = [4, -1, 5, 2, 3]

const seen = new Set<number>()
let total = 0
for (const amount of amounts) {
  total += amount
  if (seen.has(total - 8)) console.log("found at", total)
  seen.add(total)
}
console.log("done")`,
        focus: [3, 7],
        seconds: 13,
      },
      {
        text: "So we put 0 in it from the start: the total before the first day. Now it finds the 8.",
        code: `const amounts = [4, -1, 5, 2, 3]

const seen = new Set<number>([0])
let total = 0
for (const amount of amounts) {
  total += amount
  if (seen.has(total - 8)) console.log("found at", total)
  seen.add(total)
}
console.log("done")`,
        focus: [3],
        seconds: 9,
      },
      {
        text: "With a `Map`, you can remember more about each total, such as after how many days you saw it. Then you also know where the stretch starts and ends.",
        code: `const amounts = [4, -1, 5, 2, 3]

const seen = new Map<number, number>([[0, 0]])
let total = 0
for (let i = 0; i < amounts.length; i++) {
  total += amounts[i]
  const start = seen.get(total - 7)
  if (start !== undefined) {
    console.log(amounts.slice(start, i + 1))
  }
  seen.set(total, i + 1)
}`,
        focus: [3, 7, 9, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "evenly-matched",
    title: "Evenly matched",
    assignment:
      "Two friends play a game every day. A text shows who won each day, `A` or `B`. Write `longestTie`, which returns the length of the longest stretch of days in which both won **equally often**.\n\nFor `\"AAABAB\"` it's 4. In the last four days, both won twice.\n\n- The stretch can start and end anywhere, and it can also be all the days.\n- If there's no such stretch, return 0.\n- It has to be O(n).\n\nThe text has no numbers to add up, so first think of a total that tells you who is ahead, and by how much. Then ask yourself what it means if you see the same total twice.",
    starter: `function longestTie(winners: string): number {
  throw new Error("todo")
}

console.log(longestTie("AAABAB"))
`,
    solution: `function longestTie(winners: string): number {
  // After how many days each lead was there for the first time.
  const firstSeen = new Map<number, number>([[0, 0]])
  let lead = 0
  let longest = 0
  for (let i = 0; i < winners.length; i++) {
    lead += winners[i] === "A" ? 1 : -1
    const days = i + 1
    const first = firstSeen.get(lead)
    if (first === undefined) firstSeen.set(lead, days)
    else longest = Math.max(longest, days - first)
  }
  return longest
}

console.log(longestTie("AAABAB"))
`,
    checks: {
      tests: [
        {
          label: "Finds the longest stretch",
          code: `assert.equal(longestTie("AAABAB"), 4)
assert.equal(longestTie("BBABAAAA"), 6)`,
        },
        {
          label: "Finds a stretch that starts on the first day",
          code: `assert.equal(longestTie("ABABBBB"), 4)
assert.equal(longestTie("ABBA"), 4)`,
        },
        {
          label: "Returns 0 if there is none",
          code: `assert.equal(longestTie("AAA"), 0)
assert.equal(longestTie("B"), 0)
assert.equal(longestTie(""), 0)`,
        },
        {
          label: "Is fast with 500,000 days",
          code: `assert.equal(longestTie("A".repeat(400_000) + "B".repeat(100_000)), 200_000)
assert.equal(longestTie("A".repeat(500_000)), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "buckets",
    title: "Buckets",
    steps: [
      {
        text: "How does a `Map` find a key right away? Arrays are fast if you know the place. So it turns every key into a number, with a hash function. This one adds up the codes of the letters.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

console.log(hash("tea"), hash("milk"))`,
        focus: [1, 2, 3, 4, 7],
        seconds: 13,
      },
      {
        text: "We have an array with 4 places, called buckets. The rest after dividing by 4 is always from 0 to 3. So every key gets a bucket, and the same key always gets the same one.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

console.log(hash("tea") % 4, hash("milk") % 4)`,
        focus: [7],
        seconds: 12,
      },
      {
        text: "To store something, we calculate the bucket and put it there. Each bucket is a list, and we keep the key together with the value.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

const buckets: [string, number][][] = [[], [], [], []]
function set(key: string, value: number) {
  buckets[hash(key) % 4].push([key, value])
}

set("tea", 3)
set("milk", 2)
console.log(buckets)`,
        focus: [7, 9, 12, 13],
        seconds: 11,
      },
      {
        text: "“eat” has the same letters as “tea”, so it gets the same number and the same bucket. That's a collision. You can't avoid them: there are far more possible keys than buckets.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

const buckets: [string, number][][] = [[], [], [], []]
function set(key: string, value: number) {
  buckets[hash(key) % 4].push([key, value])
}

set("tea", 3)
set("milk", 2)
set("eat", 9)
console.log(buckets)`,
        focus: [14],
        seconds: 12,
      },
      {
        text: "That's why we kept the key. To find something, you go to its bucket, and compare the keys in there. If buckets stay short, that's only a few steps.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

const buckets: [string, number][][] = [[], [], [], []]
function set(key: string, value: number) {
  buckets[hash(key) % 4].push([key, value])
}
function get(key: string) {
  const bucket = buckets[hash(key) % 4]
  return bucket.find(([other]) => other === key)?.[1]
}

set("tea", 3)
set("milk", 2)
set("eat", 9)
console.log(get("eat"), get("milk"), get("cola"))`,
        focus: [11, 12, 13, 14],
        seconds: 12,
      },
      {
        text: "A good hash function spreads keys well. By multiplying in every round, the order of the letters counts too. Now “tea” and “eat” get different numbers. The `%` keeps them from getting too large.",
        code: `function hash(key: string) {
  let sum = 0
  for (const letter of key) {
    sum = (sum * 31 + letter.charCodeAt(0)) % 1_000_003
  }
  return sum
}

console.log(hash("tea"), hash("eat"))`,
        focus: [3, 4, 5, 9],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "your-own-map",
    title: "Your own map",
    assignment:
      "Build a hash map yourself. The class `HashMap` has 8 buckets, and there's a `hash` function you can use. Write three methods:\n\n- `set(key, value)` stores a value. If the key is already there, its value is replaced.\n- `get(key)` returns the value, or `undefined` if the key isn't there.\n- `delete(key)` removes the key, and returns `true`. If it wasn't there, it returns `false`.\n\nA key always belongs in bucket `hash(key) % 8`, as a pair of `[key, value]`. The checks look in `buckets`, so don't use a `Map` or an object instead.\n\nThis hash function gives \"tea\" and \"eat\" the same number, so you'll have collisions. Every key keeps its own value.",
    starter: `function hash(key: string): number {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

class HashMap {
  buckets: [string, number][][] = Array.from({ length: 8 }, () => [])

  set(key: string, value: number): void {
    throw new Error("todo")
  }

  get(key: string): number | undefined {
    throw new Error("todo")
  }

  delete(key: string): boolean {
    throw new Error("todo")
  }
}

const stock = new HashMap()
stock.set("tea", 3)
stock.set("eat", 9)
console.log(stock.get("tea"), stock.delete("tea"), stock.get("tea"))
console.log(stock.buckets)
`,
    solution: `function hash(key: string): number {
  let sum = 0
  for (const letter of key) sum += letter.charCodeAt(0)
  return sum
}

class HashMap {
  buckets: [string, number][][] = Array.from({ length: 8 }, () => [])

  set(key: string, value: number): void {
    const bucket = this.bucketOf(key)
    const pair = bucket.find(([other]) => other === key)
    if (pair) pair[1] = value
    else bucket.push([key, value])
  }

  get(key: string): number | undefined {
    const pair = this.bucketOf(key).find(([other]) => other === key)
    return pair?.[1]
  }

  delete(key: string): boolean {
    const bucket = this.bucketOf(key)
    const index = bucket.findIndex(([other]) => other === key)
    if (index === -1) return false
    bucket.splice(index, 1)
    return true
  }

  bucketOf(key: string) {
    return this.buckets[hash(key) % this.buckets.length]
  }
}

const stock = new HashMap()
stock.set("tea", 3)
stock.set("eat", 9)
console.log(stock.get("tea"), stock.delete("tea"), stock.get("tea"))
console.log(stock.buckets)
`,
    checks: {
      tests: [
        {
          label: "Stores and finds values",
          code: `const map = new HashMap()
map.set("milk", 2)
map.set("tea", 0)
assert.equal(map.get("milk"), 2)
assert.equal(map.get("tea"), 0)
assert.equal(map.get("cola"), undefined)`,
        },
        {
          label: "Replaces the value of a key",
          code: `const map = new HashMap()
map.set("milk", 2)
map.set("milk", 5)
assert.equal(map.get("milk"), 5)
assert.equal(map.buckets.flat().length, 1)`,
        },
        {
          label: "Keeps keys with the same number apart",
          code: `const map = new HashMap()
map.set("tea", 3)
map.set("eat", 9)
map.set("ate", 7)
assert.deepEqual([map.get("tea"), map.get("eat"), map.get("ate")], [3, 9, 7])
assert.equal(map.get("aet"), undefined)`,
        },
        {
          label: "Deletes only the right key",
          code: `const map = new HashMap()
map.set("tea", 3)
map.set("eat", 9)
assert.equal(map.delete("ate"), false)
assert.equal(map.delete("tea"), true)
assert.equal(map.delete("tea"), false)
assert.equal(map.get("tea"), undefined)
assert.equal(map.get("eat"), 9)`,
        },
        {
          label: "Puts every key in the right bucket",
          code: `const map = new HashMap()
for (let i = 0; i < 100; i++) map.set("key " + i, i)
assert.equal(map.buckets.length, 8)
assert.equal(map.buckets.flat().length, 100)
map.buckets.forEach((bucket, place) => {
  for (const [key] of bucket) assert.equal(hash(key) % 8, place)
})`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "more-buckets",
    title: "More buckets",
    steps: [
      {
        text: "We put 1,000 keys in 4 buckets. They're numbers, so we use the number itself as the hash. Each bucket has 250 keys, and finding one means going through those. That's still O(n).",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

for (let key = 0; key < 1000; key++) add(key)
console.log(buckets.map((bucket) => bucket.length))`,
        focus: [1, 4, 7, 8],
        seconds: 13,
      },
      {
        text: "So we need more buckets as more keys come in. But the bucket depends on how many there are. With 4 buckets, key 13 is in number 1. With 8, you'd look for it in number 5.",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

for (let key = 0; key < 1000; key++) add(key)
console.log(buckets.map((bucket) => bucket.length))
console.log(13 % 4, 13 % 8)`,
        focus: [9],
        seconds: 12,
      },
      {
        text: "That's why every key has to be placed again. `grow` makes twice as many buckets, and puts all the keys where they belong now.",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

function grow() {
  const keys = buckets.flat()
  const length = buckets.length * 2
  buckets = Array.from({ length }, () => [])
  for (const key of keys) add(key)
}

for (let key = 0; key < 1000; key++) add(key)
grow()
console.log(buckets.map((bucket) => bucket.length))`,
        focus: [7, 8, 9, 10, 11, 12],
        seconds: 11,
      },
      {
        text: "When do you grow? Look at the number of keys divided by the number of buckets, the load factor. Above 0.75 is a common moment. Now no bucket has more than 1 key.",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

function grow() {
  const keys = buckets.flat()
  const length = buckets.length * 2
  buckets = Array.from({ length }, () => [])
  for (const key of keys) add(key)
}

for (let key = 0; key < 1000; key++) {
  add(key)
  if ((key + 1) / buckets.length > 0.75) grow()
}
const longest = Math.max(...buckets.map((b) => b.length))
console.log(buckets.length, longest)`,
        focus: [16, 18, 19],
        seconds: 13,
      },
      {
        text: "Growing is O(n), but because it doubles, it happens less and less often. It's the same as with `push`: spread over all keys, adding one is amortized O(1).",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

function grow() {
  const keys = buckets.flat()
  const length = buckets.length * 2
  buckets = Array.from({ length }, () => [])
  for (const key of keys) add(key)
}

for (let key = 0; key < 1000; key++) {
  add(key)
  if ((key + 1) / buckets.length > 0.75) grow()
}
const longest = Math.max(...buckets.map((b) => b.length))
console.log(buckets.length, longest)`,
        focus: [9, 16],
        seconds: 11,
      },
      {
        text: "These keys spread perfectly. Real keys don't, but a good hash function comes close. In the worst case, all keys share one bucket, and it's O(n) again. So a `Map` is O(1) on average, and that's what you can count on.",
        code: `let buckets: number[][] = [[], [], [], []]

function add(key: number) {
  buckets[key % buckets.length].push(key)
}

function grow() {
  const keys = buckets.flat()
  const length = buckets.length * 2
  buckets = Array.from({ length }, () => [])
  for (const key of keys) add(key)
}

for (let key = 0; key < 1000; key++) {
  add(key)
  if ((key + 1) / buckets.length > 0.75) grow()
}
const longest = Math.max(...buckets.map((b) => b.length))
console.log(buckets.length, longest)`,
        focus: [4, 18, 19],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-map-that-grows",
    title: "A map that grows",
    assignment:
      'The last one, and the hardest. Build a `HashMap` that stays fast, no matter how much you put in. Start from nothing, or from your own map in the last challenge.\n\n- `set(key, value)`, `get(key)` and `delete(key)` work the same as before. `delete` returns if the key was there.\n- `size` is the number of keys in it.\n- `buckets` starts with 4 buckets. A key belongs in bucket `hash(key) % buckets.length`, as `[key, value]`.\n- If a **new** key makes `size` more than 0.75 times the number of buckets, the number of buckets doubles. So with the fourth key, you go to 8. It never gets smaller.\n- Replacing a value doesn\'t change `size`, and never makes it grow.\n- A key can be a text or a number. `hash` gives `1` and `"1"` the same number, but they are different keys.\n\nThe checks put 100,000 keys in it, and look at the buckets.',
    starter: `type Key = string | number

function hash(key: Key): number {
  let sum = 0
  for (const letter of String(key)) {
    sum = (sum * 31 + letter.charCodeAt(0)) % 1_000_003
  }
  return sum
}

class HashMap<Value> {
  buckets: [Key, Value][][] = Array.from({ length: 4 }, () => [])
  size = 0

  set(key: Key, value: Value): void {
    throw new Error("todo")
  }

  get(key: Key): Value | undefined {
    throw new Error("todo")
  }

  delete(key: Key): boolean {
    throw new Error("todo")
  }
}

const map = new HashMap<string>()
map.set(1, "a number")
map.set("1", "a text")
console.log(map.get(1), map.get("1"), map.size)
console.log(map.buckets)
`,
    solution: `type Key = string | number

function hash(key: Key): number {
  let sum = 0
  for (const letter of String(key)) {
    sum = (sum * 31 + letter.charCodeAt(0)) % 1_000_003
  }
  return sum
}

class HashMap<Value> {
  buckets: [Key, Value][][] = Array.from({ length: 4 }, () => [])
  size = 0

  set(key: Key, value: Value): void {
    const bucket = this.bucketOf(key)
    const pair = bucket.find(([other]) => other === key)
    if (pair) {
      pair[1] = value
      return
    }
    bucket.push([key, value])
    this.size++
    if (this.size > this.buckets.length * 0.75) this.grow()
  }

  get(key: Key): Value | undefined {
    const pair = this.bucketOf(key).find(([other]) => other === key)
    return pair?.[1]
  }

  delete(key: Key): boolean {
    const bucket = this.bucketOf(key)
    const index = bucket.findIndex(([other]) => other === key)
    if (index === -1) return false
    bucket.splice(index, 1)
    this.size--
    return true
  }

  bucketOf(key: Key) {
    return this.buckets[hash(key) % this.buckets.length]
  }

  grow() {
    const pairs = this.buckets.flat()
    const length = this.buckets.length * 2
    this.buckets = Array.from({ length }, () => [])
    for (const pair of pairs) this.bucketOf(pair[0]).push(pair)
  }
}

const map = new HashMap<string>()
map.set(1, "a number")
map.set("1", "a text")
console.log(map.get(1), map.get("1"), map.size)
console.log(map.buckets)
`,
    checks: {
      tests: [
        {
          label: "Stores, replaces and deletes",
          code: `const map = new HashMap<number>()
map.set("milk", 2)
map.set("tea", 0)
map.set("milk", 5)
assert.deepEqual([map.get("milk"), map.get("tea"), map.get("cola")], [5, 0, undefined])
assert.equal(map.size, 2)
assert.equal(map.delete("milk"), true)
assert.equal(map.delete("milk"), false)
assert.equal(map.get("milk"), undefined)
assert.equal(map.size, 1)`,
        },
        {
          label: "Keeps texts and numbers apart",
          code: `const map = new HashMap<string>()
map.set(1, "number")
map.set("1", "text")
assert.deepEqual([map.get(1), map.get("1"), map.size], ["number", "text", 2])
map.delete("1")
assert.deepEqual([map.get(1), map.get("1"), map.size], ["number", undefined, 1])`,
        },
        {
          label: "Grows at the right moment",
          code: `const map = new HashMap<number>()
const lengths: number[] = []
for (let i = 1; i <= 7; i++) {
  map.set("key " + i, i)
  lengths.push(map.buckets.length)
}
assert.deepEqual(lengths, [4, 4, 4, 8, 8, 8, 16])`,
        },
        {
          label: "Doesn't grow if a value is replaced",
          code: `const map = new HashMap<number>()
for (let i = 0; i < 20; i++) map.set(i % 3, i)
assert.equal(map.buckets.length, 4)
assert.equal(map.size, 3)`,
        },
        {
          label: "Has every key in the right bucket after growing",
          code: `const map = new HashMap<number>()
for (let i = 0; i < 100; i++) map.set("key " + i, i)
assert.equal(map.buckets.length, 256)
assert.equal(map.buckets.flat().length, 100)
map.buckets.forEach((bucket, place) => {
  for (const [key] of bucket) assert.equal(hash(key) % 256, place)
})`,
        },
        {
          label: "Stays fast with 100,000 keys",
          code: `const map = new HashMap<number>()
for (let i = 0; i < 100_000; i++) map.set("key " + i, i)
assert.equal(map.size, 100_000)
assert.equal(map.buckets.length, 262_144)
for (let i = 0; i < 100_000; i++) {
  if (map.get("key " + i) !== i) assert.equal(map.get("key " + i), i)
}`,
        },
      ],
    },
  },
]
