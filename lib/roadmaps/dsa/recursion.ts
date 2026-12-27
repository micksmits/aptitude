import type { Item } from "@/lib/roadmaps/types"

export const recursion: Item[] = [
  {
    kind: "lesson",
    slug: "a-function-that-calls-itself",
    title: "A function that calls itself",
    steps: [
      {
        text: "We want to add up 3 + 2 + 1. This function can only do the easiest case: for 0, the total is 0.",
        code: `function total(n: number): number {
  if (n === 0) return 0
  return NaN // No idea yet.
}

console.log(total(0), total(3))`,
        focus: [2],
        seconds: 8,
      },
      {
        text: "For 3, it's 3 plus the total of 2. And there's already a function that gives us the total of 2: this one. A function that calls itself is called recursive.",
        code: `function total(n: number): number {
  if (n === 0) return 0
  return n + total(n - 1)
}

console.log(total(0), total(3))`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "`total(3)` asks `total(2)`, which asks `total(1)`, which asks `total(0)`. That one doesn't ask anyone. This is the base case: the version that's so small that you know the answer.",
        code: `function total(n: number): number {
  console.log("total of", n)
  if (n === 0) return 0
  return n + total(n - 1)
}

console.log(total(3))`,
        focus: [2, 3],
        seconds: 12,
      },
      {
        text: "If a call never gets to the base case, it goes on forever. From 2.5 you get 1.5, 0.5 and -0.5, but never exactly 0. After thousands of calls, JavaScript stops with an error.",
        code: `function total(n: number): number {
  if (n === 0) return 0
  return n + total(n - 1)
}

try {
  total(2.5)
} catch (error) {
  console.log(String(error))
}`,
        focus: [2, 7, 9],
        seconds: 12,
      },
      {
        text: "So check two things. Is there a base case? And does every call get closer to it, without jumping over it? With `<=`, this one can't miss.",
        code: `function total(n: number): number {
  if (n <= 0) return 0
  return n + total(n - 1)
}

console.log(total(3), total(2.5))`,
        focus: [2, 3],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "two-steps-at-a-time",
    title: "Two steps at a time",
    assignment:
      "Someone walks up the stairs, two steps at a time. If there's only one step left, that takes one more jump. `jumps` should say how many jumps you need: 3 for 6 steps, and also 3 for 5 steps.\n\nIt works for 6, but for 5 you get an error. Run it, find out why, and fix it. For 0 steps, the answer is 0.",
    starter: `console.log(jumps(6))
console.log(jumps(5))

function jumps(steps: number): number {
  if (steps === 0) return 0
  return 1 + jumps(steps - 2)
}
`,
    solution: `console.log(jumps(6))
console.log(jumps(5))

function jumps(steps: number): number {
  if (steps <= 0) return 0
  return 1 + jumps(steps - 2)
}
`,
    checks: {
      tests: [
        {
          label: "Works for an even number of steps",
          code: `assert.equal(jumps(6), 3)
assert.equal(jumps(2), 1)`,
        },
        {
          label: "Works for an odd number of steps",
          code: `assert.equal(jumps(5), 3)
assert.equal(jumps(1), 1)
assert.equal(jumps(101), 51)`,
        },
        {
          label: "Needs no jumps for 0 steps",
          code: `assert.equal(jumps(0), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-call-stack",
    title: "The call stack",
    steps: [
      {
        text: "You open a Russian doll. In it is a smaller one, so you open that one too. Doll 1 is the smallest.",
        code: `function open(doll: number) {
  console.log("open", doll)
  if (doll > 1) open(doll - 1)
}

open(3)`,
        focus: [2, 3],
        seconds: 8,
      },
      {
        text: "Now we also close them. The line after the call only runs when that call is done. So the dolls close the other way around: 1, 2, 3.",
        code: `function open(doll: number) {
  console.log("open", doll)
  if (doll > 1) open(doll - 1)
  console.log("close", doll)
}

open(3)`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "In the meantime, `open(3)` is waiting, and it still knows that its own `doll` is 3. Every call has its own variables. This `opened` shows which calls are busy.",
        code: `const opened: number[] = []

function open(doll: number) {
  opened.push(doll)
  console.log(opened)
  if (doll > 1) open(doll - 1)
  opened.pop()
}

open(3)`,
        focus: [1, 4, 5, 7],
        seconds: 11,
      },
      {
        text: "Last in, first out: the call that started last is the first to finish. JavaScript keeps such a stack too, with all calls that are still busy. That's the call stack.",
        code: `const opened: number[] = []

function open(doll: number) {
  opened.push(doll)
  console.log(opened)
  if (doll > 1) open(doll - 1)
  opened.pop()
}

open(3)`,
        focus: [4, 6, 7],
        seconds: 11,
      },
      {
        text: "Every call that waits takes some memory, and the call stack has a fixed size. Without a base case you see where it ends: usually after about ten thousand calls. That's a stack overflow.",
        code: `let calls = 0

function open(doll: number) {
  calls++
  open(doll - 1)
}

try {
  open(3)
} catch (error) {
  console.log(calls, String(error))
}`,
        focus: [5, 9, 11],
        seconds: 12,
      },
      {
        text: "So look at how deep the calls go, not only at how many there are. A depth of 20 is nothing. One call inside another for each of a million values doesn't work.",
        code: `let calls = 0

function open(doll: number) {
  calls++
  if (doll > 1) open(doll - 1)
}

for (let i = 0; i < 1000; i++) open(20)
console.log(calls)`,
        focus: [5, 8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "zeros-and-ones",
    title: "Zeros and ones",
    assignment:
      "A computer writes numbers with only zeros and ones: binary. From right to left, the digits are worth 1, 2, 4, 8, and so on. So 13 is `1101`, because it's 8 + 4 + 1.\n\nWrite `binary`. It gets a whole number of 0 or more, and returns its binary digits as a text.\n\n- The last digit is `n % 2`.\n- `binary(0)` is `0`, but other numbers never start with a 0.\n- Use recursion, and not `toString(2)`.\n\nBefore you start: which smaller number has the same digits as 13, except for the last one?",
    starter: `console.log(binary(13)) // 1101
console.log(binary(0)) // 0

function binary(n: number): string {
  throw new Error("todo")
}
`,
    solution: `console.log(binary(13)) // 1101
console.log(binary(0)) // 0

function binary(n: number): string {
  if (n < 2) return String(n)
  return binary(Math.floor(n / 2)) + (n % 2)
}
`,
    checks: {
      tests: [
        {
          label: "Writes 0 and 1 as one digit",
          code: `assert.equal(binary(0), "0")
assert.equal(binary(1), "1")`,
        },
        {
          label: "Puts the digits in the right order",
          code: `assert.equal(binary(13), "1101")
assert.equal(binary(6), "110")
assert.equal(binary(2), "10")`,
        },
        {
          label: "Works with large numbers",
          code: `assert.equal(binary(1024), "10000000000")
assert.equal(binary(999_999_999_999), "1110100011010100101001010000111111111111")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "thinking-smaller",
    title: "Thinking smaller",
    steps: [
      {
        text: "Which box is the heaviest? With recursion, you don't think about all the steps. You start with the smallest version: with one box, it's that one.",
        code: `function heaviest(boxes: number[]): number {
  if (boxes.length === 1) return boxes[0]
  return NaN // No idea yet.
}

console.log(heaviest([4]))`,
        focus: [2],
        seconds: 10,
      },
      {
        text: "Then you ask: if someone gives me the answer for all boxes but the first, what do I still have to do? Don't think about how they do it. Just trust that it works.",
        code: `function heaviest(boxes: number[]): number {
  if (boxes.length === 1) return boxes[0]
  const rest = heaviest(boxes.slice(1))
  return NaN // Almost.
}

console.log(heaviest([4]))`,
        focus: [3],
        seconds: 11,
      },
      {
        text: "Only one comparison: my box or the heaviest of the rest. That's all of it. If it works for one box, it works for two, so also for three, and so on.",
        code: `function heaviest(boxes: number[]): number {
  if (boxes.length === 1) return boxes[0]
  const rest = heaviest(boxes.slice(1))
  return Math.max(boxes[0], rest)
}

console.log(heaviest([4, 9, 2, 7]))`,
        focus: [4],
        seconds: 11,
      },
      {
        text: "But `slice` copies the rest of the list in every call. All those copies together are O(n²). So leave the list alone, and pass along where you are.",
        code: `function heaviest(boxes: number[], from = 0): number {
  if (from === boxes.length - 1) return boxes[from]
  const rest = heaviest(boxes, from + 1)
  return Math.max(boxes[from], rest)
}

console.log(heaviest([4, 9, 2, 7]))`,
        focus: [1, 2, 3, 4],
        seconds: 11,
      },
      {
        text: "It still goes one call deeper for every box. You can also cut the list in half, and ask for the heaviest of both halves. `to` is the first index that no longer counts.",
        code: `function heaviest(
  boxes: number[],
  from = 0,
  to = boxes.length
): number {
  if (to - from === 1) return boxes[from]
  const middle = Math.floor((from + to) / 2)
  const left = heaviest(boxes, from, middle)
  const right = heaviest(boxes, middle, to)
  return Math.max(left, right)
}

console.log(heaviest([4, 9, 2, 7]))`,
        focus: [4, 7, 8, 9, 10],
        seconds: 12,
      },
      {
        text: "This still looks at every box once, so it's O(n). But if you keep halving a million boxes, you're down to one after 20 times. So the calls are only about 20 deep.",
        code: `function heaviest(
  boxes: number[],
  from = 0,
  to = boxes.length
): number {
  if (to - from === 1) return boxes[from]
  const middle = Math.floor((from + to) / 2)
  const left = heaviest(boxes, from, middle)
  const right = heaviest(boxes, middle, to)
  return Math.max(left, right)
}

const boxes = Array.from({ length: 1_000_000 }, (_, i) => i)
console.log(heaviest(boxes))`,
        focus: [13, 14],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "lines-on-a-ruler",
    title: "Lines on a ruler",
    assignment:
      "A ruler has long and short lines. The longest one is in the middle. Halfway on both sides is a line that is one shorter, and so on, until they have length 1:\n\n```\nruler(1)   1\nruler(2)   1 2 1\nruler(3)   1 2 1 3 1 2 1\n```\n\nWrite `ruler`. It gets the length of the longest line, and returns a list with the lengths of all lines, from left to right. For 0, that's an empty list.",
    starter: `console.log(ruler(3))

function ruler(longest: number): number[] {
  throw new Error("todo")
}
`,
    solution: `console.log(ruler(3))

function ruler(longest: number): number[] {
  if (longest === 0) return []
  const half = ruler(longest - 1)
  return [...half, longest, ...half]
}
`,
    checks: {
      tests: [
        {
          label: "Makes the smallest rulers",
          code: `assert.deepEqual(ruler(0), [])
assert.deepEqual(ruler(1), [1])`,
        },
        {
          label: "Puts the longest line in the middle",
          code: `assert.deepEqual(ruler(2), [1, 2, 1])
assert.deepEqual(ruler(3), [1, 2, 1, 3, 1, 2, 1])`,
        },
        {
          label: "Makes a ruler with 1023 lines",
          code: `const lines = ruler(10)
assert.equal(lines.length, 1023)
assert.equal(lines[511], 10)
assert.deepEqual(lines.slice(0, 8), [1, 2, 1, 3, 1, 2, 1, 4])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-tower",
    title: "The tower",
    assignment:
      'There are three poles. On one of them is a tower of discs, with the largest at the bottom and the smallest on top. You want to move the tower to another pole, but there are rules:\n\n- You move one disc at a time, always the top one of a pole.\n- A disc never goes on top of a smaller one.\n\nWrite `move`, which returns the shortest list of moves. A move is a text with two poles, like `A>C`. With 2 discs from A to C, that\'s `["A>B", "A>C", "B>C"]`. For 0 discs, it\'s an empty list.\n\n`from`, `to` and `spare` are the names of the poles: where the tower is, where it has to go, and the third one. Don\'t try to think of all the moves. When can the largest disc move, and where are the others at that moment?',
    starter: `console.log(move(2, "A", "C", "B"))

function move(
  discs: number,
  from: string,
  to: string,
  spare: string
): string[] {
  throw new Error("todo")
}
`,
    solution: `console.log(move(2, "A", "C", "B"))

function move(
  discs: number,
  from: string,
  to: string,
  spare: string
): string[] {
  if (discs === 0) return []
  return [
    ...move(discs - 1, from, spare, to),
    from + ">" + to,
    ...move(discs - 1, spare, to, from),
  ]
}
`,
    checks: {
      tests: [
        {
          label: "Moves no disc, or one",
          code: `assert.deepEqual(move(0, "A", "C", "B"), [])
assert.deepEqual(move(1, "A", "C", "B"), ["A>C"])`,
        },
        {
          label: "Moves two discs, also between other poles",
          code: `assert.deepEqual(move(2, "A", "C", "B"), ["A>B", "A>C", "B>C"])
assert.deepEqual(move(2, "B", "A", "C"), ["B>C", "B>A", "C>A"])`,
        },
        {
          label: "Moves three discs",
          code: `assert.deepEqual(
  move(3, "A", "C", "B"),
  ["A>C", "A>B", "C>B", "A>C", "B>A", "B>C", "A>C"]
)`,
        },
        {
          label: "Follows the rules with 10 discs",
          code: `const poles = { A: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1], B: [], C: [] }
const moves = move(10, "A", "C", "B")
for (const step of moves) {
  const [from, to] = step.split(">")
  const disc = poles[from].pop()
  assert(disc !== undefined, step + ": there is no disc on " + from)
  assert(
    poles[to].length === 0 || poles[to].at(-1) > disc,
    step + ": disc " + disc + " goes on top of a smaller one"
  )
  poles[to].push(disc)
}
assert.equal(poles.C.length, 10)
assert.equal(moves.length, 1023)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "things-inside-things",
    title: "Things inside things",
    steps: [
      {
        text: "People reply to a message, and to each other's replies. A message has a list of messages, so the type contains itself. It can be as deep as people like to argue.",
        code: `type Message = { text: string; replies: Message[] }

const cats: Message = { text: "Cats", replies: [] }
const birds: Message = { text: "Birds", replies: [] }
const dogs: Message = { text: "Dogs", replies: [birds] }
const top: Message = { text: "Pets?", replies: [cats, dogs] }

console.log(top.replies.length)`,
        focus: [1, 5, 6],
        seconds: 11,
      },
      {
        text: "How many messages are there? A loop over the replies misses “Birds”, because it's one level deeper. You'd need a loop for each level, and you don't know how many there are.",
        code: `type Message = { text: string; replies: Message[] }

const cats: Message = { text: "Cats", replies: [] }
const birds: Message = { text: "Birds", replies: [] }
const dogs: Message = { text: "Dogs", replies: [birds] }
const top: Message = { text: "Pets?", replies: [cats, dogs] }

function count(message: Message): number {
  let total = 1
  for (const reply of message.replies) total += 1
  return total
}

console.log(count(top))`,
        focus: [9, 10],
        seconds: 12,
      },
      {
        text: "But every reply is a message too, and we have a function that counts a message with all its replies. So call it. The shape of the function follows the shape of the data.",
        code: `type Message = { text: string; replies: Message[] }

const cats: Message = { text: "Cats", replies: [] }
const birds: Message = { text: "Birds", replies: [] }
const dogs: Message = { text: "Dogs", replies: [birds] }
const top: Message = { text: "Pets?", replies: [cats, dogs] }

function count(message: Message): number {
  let total = 1
  for (const reply of message.replies) total += count(reply)
  return total
}

console.log(count(top))`,
        focus: [10],
        seconds: 11,
      },
      {
        text: "There's no `if`, so where is the base case? It's a message without replies. The loop has nothing to do then, so there are no more calls.",
        code: `type Message = { text: string; replies: Message[] }

const cats: Message = { text: "Cats", replies: [] }
const birds: Message = { text: "Birds", replies: [] }
const dogs: Message = { text: "Dogs", replies: [birds] }
const top: Message = { text: "Pets?", replies: [cats, dogs] }

function count(message: Message): number {
  let total = 1
  for (const reply of message.replies) total += count(reply)
  return total
}

console.log(count(cats))`,
        focus: [3, 10, 14],
        seconds: 9,
      },
      {
        text: "If a call has to know something about where it is, pass it along. Here every level adds 1 to `depth`, so the replies move to the right.",
        code: `type Message = { text: string; replies: Message[] }

const cats: Message = { text: "Cats", replies: [] }
const birds: Message = { text: "Birds", replies: [] }
const dogs: Message = { text: "Dogs", replies: [birds] }
const top: Message = { text: "Pets?", replies: [cats, dogs] }

function show(message: Message, depth = 0) {
  console.log("  ".repeat(depth) + message.text)
  for (const reply of message.replies) show(reply, depth + 1)
}

show(top)`,
        focus: [8, 9, 10],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "where-is-that-file",
    title: "Where is that file",
    assignment:
      "You know what a file is called, but not where it is. Write `findFile`, which looks through a folder and everything in it. It returns the whole path, with a `/` between the names, like `home/photos/cat.png`. The path starts with the name of the folder that you pass in.\n\n- If the file isn't anywhere, return `null`.\n- The name can be there more than once. First look at the files in a folder itself. After that, go through its folders in order, and look through each of them completely before you go to the next.\n- Return the first one you find.",
    starter: `type Folder = { name: string; files: string[]; folders: Folder[] }

const home: Folder = {
  name: "home",
  files: ["todo.txt"],
  folders: [
    { name: "music", files: ["song.mp3"], folders: [] },
    { name: "photos", files: ["cat.png"], folders: [] },
  ],
}
console.log(findFile(home, "cat.png")) // home/photos/cat.png

function findFile(folder: Folder, file: string): string | null {
  throw new Error("todo")
}
`,
    solution: `type Folder = { name: string; files: string[]; folders: Folder[] }

const home: Folder = {
  name: "home",
  files: ["todo.txt"],
  folders: [
    { name: "music", files: ["song.mp3"], folders: [] },
    { name: "photos", files: ["cat.png"], folders: [] },
  ],
}
console.log(findFile(home, "cat.png")) // home/photos/cat.png

function findFile(folder: Folder, file: string): string | null {
  if (folder.files.includes(file)) return folder.name + "/" + file
  for (const inside of folder.folders) {
    const path = findFile(inside, file)
    if (path !== null) return folder.name + "/" + path
  }
  return null
}
`,
    checks: {
      tests: [
        {
          label: "Finds a file in the folder itself",
          code: `const folder = (name, files, ...folders) => ({ name, files, folders })
assert.equal(findFile(folder("a", ["x", "y"]), "y"), "a/y")`,
        },
        {
          label: "Finds a file deep inside, also in a later folder",
          code: `const folder = (name, files, ...folders) => ({ name, files, folders })
const deep = folder("b", ["p"], folder("c", ["q"]), folder("d", [], folder("e", ["z"])))
assert.equal(findFile(folder("a", ["x"], deep), "z"), "a/b/d/e/z")
assert.equal(findFile(folder("a", ["x"], deep, folder("f", ["w"])), "w"), "a/f/w")`,
        },
        {
          label: "Returns null if the file isn't there",
          code: `const folder = (name, files, ...folders) => ({ name, files, folders })
assert.equal(findFile(folder("a", []), "x"), null)
assert.equal(findFile(folder("a", ["x"], folder("b", ["y"])), "b"), null)`,
        },
        {
          label: "Returns the first one if there are more",
          code: `const folder = (name, files, ...folders) => ({ name, files, folders })
const b = folder("b", [], folder("c", ["x"]))
const d = folder("d", ["x"])
assert.equal(findFile(folder("a", ["x"], b, d), "x"), "a/x")
assert.equal(findFile(folder("a", [], b, d), "x"), "a/b/c/x")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-calls-to-a-loop",
    title: "From calls to a loop",
    steps: [
      {
        text: "This list has numbers in it, and lists with numbers, and so on. With recursion, adding everything up is easy.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  if (typeof item === "number") return item
  let total = 0
  for (const part of item) total += sum(part)
  return total
}

console.log(sum([1, [2, [3]], 4]))`,
        focus: [1, 4, 6],
        seconds: 9,
      },
      {
        text: "But now someone gives you a list that is 100,000 levels deep. Every level is a call that waits, and there's no room for that many on the call stack.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  if (typeof item === "number") return item
  let total = 0
  for (const part of item) total += sum(part)
  return total
}

let deep: Nested = 7
for (let i = 0; i < 100_000; i++) deep = [deep]
try {
  console.log(sum(deep))
} catch (error) {
  console.log(String(error))
}`,
        focus: [6, 10, 11],
        seconds: 11,
      },
      {
        text: "The call stack remembered what still had to be done. We can do that ourselves, with a stack in an array. That one isn't on the call stack, so it can grow much larger.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  const todo = [item]
  let total = 0
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") total += next
  }
  return total
}

console.log(sum(7))`,
        focus: [4, 6, 7, 8],
        seconds: 12,
      },
      {
        text: "If the next thing is a list, we don't call anything. We put everything in it on the stack, and the loop gets to it later.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  const todo = [item]
  let total = 0
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") total += next
    else for (const part of next) todo.push(part)
  }
  return total
}

console.log(sum([1, [2, [3]], 4]))`,
        focus: [9],
        seconds: 9,
      },
      {
        text: "And now 100,000 levels are no problem.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  const todo = [item]
  let total = 0
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") total += next
    else for (const part of next) todo.push(part)
  }
  return total
}

let deep: Nested = 7
for (let i = 0; i < 100_000; i++) deep = [deep]
console.log(sum(deep))`,
        focus: [14, 15, 16],
        seconds: 6,
      },
      {
        text: "Look at the order, though: 4, 3, 2, 1. What you put on the stack last comes off first. For a sum that doesn't matter, but often it does.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  const todo = [item]
  let total = 0
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") console.log(next)
    if (typeof next === "number") total += next
    else for (const part of next) todo.push(part)
  }
  return total
}

console.log(sum([1, [2, [3]], 4]))`,
        focus: [7, 8, 10],
        seconds: 10,
      },
      {
        text: "Every recursive function can be turned into a loop with a stack. But the recursive one is usually easier to read. So only do this if the calls can get too deep.",
        code: `type Nested = number | Nested[]

function sum(item: Nested): number {
  const todo = [item]
  let total = 0
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") total += next
    else for (const part of next) todo.push(part)
  }
  return total
}

console.log(sum([1, [2, [3]], 4]))`,
        focus: [4, 6, 7],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "flat-as-a-pancake",
    title: "Flat as a pancake",
    assignment:
      "Write `flatten`. It gets a list with numbers and lists in it, as deep as you like, and returns one flat list with all the numbers. They stay in the same order, so `[1, [2, [3]], 4]` becomes `[1, 2, 3, 4]`. Empty lists just disappear.\n\nThe lists can be 100,000 levels deep, so recursion isn't possible. The built-in `flat` doesn't survive that either. There can also be hundreds of thousands of numbers in total, so don't copy the whole list again and again.",
    starter: `type Nested = number | Nested[]

console.log(flatten([1, [2, [3]], 4])) // [ 1, 2, 3, 4 ]

function flatten(list: Nested[]): number[] {
  throw new Error("todo")
}
`,
    solution: `type Nested = number | Nested[]

console.log(flatten([1, [2, [3]], 4])) // [ 1, 2, 3, 4 ]

function flatten(list: Nested[]): number[] {
  const flat: number[] = []
  const todo: Nested[] = [list]
  while (todo.length > 0) {
    const next = todo.pop()!
    if (typeof next === "number") {
      flat.push(next)
    } else {
      // From back to front, so the first one ends up on top.
      for (let i = next.length - 1; i >= 0; i--) todo.push(next[i])
    }
  }
  return flat
}
`,
    checks: {
      tests: [
        {
          label: "Keeps the numbers in the same order",
          code: `assert.deepEqual(flatten([1, [2, [3]], 4]), [1, 2, 3, 4])
assert.deepEqual(flatten([[[1, 2], 3], [4, [5, 6]], 7]), [1, 2, 3, 4, 5, 6, 7])`,
        },
        {
          label: "Leaves out empty lists, and keeps zeros",
          code: `assert.deepEqual(flatten([]), [])
assert.deepEqual(flatten([[], [[]], 0, [[], 5]]), [0, 5])`,
        },
        {
          label: "Doesn't change the original list",
          code: `const list = [1, [2, [3]], 4]
flatten(list)
assert.deepEqual(list, [1, [2, [3]], 4])`,
        },
        {
          label: "Works with 100,000 levels",
          code: `let deep = []
for (let i = 100_000; i > 0; i--) deep = [i, deep, -i]
const flat = flatten(deep)
assert.equal(flat.length, 200_000)
assert.deepEqual(flat.slice(0, 3), [1, 2, 3])
assert.deepEqual(flat.slice(99_998, 100_002), [99_999, 100_000, -100_000, -99_999])
assert.equal(flat.at(-1), -1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "calls-like-a-tree",
    title: "Calls like a tree",
    steps: [
      {
        text: "In the Fibonacci sequence, every number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8. As a recursive function, you can write that down almost literally.",
        code: `function fib(n: number): number {
  if (n < 2) return n
  return fib(n - 1) + fib(n - 2)
}

console.log(fib(6))`,
        focus: [2, 3],
        seconds: 11,
      },
      {
        text: "Every call makes two new ones, so the calls branch out like a tree. Let's print them for `fib(4)`. You see `fib(2)` twice, and it does all its work again.",
        code: `function fib(n: number, depth = 0): number {
  console.log("  ".repeat(depth) + "fib " + n)
  if (n < 2) return n
  return fib(n - 1, depth + 1) + fib(n - 2, depth + 1)
}

console.log(fib(4))`,
        focus: [2, 4],
        seconds: 11,
      },
      {
        text: "That gets out of hand. We count the calls for 10, 20 and 30. Every 10 more makes it over a hundred times as much work.",
        code: `let calls = 0

function fib(n: number): number {
  calls++
  if (n < 2) return n
  return fib(n - 1) + fib(n - 2)
}

for (const n of [10, 20, 30]) {
  calls = 0
  console.log(n, "->", fib(n), "in", calls, "calls")
}`,
        focus: [4, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "At most, the number of calls doubles at every level: O(2ⁿ). That's called exponential. For `fib(100)`, no computer is fast enough. Yet it's never more than 100 calls deep.",
        code: `let calls = 0

function fib(n: number): number {
  calls++
  if (n < 2) return n
  return fib(n - 1) + fib(n - 2)
}

for (const n of [10, 20, 30]) {
  calls = 0
  console.log(n, "->", fib(n), "in", calls, "calls")
}`,
        focus: [6],
        seconds: 12,
      },
      {
        text: "Almost all of that is work we did before. If you keep the answers in a `Map`, 30 takes only 59 calls. That's an important trick, and it comes back in Dynamic programming.",
        code: `let calls = 0
const known = new Map<number, number>()

function fib(n: number): number {
  calls++
  if (n < 2) return n
  const answer = known.get(n) ?? fib(n - 1) + fib(n - 2)
  known.set(n, answer)
  return answer
}

console.log(fib(30), "in", calls, "calls")`,
        focus: [2, 7, 8],
        seconds: 12,
      },
      {
        text: "Two calls aren't always bad. In `heaviest`, both got a different half of the list, so nothing happened twice. What matters is how much smaller the problem gets, and whether the parts overlap.",
        code: `let calls = 0

function visit(from: number, to: number) {
  calls++
  if (to - from === 1) return
  const middle = Math.floor((from + to) / 2)
  visit(from, middle)
  visit(middle, to)
}

visit(0, 30)
console.log(calls, "calls")`,
        focus: [7, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "to-the-power-of",
    title: "To the power of",
    assignment:
      "Write `power`. It multiplies a number by itself a number of times: `power(3, 4)` is 3 × 3 × 3 × 3, so 81. `power(3, 0)` is 1.\n\nThe exponent is a whole number of 0 or more, but it can be huge: up to a million billion (`1e15`). So you can't multiply one by one, not in a loop and not with recursion.\n\nDon't use `**` or `Math.pow`. Think of how you'd get 3 to the power of 100 if you already know 3 to the power of 50. And count your calls, because it's easy to do the same work twice.\n\nUse `Math.floor` to round, because `>>` and `| 0` only work up to about 2 billion.",
    starter: `console.log(power(3, 4)) // 81
console.log(power(2, 11)) // 2048

function power(base: number, exponent: number): number {
  throw new Error("todo")
}
`,
    solution: `console.log(power(3, 4)) // 81
console.log(power(2, 11)) // 2048

function power(base: number, exponent: number): number {
  if (exponent === 0) return 1
  const half = power(base, Math.floor(exponent / 2))
  return exponent % 2 === 0 ? half * half : half * half * base
}
`,
    checks: {
      tests: [
        {
          label: "Works with small exponents",
          code: `assert.equal(power(3, 0), 1)
assert.equal(power(3, 1), 3)
assert.equal(power(3, 2), 9)`,
        },
        {
          label: "Works with even and odd exponents",
          code: `assert.equal(power(3, 4), 81)
assert.equal(power(2, 11), 2048)
assert.equal(power(5, 7), 78125)
assert.equal(power(2, 50), 1125899906842624)`,
        },
        {
          label: "Works with negative numbers and decimals",
          code: `assert.equal(power(-2, 3), -8)
assert.equal(power(-2, 4), 16)
assert.equal(power(0.5, 3), 0.125)`,
        },
        {
          label: "Stays fast with a huge exponent",
          code: `assert.equal(power(1, 1e15), 1)
assert.equal(power(-1, 1e15 - 1), -1)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "every-possible-choice",
    title: "Every possible choice",
    steps: [
      {
        text: "We want all codes of a certain length, with only the letters A and B. Start small again. There's exactly one code of length 0: the empty text.",
        code: `const letters = ["A", "B"]

function codes(length: number): string[] {
  if (length === 0) return [""]
  return []
}

console.log(codes(0))`,
        focus: [4],
        seconds: 10,
      },
      {
        text: "For a longer code, you choose the first letter. What comes after it is a shorter code, and we already have a function for those. Put the letter in front of each of them.",
        code: `const letters = ["A", "B"]

function codes(length: number): string[] {
  if (length === 0) return [""]
  const result: string[] = []
  for (const letter of letters) {
    for (const rest of codes(length - 1)) {
      result.push(letter + rest)
    }
  }
  return result
}

console.log(codes(2))`,
        focus: [6, 7, 8],
        seconds: 12,
      },
      {
        text: "One choice in the loop, and recursion for all the choices after it. This works for any length, without knowing beforehand how many loops you'd need.",
        code: `const letters = ["A", "B"]

function codes(length: number): string[] {
  if (length === 0) return [""]
  const result: string[] = []
  for (const letter of letters) {
    for (const rest of codes(length - 1)) {
      result.push(letter + rest)
    }
  }
  return result
}

console.log(codes(3))`,
        focus: [6, 7, 14],
        seconds: 10,
      },
      {
        text: "A common mistake is an empty list as the base case. That says there are no codes of length 0. Then there's nothing to put a letter in front of, and you always get an empty list.",
        code: `const letters = ["A", "B"]

function codes(length: number): string[] {
  if (length === 0) return []
  const result: string[] = []
  for (const letter of letters) {
    for (const rest of codes(length - 1)) {
      result.push(letter + rest)
    }
  }
  return result
}

console.log(codes(3))`,
        focus: [4, 7, 8],
        seconds: 12,
      },
      {
        text: "Every extra letter doubles the number of codes here: 1024 for length 10, and over a million for length 20. You can't avoid that, because you asked for all of them.",
        code: `const letters = ["A", "B"]

function codes(length: number): string[] {
  if (length === 0) return [""]
  const result: string[] = []
  for (const letter of letters) {
    for (const rest of codes(length - 1)) {
      result.push(letter + rest)
    }
  }
  return result
}

console.log(codes(10).length)`,
        focus: [14],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "letters-on-a-phone",
    title: "Letters on a phone",
    assignment:
      "On an old phone, every key has a few letters. The 2 is a, b or c, and the 3 is d, e or f. So if someone presses `23`, they could mean `ad`, `ae`, `af`, `bd`, and so on.\n\nWrite `words`. It gets a text with digits from 2 to 9, and returns all the texts that it could mean. `keys` tells you which letters a digit has.\n\nThe first letter changes the slowest, so for `23` the list starts with `ad`, `ae`, `af`, and ends with `cf`. For an empty text, there's one answer: an empty text.",
    starter: `const keys: Record<string, string> = {
  "2": "abc",
  "3": "def",
  "4": "ghi",
  "5": "jkl",
  "6": "mno",
  "7": "pqrs",
  "8": "tuv",
  "9": "wxyz",
}

console.log(words("23"))

function words(digits: string): string[] {
  throw new Error("todo")
}
`,
    solution: `const keys: Record<string, string> = {
  "2": "abc",
  "3": "def",
  "4": "ghi",
  "5": "jkl",
  "6": "mno",
  "7": "pqrs",
  "8": "tuv",
  "9": "wxyz",
}

console.log(words("23"))

function words(digits: string): string[] {
  if (digits === "") return [""]
  const endings = words(digits.slice(1))
  const result: string[] = []
  for (const letter of keys[digits[0]]) {
    for (const ending of endings) result.push(letter + ending)
  }
  return result
}
`,
    checks: {
      tests: [
        {
          label: "Works with one digit, and with none",
          code: `assert.deepEqual(words(""), [""])
assert.deepEqual(words("7"), ["p", "q", "r", "s"])`,
        },
        {
          label: "Finds all texts for two digits, in order",
          code: `assert.deepEqual(
  words("23"),
  ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
)`,
        },
        {
          label: "Works if a digit comes twice",
          code: `assert.deepEqual(
  words("22"),
  ["aa", "ab", "ac", "ba", "bb", "bc", "ca", "cb", "cc"]
)`,
        },
        {
          label: "Works with a longer number",
          code: `const all = words("43556")
assert.equal(all.length, 243)
assert(all.includes("hello"), "hello isn't in the list")
assert.equal(all[0], "gdjjm")
assert.equal(all.at(-1), "ifllo")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "who-plays-when",
    title: "Who plays when",
    assignment:
      'The last one. A few bands play one after the other, and you want to see every possible order. Write `orders`, which returns a list of lists.\n\nFor `["A", "B", "C"]`, there are six:\n\n```\nA B C\nA C B\nB A C\nB C A\nC A B\nC B A\n```\n\n- Use this order. So first everything that starts with the first band, then with the second, and the same for the bands after it.\n- All bands have a different name.\n- Without bands, there is one order: an empty list. So you return `[[]]`.\n- Don\'t change the list that you get.\n\nEach possible order of a list is called a permutation. The difference with the codes is that every band plays only once. So what is the smaller problem now?',
    starter: `for (const order of orders(["A", "B", "C"])) {
  console.log(order.join(" "))
}

function orders(bands: string[]): string[][] {
  throw new Error("todo")
}
`,
    solution: `for (const order of orders(["A", "B", "C"])) {
  console.log(order.join(" "))
}

function orders(bands: string[]): string[][] {
  if (bands.length === 0) return [[]]
  const result: string[][] = []
  for (const first of bands) {
    const others = bands.filter((band) => band !== first)
    for (const rest of orders(others)) result.push([first, ...rest])
  }
  return result
}
`,
    checks: {
      tests: [
        {
          label: "Works with no bands, and with one",
          code: `assert.deepEqual(orders([]), [[]])
assert.deepEqual(orders(["A"]), [["A"]])`,
        },
        {
          label: "Finds all six orders of three bands",
          code: `assert.deepEqual(
  orders(["A", "B", "C"]).map((order) => order.join("")),
  ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"]
)`,
        },
        {
          label: "Follows the order of the list, not the alphabet",
          code: `assert.deepEqual(
  orders(["Muse", "Abba", "Kiss"]).map((order) => order.join(" ")),
  [
    "Muse Abba Kiss",
    "Muse Kiss Abba",
    "Abba Muse Kiss",
    "Abba Kiss Muse",
    "Kiss Muse Abba",
    "Kiss Abba Muse",
  ]
)`,
        },
        {
          label: "Finds 5040 different orders of seven bands",
          code: `const all = orders([..."ABCDEFG"]).map((order) => order.join(""))
assert.equal(all.length, 5040)
assert.equal(new Set(all).size, 5040)
assert.equal(all[1], "ABCDEGF")
assert.equal(all.at(-1), "GFEDCBA")`,
        },
        {
          label: "Doesn't change the list",
          code: `const bands = ["A", "B", "C"]
orders(bands)
assert.deepEqual(bands, ["A", "B", "C"])`,
        },
      ],
    },
  },
]
