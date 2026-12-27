import type { Item } from "@/lib/roadmaps/types"

export const arraysAndStrings: Item[] = [
  {
    kind: "lesson",
    slug: "side-by-side",
    title: "Side by side",
    steps: [
      {
        text: "A computer's memory is one long row of numbered places. Such a number is called an address. An array takes one piece of that row, and puts its values right next to each other.",
        code: `const prices = [5, 8, 2, 9]

// Pretend that the array starts at address 1000.
const start = 1000
console.log(prices[0], "is at", start)`,
        focus: [1, 4, 5],
        seconds: 12,
      },
      {
        text: "Say each value takes 8 places. Then the computer can calculate where `prices[3]` is, and go straight to it. That's why reading any place in an array is O(1).",
        code: `const prices = [5, 8, 2, 9]

// Pretend that the array starts at address 1000.
const start = 1000
const address = (index: number) => start + index * 8
console.log(prices[3], "is at", address(3))`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "Side by side also means that there are no gaps. To put a 7 at the front, all the others have to move up one place, starting with the last one.",
        code: `const prices = [5, 8, 2, 9]

for (let i = prices.length; i > 0; i--) {
  prices[i] = prices[i - 1]
  console.log(prices)
}`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "Now the first place is free to use. This is what `unshift` does for you, and why it's O(n). Adding something at the end is quick, because nothing has to move.",
        code: `const prices = [5, 8, 2, 9]

for (let i = prices.length; i > 0; i--) {
  prices[i] = prices[i - 1]
}
prices[0] = 7
console.log(prices)`,
        focus: [6],
        seconds: 11,
      },
      {
        text: "We didn't make a new array, but changed the one we had. That's called in place, and it needs only O(1) extra memory.",
        code: `const prices = [5, 8, 2, 9]

for (let i = prices.length; i > 0; i--) {
  prices[i] = prices[i - 1]
}
prices[0] = 7
console.log(prices)`,
        focus: [3, 4, 5, 6],
        seconds: 9,
      },
      {
        text: "You can read a string the same way, with `word[0]`. But it can never change. To work on it in place, you first turn it into an array of letters.",
        code: `const word = "house"

const letters = [...word]
letters[0] = "m"
console.log(word[0], letters.join(""))`,
        focus: [1, 3, 4, 5],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "make-room",
    title: "Make room",
    assignment:
      "`insertAt` puts a value at a place in a list, by moving everything from there up one place. It changes the list itself, and returns nothing.\n\nAfter `insertAt(numbers, 2, 3)`, the list `[1, 2, 4, 5]` should be `[1, 2, 3, 4, 5]`. But the 5 is gone, and there are two fours.\n\nFind the mistake and fix it, without `splice`. `index` goes from 0 to the length of the list, so you can also add something at the end.",
    starter: `function insertAt(list: number[], index: number, value: number) {
  const length = list.length
  for (let i = index; i < length; i++) {
    list[i + 1] = list[i]
  }
  list[index] = value
}

const numbers = [1, 2, 4, 5]
insertAt(numbers, 2, 3)
console.log(numbers)
`,
    solution: `function insertAt(list: number[], index: number, value: number) {
  // From back to front, so no value is overwritten before it has moved.
  for (let i = list.length; i > index; i--) {
    list[i] = list[i - 1]
  }
  list[index] = value
}

const numbers = [1, 2, 4, 5]
insertAt(numbers, 2, 3)
console.log(numbers)
`,
    checks: {
      tests: [
        {
          label: "Makes room in the middle",
          code: `const list = [1, 2, 4, 5]
insertAt(list, 2, 3)
assert.deepEqual(list, [1, 2, 3, 4, 5])`,
        },
        {
          label: "Makes room at the front",
          code: `const list = [6, 7, 8]
insertAt(list, 0, 5)
assert.deepEqual(list, [5, 6, 7, 8])`,
        },
        {
          label: "Adds to the end, or to an empty list",
          code: `const list = [6, 7]
insertAt(list, 2, 8)
assert.deepEqual(list, [6, 7, 8])
const empty: number[] = []
insertAt(empty, 0, 1)
assert.deepEqual(empty, [1])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-reader-and-a-writer",
    title: "A reader and a writer",
    steps: [
      {
        text: "In this row of seats, 0 is an empty one. We want everyone to move together. `filter` does that, but it makes a second list, which takes O(n) memory.",
        code: `const seats = [7, 0, 3, 0, 0, 5]

console.log(seats.filter((guest) => guest !== 0))`,
        focus: [1, 3],
        seconds: 10,
      },
      {
        text: "It can also be done in place. One variable, `read`, looks at every seat. A variable that keeps track of a place like this is often called a pointer.",
        code: `const seats = [7, 0, 3, 0, 0, 5]

for (let read = 0; read < seats.length; read++) {
  if (seats[read] !== 0) {
    console.log("guest", seats[read], "at", read)
  }
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "A second pointer, `write`, is the place for the next guest. It only goes on when we've put someone there. Look at how the row changes.",
        code: `const seats = [7, 0, 3, 0, 0, 5]

let write = 0
for (let read = 0; read < seats.length; read++) {
  if (seats[read] !== 0) {
    seats[write] = seats[read]
    write++
    console.log(seats)
  }
}`,
        focus: [3, 6, 7],
        seconds: 12,
      },
      {
        text: "Can this overwrite a guest we still need? No. `write` is never ahead of `read`, so we've already seen everything it writes over.",
        code: `const seats = [7, 0, 3, 0, 0, 5]

let write = 0
for (let read = 0; read < seats.length; read++) {
  if (seats[read] !== 0) {
    seats[write] = seats[read]
    write++
    console.log(seats)
  }
}`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "What's behind `write` is left over from before. In JavaScript you can cut it off, by making the array shorter with `length`.",
        code: `const seats = [7, 0, 3, 0, 0, 5]

let write = 0
for (let read = 0; read < seats.length; read++) {
  if (seats[read] !== 0) {
    seats[write] = seats[read]
    write++
  }
}
seats.length = write
console.log(seats)`,
        focus: [10, 11],
        seconds: 10,
      },
      {
        text: "This takes O(n) time and O(1) extra memory. Removing each empty seat with `splice` also works in place, but then everything after it moves every time. That's O(n²).",
        code: `const seats = [7, 0, 3, 0, 0, 5]

let write = 0
for (let read = 0; read < seats.length; read++) {
  if (seats[read] !== 0) {
    seats[write] = seats[read]
    write++
  }
}
seats.length = write
console.log(seats)`,
        focus: [3, 4],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "remove-doubles",
    title: "Remove doubles",
    assignment:
      "Write `removeDoubles`. It gets a sorted list, and keeps only one of each number. It changes the list itself, and returns nothing. So `[1, 1, 2, 3, 3, 3]` becomes `[1, 2, 3]`.\n\n- An empty list stays empty.\n- Numbers can be negative.\n- It has to be O(n), so don't use `splice` in a loop.\n\nTry to do it without making a second list.",
    starter: `function removeDoubles(sorted: number[]): void {
  throw new Error("todo")
}

const numbers = [1, 1, 2, 3, 3, 3]
removeDoubles(numbers)
console.log(numbers)
`,
    solution: `function removeDoubles(sorted: number[]): void {
  let write = 0
  for (let read = 0; read < sorted.length; read++) {
    if (read === 0 || sorted[read] !== sorted[write - 1]) {
      sorted[write] = sorted[read]
      write++
    }
  }
  sorted.length = write
}

const numbers = [1, 1, 2, 3, 3, 3]
removeDoubles(numbers)
console.log(numbers)
`,
    checks: {
      tests: [
        {
          label: "Keeps one of each number",
          code: `const list = [1, 1, 2, 3, 3, 3]
removeDoubles(list)
assert.deepEqual(list, [1, 2, 3])
const same = [4, 4, 4, 4]
removeDoubles(same)
assert.deepEqual(same, [4])`,
        },
        {
          label: "Changes nothing if there are no doubles",
          code: `const list = [-3, -1, 0, 8]
removeDoubles(list)
assert.deepEqual(list, [-3, -1, 0, 8])`,
        },
        {
          label: "Works with an empty list",
          code: `const list: number[] = []
removeDoubles(list)
assert.deepEqual(list, [])`,
        },
        {
          label: "Is fast with a million numbers",
          code: `const list = Array.from({ length: 1_000_000 }, (_, i) => Math.floor(i / 2))
removeDoubles(list)
assert.equal(list.length, 500_000)
assert.equal(list[499_999], 499_999)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "squeeze-the-text",
    title: "Squeeze the text",
    assignment:
      'Texts with many equal letters in a row can be written shorter. Write `squeeze`, which replaces every such row with the letter and how many there are. So `"aaabcc"` becomes `"a3bc2"`.\n\n- A letter on its own gets no number.\n- A row can be longer than 9: twelve times an `x` becomes `"x12"`.\n- If a letter comes back later, that\'s a new row: `"aaba"` becomes `"a2ba"`.\n- An empty text stays empty.\n\nThere are only letters in the text. Capitals are different letters.',
    starter: `function squeeze(text: string): string {
  throw new Error("todo")
}

console.log(squeeze("aaabcc"))
`,
    solution: `function squeeze(text: string): string {
  const parts: string[] = []
  let start = 0
  while (start < text.length) {
    let end = start
    while (end < text.length && text[end] === text[start]) end++
    const count = end - start
    parts.push(text[start])
    if (count > 1) parts.push(String(count))
    start = end
  }
  return parts.join("")
}

console.log(squeeze("aaabcc"))
`,
    checks: {
      tests: [
        {
          label: "Counts the letters in a row",
          code: `assert.equal(squeeze("aaabcc"), "a3bc2")
assert.equal(squeeze("zzz"), "z3")`,
        },
        {
          label: "Gives single letters no number",
          code: `assert.equal(squeeze("abc"), "abc")
assert.equal(squeeze("aAa"), "aAa")`,
        },
        {
          label: "Starts counting again if a letter comes back",
          code: `assert.equal(squeeze("aaba"), "a2ba")
assert.equal(squeeze("aabbaa"), "a2b2a2")`,
        },
        {
          label: "Works with rows longer than 9",
          code: `assert.equal(squeeze("x".repeat(12) + "y"), "x12y")`,
        },
        {
          label: "Leaves an empty text empty",
          code: `assert.equal(squeeze(""), "")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-both-ends",
    title: "From both ends",
    steps: [
      {
        text: "Which two of these prices add up to exactly 10? Trying every pair works, but it's O(n²). We can do better, because the prices are sorted.",
        code: `function pair(prices: number[], total: number) {
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      const sum = prices[i] + prices[j]
      if (sum === total) return [prices[i], prices[j]]
    }
  }
}

console.log(pair([1, 3, 4, 6, 8, 11], 10))`,
        focus: [2, 3, 10],
        seconds: 10,
      },
      {
        text: "We put one pointer at each end, and add up those two. That's 1 + 11, so 12.",
        code: `function pair(prices: number[], total: number) {
  let left = 0
  let right = prices.length - 1
  const sum = prices[left] + prices[right]
  console.log(prices[left], prices[right], sum)
}

pair([1, 3, 4, 6, 8, 11], 10)`,
        focus: [2, 3, 4],
        seconds: 8,
      },
      {
        text: "12 is too high, even though 11 is together with the lowest price. So 11 can't be part of any pair. We leave it out, by moving `right` one place.",
        code: `function pair(prices: number[], total: number) {
  let left = 0
  let right = prices.length - 1
  while (left < right) {
    const sum = prices[left] + prices[right]
    console.log(prices[left], prices[right], sum)
    if (sum > total) right--
    else break
  }
}

pair([1, 3, 4, 6, 8, 11], 10)`,
        focus: [4, 7],
        seconds: 12,
      },
      {
        text: "1 + 8 is 9, and that's too low. 8 is the highest price left, so 1 can't be part of any pair either. Now `left` moves. After a few more steps we find 4 and 6.",
        code: `function pair(prices: number[], total: number) {
  let left = 0
  let right = prices.length - 1
  while (left < right) {
    const sum = prices[left] + prices[right]
    console.log(prices[left], prices[right], sum)
    if (sum === total) return [prices[left], prices[right]]
    if (sum > total) right--
    else left++
  }
}

console.log(pair([1, 3, 4, 6, 8, 11], 10))`,
        focus: [7, 8, 9],
        seconds: 13,
      },
      {
        text: "Each step leaves out one price for good, so there are at most `n` steps. That's O(n). Ask yourself this question each time: which of the two can I leave out, and why?",
        code: `function pair(prices: number[], total: number) {
  let left = 0
  let right = prices.length - 1
  while (left < right) {
    const sum = prices[left] + prices[right]
    if (sum === total) return [prices[left], prices[right]]
    if (sum > total) right--
    else left++
  }
}

console.log(pair([1, 3, 4, 6, 8, 11], 10))`,
        focus: [4, 7, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "almost-a-mirror",
    title: "Almost a mirror",
    assignment:
      'Some words are the same if you read them backwards, like `"level"`. That\'s called a palindrome. Write `almostMirror`, which says if a text is a palindrome, or becomes one when you leave out **at most one letter**.\n\n- `"level"` is `true`, without leaving anything out.\n- `"lemvel"` is `true`: leave out the `m`.\n- `"abcd"` is `false`.\n- A text with 0 or 1 letters is always `true`.\n\nTrying it for every letter is O(n²), and too slow for a long text. It can be done in O(n).',
    starter: `function almostMirror(text: string): boolean {
  throw new Error("todo")
}

console.log(almostMirror("lemvel"))
`,
    solution: `function almostMirror(text: string): boolean {
  let left = 0
  let right = text.length - 1
  while (left < right && text[left] === text[right]) {
    left++
    right--
  }
  // The first two that differ: one of them has to go.
  return (
    isMirror(text, left + 1, right) || isMirror(text, left, right - 1)
  )
}

function isMirror(text: string, left: number, right: number): boolean {
  while (left < right) {
    if (text[left] !== text[right]) return false
    left++
    right--
  }
  return true
}

console.log(almostMirror("lemvel"))
`,
    checks: {
      tests: [
        {
          label: "Says yes to a palindrome",
          code: `assert.equal(almostMirror("level"), true)
assert.equal(almostMirror("noon"), true)
assert.equal(almostMirror("a"), true)
assert.equal(almostMirror(""), true)`,
        },
        {
          label: "Leaves out one letter, on either side",
          code: `assert.equal(almostMirror("lemvel"), true)
assert.equal(almostMirror("levmel"), true)
assert.equal(almostMirror("xlevel"), true)
assert.equal(almostMirror("levelx"), true)`,
        },
        {
          label: "Says no if one letter isn't enough",
          code: `assert.equal(almostMirror("abcd"), false)
assert.equal(almostMirror("lemvnel"), false)`,
        },
        {
          label: "Tries both letters if they differ",
          code: `assert.equal(almostMirror("abbab"), true)
assert.equal(almostMirror("babba"), true)
assert.equal(almostMirror("ebcbbececabbacecbbcbe"), true)`,
        },
        {
          label: "Is fast with 500,000 letters",
          code: `const side = "a".repeat(250_000)
assert.equal(almostMirror(side + "xyz" + side), false)
assert.equal(almostMirror(side + "xy" + side), true)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-largest-banner",
    title: "The largest banner",
    assignment:
      "There's a row of poles, 1 metre apart, and each has its own height. You hang a banner between two of them. It reaches from one pole to the other and down to the ground, and it can't be higher than the lowest of the two. The poles in between don't matter.\n\nWrite `largestBanner`, which returns the largest surface you can get. For `[2, 5, 3, 6, 1, 4]` that's 16: the poles of 5 and 4 metres are 4 metres apart, so it's 4 wide and 4 high.\n\n- With fewer than two poles, the answer is 0.\n- It has to be O(n), so you can't try every pair.",
    starter: `function largestBanner(poles: number[]): number {
  throw new Error("todo")
}

console.log(largestBanner([2, 5, 3, 6, 1, 4]))
`,
    solution: `function largestBanner(poles: number[]): number {
  let left = 0
  let right = poles.length - 1
  let largest = 0
  while (left < right) {
    const height = Math.min(poles[left], poles[right])
    largest = Math.max(largest, height * (right - left))
    // The lowest pole can't do better: every other banner is less wide.
    if (poles[left] < poles[right]) left++
    else right--
  }
  return largest
}

console.log(largestBanner([2, 5, 3, 6, 1, 4]))
`,
    checks: {
      tests: [
        {
          label: "Finds the largest banner",
          code: `assert.equal(largestBanner([2, 5, 3, 6, 1, 4]), 16)
assert.equal(largestBanner([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49)`,
        },
        {
          label: "Finds two high poles close together",
          code: `assert.equal(largestBanner([1, 1, 50, 50, 1, 1]), 50)
assert.equal(largestBanner([1, 2, 30, 1, 40, 3]), 60)`,
        },
        {
          label: "Uses the outer poles if all are equally high",
          code: `assert.equal(largestBanner([3, 3, 3, 3]), 9)`,
        },
        {
          label: "Returns 0 with fewer than two poles",
          code: `assert.equal(largestBanner([]), 0)
assert.equal(largestBanner([9]), 0)`,
        },
        {
          label: "Is fast with 500,000 poles",
          code: `const poles = Array.from({ length: 500_000 }, () => 2)
assert.equal(largestBanner(poles), 999_998)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-sliding-window",
    title: "A sliding window",
    steps: [
      {
        text: "How much did we sell in each stretch of 3 days? This adds up 3 days for every starting day. For `n` days and stretches of `k` days, that's O(n × k).",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

for (let start = 0; start + days <= sold.length; start++) {
  let total = 0
  for (let day = start; day < start + days; day++) {
    total += sold[day]
  }
  console.log(sold.slice(start, start + days), total)
}`,
        focus: [4, 6, 7],
        seconds: 11,
      },
      {
        text: "Look at the first two: 4, 2, 7 and 2, 7, 1. They share the 2 and the 7, but we add those up again. With stretches of 100 days, they'd even share 99.",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

for (let start = 0; start + days <= sold.length; start++) {
  let total = 0
  for (let day = start; day < start + days; day++) {
    total += sold[day]
  }
  console.log(sold.slice(start, start + days), total)
}`,
        focus: [5, 6, 7, 8],
        seconds: 11,
      },
      {
        text: "So we keep one total. In every round, the new day is added.",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

let total = 0
for (let day = 0; day < sold.length; day++) {
  total += sold[day]
  console.log("day", day, "total", total)
}`,
        focus: [4, 6],
        seconds: 7,
      },
      {
        text: "From day 3 on, there's one too many in it. We take off the oldest, which is 3 days back. It's like a window that slides over the list.",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

let total = 0
for (let day = 0; day < sold.length; day++) {
  total += sold[day]
  if (day >= days) total -= sold[day - days]
  console.log("day", day, "total", total)
}`,
        focus: [7],
        seconds: 10,
      },
      {
        text: "On days 0 and 1 the window isn't full yet, so we skip those. What's left are the same four totals: 13, 10, 13 and 9.",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

let total = 0
for (let day = 0; day < sold.length; day++) {
  total += sold[day]
  if (day >= days) total -= sold[day - days]
  if (day >= days - 1) console.log(total)
}`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "Each day is added once, and taken off at most once. So this is O(n), and it doesn't matter anymore how wide the window is.",
        code: `const sold = [4, 2, 7, 1, 5, 3]
const days = 3

let total = 0
for (let day = 0; day < sold.length; day++) {
  total += sold[day]
  if (day >= days) total -= sold[day - days]
  if (day >= days - 1) console.log(total)
}`,
        focus: [6, 7],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-busiest-days",
    title: "The busiest days",
    assignment:
      "A museum wants to know when it needs more people at the desk. Write `busiest`. It gets the number of visitors per day and a number of days, and returns **on which day the busiest stretch of that length starts**, counting from 0.\n\n`busiest([4, 2, 7, 6, 1], 2)` is 2, because days 2 and 3 have 13 visitors together.\n\n- If two stretches are equally busy, return the first one.\n- `days` is at least 1, and never more than the number of days in the list.\n- It has to be O(n), also if the stretch is very long.",
    starter: `function busiest(visitors: number[], days: number): number {
  throw new Error("todo")
}

console.log(busiest([4, 2, 7, 6, 1], 2))
`,
    solution: `function busiest(visitors: number[], days: number): number {
  let total = 0
  let most = -1
  let start = 0
  for (let day = 0; day < visitors.length; day++) {
    total += visitors[day]
    if (day >= days) total -= visitors[day - days]
    if (day >= days - 1 && total > most) {
      most = total
      start = day - days + 1
    }
  }
  return start
}

console.log(busiest([4, 2, 7, 6, 1], 2))
`,
    checks: {
      tests: [
        {
          label: "Finds the start of the busiest stretch",
          code: `assert.equal(busiest([4, 2, 7, 6, 1], 2), 2)
assert.equal(busiest([1, 2, 3, 4, 5], 3), 2)
assert.equal(busiest([9, 9, 1, 1, 1], 2), 0)`,
        },
        {
          label: "Picks the first if two are equally busy",
          code: `assert.equal(busiest([3, 5, 1, 5, 3], 2), 0)
assert.equal(busiest([0, 0, 0], 1), 0)`,
        },
        {
          label: "Works for one day, and for all days",
          code: `assert.equal(busiest([2, 8, 3], 1), 1)
assert.equal(busiest([2, 8, 3], 3), 0)`,
        },
        {
          label: "Is fast with a stretch of 300,000 days",
          code: `const visitors = Array.from({ length: 600_000 }, (_, day) => (day < 200_000 ? 1 : 2))
assert.equal(busiest(visitors, 300_000), 200_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-window-that-stretches",
    title: "A window that stretches",
    steps: [
      {
        text: "How many songs in a row can we play in 8 minutes? Now we don't know how wide the window is. We start by adding songs on the right.",
        code: `const songs = [3, 5, 2, 4, 1, 6]
const minutes = 8

let total = 0
for (let right = 0; right < songs.length; right++) {
  total += songs[right]
  console.log(songs.slice(0, right + 1), total)
}`,
        focus: [5, 6],
        seconds: 10,
      },
      {
        text: "With the third song, it's 10 minutes. That's too long. So as long as it doesn't fit, we take off songs on the left. The window shrinks.",
        code: `const songs = [3, 5, 2, 4, 1, 6]
const minutes = 8

let total = 0
let left = 0
for (let right = 0; right < songs.length; right++) {
  total += songs[right]
  while (total > minutes) {
    total -= songs[left]
    left++
  }
  console.log(songs.slice(left, right + 1), total)
}`,
        focus: [5, 8, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "After that, the window always fits. We remember how long the longest one was: 3 songs. `right - left + 1` is the number of songs in it.",
        code: `const songs = [3, 5, 2, 4, 1, 6]
const minutes = 8

let total = 0
let left = 0
let longest = 0
for (let right = 0; right < songs.length; right++) {
  total += songs[right]
  while (total > minutes) {
    total -= songs[left]
    left++
  }
  longest = Math.max(longest, right - left + 1)
}
console.log(longest)`,
        focus: [6, 13, 15],
        seconds: 11,
      },
      {
        text: "There's a loop in a loop here, but it's not O(n²). `left` never goes back, so each song is taken off at most once. All rounds of the inner loop together are at most `n` steps.",
        code: `const songs = [3, 5, 2, 4, 1, 6]
const minutes = 8

let total = 0
let left = 0
let longest = 0
for (let right = 0; right < songs.length; right++) {
  total += songs[right]
  while (total > minutes) {
    total -= songs[left]
    left++
  }
  longest = Math.max(longest, right - left + 1)
}
console.log(longest)`,
        focus: [9, 10, 11, 12],
        seconds: 13,
      },
      {
        text: "This works because a longer window never takes less time. If it's too long now, adding a song won't help. With negative numbers that isn't true, and you'd need another way.",
        code: `const songs = [3, 5, 2, 4, 1, 6]
const minutes = 8

let total = 0
let left = 0
let longest = 0
for (let right = 0; right < songs.length; right++) {
  total += songs[right]
  while (total > minutes) {
    total -= songs[left]
    left++
  }
  longest = Math.max(longest, right - left + 1)
}
console.log(longest)`,
        focus: [8, 9],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "keep-the-streak",
    title: "Keep the streak",
    assignment:
      "An app counts how many days in a row you've practised. But everyone is ill sometimes, so you may miss a few days without losing your streak.\n\nWrite `longestStreak`. It gets a list with `true` for every day you practised, and how many missed days are allowed. It returns the length of the longest streak, **including** those missed days.\n\nFor `[true, false, true, true, false, false, true]` with 1 missed day, it's 4: the first four days.\n\n- With 0 allowed, only days in a row with `true` count.\n- If more days are allowed than you missed, the whole list is one streak.\n- An empty list gives 0.\n- It has to be O(n).",
    starter: `function longestStreak(days: boolean[], allowed: number): number {
  throw new Error("todo")
}

const days = [true, false, true, true, false, false, true]
console.log(longestStreak(days, 1))
`,
    solution: `function longestStreak(days: boolean[], allowed: number): number {
  let missed = 0
  let left = 0
  let longest = 0
  for (let right = 0; right < days.length; right++) {
    if (!days[right]) missed++
    while (missed > allowed) {
      if (!days[left]) missed--
      left++
    }
    longest = Math.max(longest, right - left + 1)
  }
  return longest
}

const days = [true, false, true, true, false, false, true]
console.log(longestStreak(days, 1))
`,
    checks: {
      tests: [
        {
          label: "Allows a few missed days",
          code: `assert.equal(longestStreak([true, false, true, true, false, false, true], 1), 4)
assert.equal(longestStreak([true, false, true, true, false, false, true], 2), 5)`,
        },
        {
          label: "Works if no missed days are allowed",
          code: `assert.equal(longestStreak([true, false, true, true, false], 0), 2)
assert.equal(longestStreak([false, false], 0), 0)`,
        },
        {
          label: "Counts missed days as part of the streak",
          code: `assert.equal(longestStreak([false, false, false], 2), 2)
assert.equal(longestStreak([false, true, false], 5), 3)`,
        },
        {
          label: "Returns 0 for an empty list",
          code: `assert.equal(longestStreak([], 3), 0)`,
        },
        {
          label: "Is fast with 600,000 days",
          code: `const days = Array.from({ length: 600_000 }, (_, day) => day % 2 === 0)
assert.equal(longestStreak(days, 150_000), 300_001)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "enough-rain",
    title: "Enough rain",
    assignment:
      "A garden needs a certain amount of rain. Write `shortestStretch`, which returns the smallest number of days in a row with **at least** that much rain together.\n\n`shortestStretch([1, 4, 2, 6, 3, 1], 9)` is 2, because 6 + 3 is 9.\n\n- If all the rain together isn't enough, return 0.\n- `rain` has no negative numbers, but there are dry days with 0.\n- `needed` is at least 1.\n- It has to be O(n).\n\nIt looks like the songs, but now you want the smallest window. Think about when it's allowed to shrink, and when you have to look at its length.",
    starter: `function shortestStretch(rain: number[], needed: number): number {
  throw new Error("todo")
}

console.log(shortestStretch([1, 4, 2, 6, 3, 1], 9))
`,
    solution: `function shortestStretch(rain: number[], needed: number): number {
  let total = 0
  let left = 0
  let shortest = Infinity
  for (let right = 0; right < rain.length; right++) {
    total += rain[right]
    // Every window that has enough counts, so look before it shrinks.
    while (total >= needed) {
      shortest = Math.min(shortest, right - left + 1)
      total -= rain[left]
      left++
    }
  }
  return shortest === Infinity ? 0 : shortest
}

console.log(shortestStretch([1, 4, 2, 6, 3, 1], 9))
`,
    checks: {
      tests: [
        {
          label: "Finds the shortest stretch",
          code: `assert.equal(shortestStretch([1, 4, 2, 6, 3, 1], 9), 2)
assert.equal(shortestStretch([5, 1, 1, 1, 5, 4], 8), 2)`,
        },
        {
          label: "Accepts more rain than needed",
          code: `assert.equal(shortestStretch([1, 1, 20, 1], 7), 1)
assert.equal(shortestStretch([4, 4, 4], 7), 2)`,
        },
        {
          label: "Works with dry days",
          code: `assert.equal(shortestStretch([3, 0, 0, 3, 0, 2], 5), 3)`,
        },
        {
          label: "Returns 0 if there isn't enough",
          code: `assert.equal(shortestStretch([1, 2, 3], 7), 0)
assert.equal(shortestStretch([], 1), 0)
assert.equal(shortestStretch([1, 2, 3], 6), 3)`,
        },
        {
          label: "Is fast with 600,000 days",
          code: `const rain = Array.from({ length: 600_000 }, () => 1)
assert.equal(shortestStretch(rain, 300_000), 300_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "totals-up-to-here",
    title: "Totals up to here",
    steps: [
      {
        text: "How many kilometres did we walk from day 1 up to and including day 3? One loop gives the answer. But if many people ask, you add up the same days again and again.",
        code: `const walked = [3, 5, 2, 8, 1]

function between(from: number, to: number) {
  let total = 0
  for (let day = from; day <= to; day++) total += walked[day]
  return total
}

console.log(between(1, 3), between(0, 4))`,
        focus: [4, 5, 6, 9],
        seconds: 12,
      },
      {
        text: "So we first make a second list, with the total up to each day. Before the first day, that's 0. These are called prefix sums.",
        code: `const walked = [3, 5, 2, 8, 1]

const totals = [0]
for (const distance of walked) {
  totals.push(totals[totals.length - 1] + distance)
}

console.log(totals)`,
        focus: [3, 4, 5, 8],
        seconds: 11,
      },
      {
        text: "`totals[4]` is everything up to and including day 3: 18. `totals[1]` is what came before day 1: 3. Take that off, and you have days 1 to 3: 15.",
        code: `const walked = [3, 5, 2, 8, 1]

const totals = [0]
for (const distance of walked) {
  totals.push(totals[totals.length - 1] + distance)
}

console.log(totals[4], totals[1], totals[4] - totals[1])`,
        focus: [8],
        seconds: 12,
      },
      {
        text: "That works for every question. There's no loop in `between` anymore, so each answer is O(1). Making the list is O(n), but you do that only once.",
        code: `const walked = [3, 5, 2, 8, 1]

const totals = [0]
for (const distance of walked) {
  totals.push(totals[totals.length - 1] + distance)
}

function between(from: number, to: number) {
  return totals[to + 1] - totals[from]
}

console.log(between(1, 3), between(0, 4))`,
        focus: [8, 9, 10],
        seconds: 11,
      },
      {
        text: "It also works the other way around. From the totals you get the days back, by subtracting neighbours. So a list of changes and a list of totals tell you the same thing.",
        code: `const walked = [3, 5, 2, 8, 1]

const totals = [0]
for (const distance of walked) {
  totals.push(totals[totals.length - 1] + distance)
}

const changes: number[] = []
for (let i = 1; i < totals.length; i++) {
  changes.push(totals[i] - totals[i - 1])
}
console.log(totals, changes)`,
        focus: [8, 9, 10, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "on-the-bus",
    title: "On the bus",
    assignment:
      "Write `onTheBus`. It gets the number of stops, and a list of trips. Someone gets on at `from`, and gets off at `to`. It returns how many people are on the bus when it leaves each stop.\n\nWith 5 stops, and trips from 0 to 3 and from 1 to 4, that's `[1, 2, 2, 1, 0]`. At stop 3 the first person gets off, so they don't count there anymore.\n\n- Stops count from 0, and `from` is always before `to`.\n- Without trips, the bus is empty at every stop.\n- Trips aren't in any order.\n- Going past every stop of every trip is too slow: there can be hundreds of thousands of both. Aim for O(stops + trips).",
    starter: `type Trip = { from: number; to: number }

function onTheBus(stops: number, trips: Trip[]): number[] {
  throw new Error("todo")
}

const trips = [
  { from: 0, to: 3 },
  { from: 1, to: 4 },
]
console.log(onTheBus(5, trips))
`,
    solution: `type Trip = { from: number; to: number }

function onTheBus(stops: number, trips: Trip[]): number[] {
  // First only what changes at each stop.
  const changes: number[] = new Array(stops).fill(0)
  for (const { from, to } of trips) {
    changes[from]++
    changes[to]--
  }

  const people: number[] = []
  let total = 0
  for (const change of changes) {
    total += change
    people.push(total)
  }
  return people
}

const trips = [
  { from: 0, to: 3 },
  { from: 1, to: 4 },
]
console.log(onTheBus(5, trips))
`,
    checks: {
      tests: [
        {
          label: "Counts the people after each stop",
          code: `assert.deepEqual(onTheBus(5, [{ from: 0, to: 3 }, { from: 1, to: 4 }]), [1, 2, 2, 1, 0])
assert.deepEqual(onTheBus(6, [{ from: 4, to: 5 }, { from: 1, to: 2 }]), [0, 1, 0, 0, 1, 0])`,
        },
        {
          label: "Works if people get on and off together",
          code: `const trips = [{ from: 0, to: 2 }, { from: 0, to: 2 }, { from: 2, to: 3 }]
assert.deepEqual(onTheBus(4, trips), [2, 2, 1, 0])`,
        },
        {
          label: "Is empty without trips",
          code: `assert.deepEqual(onTheBus(3, []), [0, 0, 0])`,
        },
        {
          label: "Is fast with 400,000 stops and trips",
          code: `const trips = Array.from({ length: 400_000 }, () => ({ from: 0, to: 399_999 }))
const people = onTheBus(400_000, trips)
assert.equal(people.length, 400_000)
assert.equal(people[200_000], 400_000)
assert.equal(people[399_999], 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "rows-and-columns",
    title: "Rows and columns",
    steps: [
      {
        text: "A list of rows is called a matrix, or a grid. First you pick the row, then the column. Both count from 0, so this is 6.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

console.log(grid[1][2])`,
        focus: [1, 2, 3, 4, 5, 7],
        seconds: 9,
      },
      {
        text: "With a loop in a loop you visit every value. If the outer loop goes over the rows, you read it like a page: from left to right, and then down.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

const seen: number[] = []
for (let row = 0; row < grid.length; row++) {
  for (let col = 0; col < grid[row].length; col++) {
    seen.push(grid[row][col])
  }
}
console.log(...seen)`,
        focus: [8, 9, 10],
        seconds: 11,
      },
      {
        text: "Turn the loops around, and you go down each column first. The number of steps stays the same: rows times columns.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

const seen: number[] = []
for (let col = 0; col < grid[0].length; col++) {
  for (let row = 0; row < grid.length; row++) {
    seen.push(grid[row][col])
  }
}
console.log(...seen)`,
        focus: [8, 9],
        seconds: 10,
      },
      {
        text: "On the diagonal from the top left, the row and the column are the same. The other side of that line is a mirror image: `[0][2]` is opposite `[2][0]`.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

console.log(grid[0][0], grid[1][1], grid[2][2])
console.log(grid[0][2], grid[2][0])`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "If you trade all those pairs, rows become columns. The inner loop only visits one side of the diagonal. If it visited both, it would trade every pair twice, and nothing would change.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

for (let row = 0; row < grid.length; row++) {
  for (let col = row + 1; col < grid.length; col++) {
    const old = grid[row][col]
    grid[row][col] = grid[col][row]
    grid[col][row] = old
  }
}
console.log(grid)`,
        focus: [8, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "This is called transposing. We did it in place, which is only possible if there are as many rows as columns.",
        code: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

for (let row = 0; row < grid.length; row++) {
  for (let col = row + 1; col < grid.length; col++) {
    const old = grid[row][col]
    grid[row][col] = grid[col][row]
    grid[col][row] = old
  }
}
console.log(grid)`,
        focus: [14],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-quarter-turn",
    title: "A quarter turn",
    assignment:
      "Write `turn`. It turns a square photo a quarter to the right, so what was on the left is now at the top. The photo is a grid with as many rows as columns.\n\n```\n1 2 3      7 4 1\n4 5 6  ->  8 5 2\n7 8 9      9 6 3\n```\n\nChange the photo itself, and return nothing. Don't make a second grid: a large photo might not fit in memory twice. It has to work for even and odd sizes, and for a photo with 1 row.\n\nYou don't have to put every value in its new place at once. You can also do it in two simple steps.",
    starter: `function turn(photo: number[][]): void {
  throw new Error("todo")
}

const photo = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]
turn(photo)
console.log(photo)
`,
    solution: `function turn(photo: number[][]): void {
  for (let row = 0; row < photo.length; row++) {
    for (let col = row + 1; col < photo.length; col++) {
      const old = photo[row][col]
      photo[row][col] = photo[col][row]
      photo[col][row] = old
    }
  }
  // The rows are right now, but still from back to front.
  for (const row of photo) row.reverse()
}

const photo = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]
turn(photo)
console.log(photo)
`,
    checks: {
      tests: [
        {
          label: "Turns a photo with an odd size",
          code: `const photo = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
turn(photo)
assert.deepEqual(photo, [[7, 4, 1], [8, 5, 2], [9, 6, 3]])`,
        },
        {
          label: "Turns a photo with an even size",
          code: `const photo = [[1, 2], [3, 4]]
turn(photo)
assert.deepEqual(photo, [[3, 1], [4, 2]])`,
        },
        {
          label: "Leaves a photo with 1 row as it is",
          code: `const photo = [[5]]
turn(photo)
assert.deepEqual(photo, [[5]])`,
        },
        {
          label: "Is back where it started after four turns",
          code: `const make = () => Array.from({ length: 4 }, (_, row) => [0, 1, 2, 3].map((col) => row * 4 + col))
const photo = make()
turn(photo)
assert.deepEqual(photo[0], [12, 8, 4, 0])
turn(photo)
turn(photo)
turn(photo)
assert.deepEqual(photo, make())`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "where-to-dig",
    title: "Where to dig",
    assignment:
      "The last one, and the hardest. A map shows how much you earn by digging in each place. Some places cost money, and are negative. You may dig one square hole of `size` by `size` places.\n\nWrite `bestHole`, which returns how much the best hole earns. With `size` 2, this map gives 14, from the four places at the bottom right:\n\n```\n1  2  0\n4 -5  3\n2  6 10\n```\n\n- You have to dig, so if every hole costs money, the answer is negative.\n- The hole has to fit on the map. `size` is at least 1, and at least one hole fits.\n- The map isn't always square.\n- The checks have a map of 1,500 by 1,500 and a hole of 700 by 700. Adding up all the places of every hole takes far too long. The number of steps shouldn't depend on `size`.\n\nFirst think of a map with only one row. Then ask yourself how several rows could become one.",
    starter: `function bestHole(map: number[][], size: number): number {
  throw new Error("todo")
}

const map = [
  [1, 2, 0],
  [4, -5, 3],
  [2, 6, 10],
]
console.log(bestHole(map, 2))
`,
    solution: `function bestHole(map: number[][], size: number): number {
  // For each column, the total of the last \`size\` rows: a window going down.
  const columns: number[] = new Array(map[0].length).fill(0)
  let best = -Infinity

  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < columns.length; col++) {
      columns[col] += map[row][col]
      if (row >= size) columns[col] -= map[row - size][col]
    }
    if (row < size - 1) continue

    // And a second window, going to the right over those totals.
    let total = 0
    for (let col = 0; col < columns.length; col++) {
      total += columns[col]
      if (col >= size) total -= columns[col - size]
      if (col >= size - 1) best = Math.max(best, total)
    }
  }
  return best
}

const map = [
  [1, 2, 0],
  [4, -5, 3],
  [2, 6, 10],
]
console.log(bestHole(map, 2))
`,
    checks: {
      tests: [
        {
          label: "Finds the best hole",
          code: `assert.equal(bestHole([[1, 2, 0], [4, -5, 3], [2, 6, 10]], 2), 14)
assert.equal(bestHole([[5, 5, 0], [5, 5, 0], [0, 0, 9]], 2), 20)`,
        },
        {
          label: "Works with a hole of 1 place, or the whole map",
          code: `assert.equal(bestHole([[1, 2], [8, 3]], 1), 8)
assert.equal(bestHole([[1, 2], [8, 3]], 2), 14)`,
        },
        {
          label: "Returns a negative number if every hole costs money",
          code: `assert.equal(bestHole([[-4, -2], [-3, -9]], 1), -2)`,
        },
        {
          label: "Works if the map isn't square",
          code: `assert.equal(bestHole([[1, 1, 1, 6, 1], [1, 1, 1, 1, 7]], 2), 15)
assert.equal(bestHole([[1, 1], [9, 1], [1, 9], [1, 1]], 2), 20)`,
        },
        {
          label: "Is fast with a large map and a large hole",
          code: `const map = Array.from({ length: 1500 }, (_, row) =>
  Array.from({ length: 1500 }, (_, col) => (row >= 800 && col >= 800 ? 2 : 1))
)
assert.equal(bestHole(map, 700), 980_000)`,
        },
      ],
    },
  },
]
