import type { Item } from "@/lib/roadmaps/types"

export const stacksAndQueues: Item[] = [
  {
    kind: "lesson",
    slug: "last-in-first-out",
    title: "Last in, first out",
    steps: [
      {
        text: "A stack is like a pile of plates: a new one always goes on top. In JavaScript, an array is all you need. The end of the array is the top, and `push` puts something there.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

console.log(plates)`,
        focus: [1, 2, 3],
        seconds: 11,
      },
      {
        text: "`pop` takes the top one off and gives it to you. The plate that came last is the first to leave. That's why a stack is called last in, first out, or LIFO.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

console.log(plates.pop())
console.log(plates)`,
        focus: [5, 6],
        seconds: 10,
      },
      {
        text: "Often you only want to look at the top, and leave it there. That's called peeking. `at(-1)` gives you the last value of an array.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

console.log(plates.at(-1))
console.log(plates)`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "On an empty stack, `pop` and `at(-1)` give you `undefined`. No error, so it's easy to miss. Check `length` first if the stack can be empty.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

while (plates.length > 0) {
  console.log(plates.pop())
}
console.log(plates.pop())`,
        focus: [5, 8],
        seconds: 10,
      },
      {
        text: "Look at the order. Blue went in first and comes out last. If you put things on a stack and take them all off again, they come out reversed.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

while (plates.length > 0) {
  console.log(plates.pop())
}`,
        focus: [2, 3, 5, 6, 7],
        seconds: 10,
      },
      {
        text: "`push` and `pop` only touch the end of the array. Nothing else has to move, so both are O(1), no matter how high the stack is.",
        code: `const plates: string[] = []
plates.push("blue")
plates.push("red")

while (plates.length > 0) {
  console.log(plates.pop())
}`,
        focus: [2, 3, 6],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "backspace",
    title: "Backspace",
    assignment:
      'Someone types on a keyboard, and you get a list of the keys. Every key is one letter, or the word `"Backspace"`, which removes the letter that was typed last.\n\n`typed` should return the text that is left. For `c`, `a`, `r`, Backspace, `t`, that\'s `cat`. Run it, and see what it makes of that. Then fix it.\n\nIf there is no letter left to remove, Backspace does nothing.',
    starter: `console.log(typed(["c", "a", "r", "Backspace", "t"]))

function typed(keys: string[]): string {
  const letters: string[] = []
  for (const key of keys) {
    if (key === "Backspace") {
      letters.shift()
    } else {
      letters.push(key)
    }
  }
  return letters.join("")
}
`,
    solution: `console.log(typed(["c", "a", "r", "Backspace", "t"]))

function typed(keys: string[]): string {
  const letters: string[] = []
  for (const key of keys) {
    if (key === "Backspace") {
      letters.pop()
    } else {
      letters.push(key)
    }
  }
  return letters.join("")
}
`,
    checks: {
      tests: [
        {
          label: "Removes the last letter",
          code: `assert.equal(typed(["c", "a", "r", "Backspace", "t"]), "cat")`,
        },
        {
          label: "Removes several letters in a row",
          code: `assert.equal(
  typed(["d", "o", "o", "r", "Backspace", "Backspace", "g"]),
  "dog"
)`,
        },
        {
          label: "Does nothing if there is no letter left",
          code: `assert.equal(typed(["a", "Backspace", "Backspace", "h", "i"]), "hi")
assert.equal(typed([]), "")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "matching-brackets",
    title: "Matching brackets",
    steps: [
      {
        text: "Are the brackets in a text right? Counting them isn't enough. In `([)]`, as many are opened as closed, but they cross each other. This code says true to both.",
        code: `function matches(text: string): boolean {
  let open = 0
  for (const char of text) {
    if ("([".includes(char)) open++
    if (")]".includes(char)) open--
  }
  return open === 0
}

console.log(matches("([])"))
console.log(matches("([)]"))`,
        focus: [4, 5, 11],
        seconds: 12,
      },
      {
        text: "The bracket you opened last has to close first. Last in, first out, so that's a stack. An opening bracket goes on it, and a closing one takes the top off.",
        code: `function matches(text: string): boolean {
  const open: string[] = []
  for (const char of text) {
    if ("([".includes(char)) open.push(char)
    if (")]".includes(char)) open.pop()
  }
  return open.length === 0
}

console.log(matches("([])"))
console.log(matches("([)]"))`,
        focus: [2, 4, 5],
        seconds: 11,
      },
      {
        text: "This still only counts. But now we know which bracket is on top, so we can compare it with the one that belongs there. The second answer becomes false.",
        code: `const pairs: Record<string, string> = { ")": "(", "]": "[" }

function matches(text: string): boolean {
  const open: string[] = []
  for (const char of text) {
    if ("([".includes(char)) open.push(char)
    if (char in pairs && open.pop() !== pairs[char]) {
      return false
    }
  }
  return open.length === 0
}

console.log(matches("([])"))
console.log(matches("([)]"))`,
        focus: [1, 7, 8],
        seconds: 12,
      },
      {
        text: "What if a bracket closes before anything is open? Then `pop` gives `undefined`. That's not the right bracket either, so the answer is false.",
        code: `const pairs: Record<string, string> = { ")": "(", "]": "[" }

function matches(text: string): boolean {
  const open: string[] = []
  for (const char of text) {
    if ("([".includes(char)) open.push(char)
    if (char in pairs && open.pop() !== pairs[char]) {
      return false
    }
  }
  return open.length === 0
}

console.log(matches(")("))`,
        focus: [7, 8, 14],
        seconds: 10,
      },
      {
        text: "At the end, the stack has to be empty. If something is still on it, that bracket was never closed.",
        code: `const pairs: Record<string, string> = { ")": "(", "]": "[" }

function matches(text: string): boolean {
  const open: string[] = []
  for (const char of text) {
    if ("([".includes(char)) open.push(char)
    if (char in pairs && open.pop() !== pairs[char]) {
      return false
    }
  }
  return open.length === 0
}

console.log(matches("([]"))`,
        focus: [11, 14],
        seconds: 8,
      },
      {
        text: "Every bracket goes on the stack at most once, and comes off at most once. So this takes O(n) steps. In the worst case, the stack also needs room for all of them.",
        code: `const pairs: Record<string, string> = { ")": "(", "]": "[" }

function matches(text: string): boolean {
  const open: string[] = []
  for (const char of text) {
    if ("([".includes(char)) open.push(char)
    if (char in pairs && open.pop() !== pairs[char]) {
      return false
    }
  }
  return open.length === 0
}

console.log(matches("([]"))`,
        focus: [5, 6, 7, 8, 9],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "where-it-goes-wrong",
    title: "Where it goes wrong",
    assignment:
      "An editor puts a red line under the bracket that is wrong. Write `findMistake`, which returns the index of that bracket.\n\n- There are three kinds: `()`, `[]` and `{}`. Skip all other characters.\n- Stop at the first closing bracket that doesn't fit, and return its index. In `(a + [b)`, that's 7.\n- If you get to the end and there are still brackets open, return the index of the one that was opened last. In `f(g(x)`, that's 1, because the other one is closed.\n- If everything is right, return -1.",
    starter: `console.log(findMistake("(a + [b)"))
console.log(findMistake("f(g(x)"))
console.log(findMistake("f([1, 2])"))

function findMistake(text: string): number {
  throw new Error("todo")
}
`,
    solution: `console.log(findMistake("(a + [b)"))
console.log(findMistake("f(g(x)"))
console.log(findMistake("f([1, 2])"))

function findMistake(text: string): number {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" }
  const open: number[] = []
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if ("([{".includes(char)) {
      open.push(i)
    } else if (char in pairs) {
      const last = open.pop()
      if (last === undefined || text[last] !== pairs[char]) return i
    }
  }
  return open.at(-1) ?? -1
}
`,
    checks: {
      tests: [
        {
          label: "Says -1 if everything is right",
          code: `assert.equal(findMistake("f([1, 2], { a: (3) })"), -1)
assert.equal(findMistake("hello"), -1)
assert.equal(findMistake(""), -1)`,
        },
        {
          label: "Finds a closing bracket that doesn't fit",
          code: `assert.equal(findMistake("(a + [b)"), 7)
assert.equal(findMistake("{(})"), 2)`,
        },
        {
          label: "Finds a closing bracket without an opening one",
          code: `assert.equal(findMistake("a)"), 1)
assert.equal(findMistake("()]("), 2)`,
        },
        {
          label: "Finds the last bracket that stays open",
          code: `assert.equal(findMistake("f(g(x)"), 1)
assert.equal(findMistake("[a, (b, {c}"), 4)
assert.equal(findMistake("("), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "undo-and-redo",
    title: "Undo and redo",
    steps: [
      {
        text: "A drawing app keeps everything you do on a stack. The last thing you did is on top, and that's exactly what undo needs.",
        code: `const done: string[] = []

done.push("line", "circle", "text")
console.log(done)`,
        focus: [1, 3],
        seconds: 9,
      },
      {
        text: "To undo something, take it off the stack. But now it's gone, so you can't change your mind.",
        code: `const done: string[] = []

function undo() {
  done.pop()
}

done.push("line", "circle", "text")
undo()
console.log(done)`,
        focus: [3, 4, 5],
        seconds: 8,
      },
      {
        text: "So use two stacks. Whatever you undo moves from the first to the second.",
        code: `const done: string[] = []
const undone: string[] = []

function undo() {
  const action = done.pop()
  if (action) undone.push(action)
}

done.push("line", "circle", "text")
undo()
undo()
console.log(done, undone)`,
        focus: [2, 5, 6],
        seconds: 8,
      },
      {
        text: "Look at `undone`. “circle” is on top, because you undid it last. So redo has to do the same thing the other way around.",
        code: `const done: string[] = []
const undone: string[] = []

function undo() {
  const action = done.pop()
  if (action) undone.push(action)
}

function redo() {
  const action = undone.pop()
  if (action) done.push(action)
}

done.push("line", "circle", "text")
undo()
undo()
redo()
console.log(done, undone)`,
        focus: [9, 10, 11, 12],
        seconds: 10,
      },
      {
        text: "If you do something new after an undo, there's nothing to redo anymore. So every new action empties the second stack.",
        code: `const done: string[] = []
const undone: string[] = []

function act(action: string) {
  done.push(action)
  undone.length = 0
}

function undo() {
  const action = done.pop()
  if (action) undone.push(action)
}

act("line")
act("circle")
undo()
act("text")
console.log(done, undone)`,
        focus: [4, 5, 6, 7],
        seconds: 10,
      },
      {
        text: "Remember this idea: one stack next to another. The second one keeps something that the first one can't tell you. Every action here is still O(1).",
        code: `const done: string[] = []
const undone: string[] = []

function act(action: string) {
  done.push(action)
  undone.length = 0
}

function undo() {
  const action = done.pop()
  if (action) undone.push(action)
}

act("line")
act("circle")
undo()
act("text")
console.log(done, undone)`,
        focus: [1, 2],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-lowest-price",
    title: "The lowest price",
    assignment:
      "A shop has a pile of books, each with a price. You can only add a book on top, or take the top one off. But the shop always wants to know the lowest price in the pile.\n\nFinish the class `Pile`:\n\n- `push(price)` puts a price on top.\n- `pop()` takes the top one off and returns it, or `undefined` if the pile is empty.\n- `lowest()` returns the lowest price in the pile, without removing anything. For an empty pile, that's `undefined`.\n\nAll three have to be O(1). So `lowest` can't look through the whole pile: one of the checks calls it 300,000 times on a high pile. You can add more fields to the class. Two books can have the same price.",
    starter: `class Pile {
  prices: number[] = []

  push(price: number): void {
    throw new Error("todo")
  }

  pop(): number | undefined {
    throw new Error("todo")
  }

  lowest(): number | undefined {
    throw new Error("todo")
  }
}

const pile = new Pile()
pile.push(12)
pile.push(5)
pile.push(8)
console.log(pile.lowest()) // 5
pile.pop()
pile.pop()
console.log(pile.lowest()) // 12
`,
    solution: `class Pile {
  prices: number[] = []
  // The lowest price at every height of the pile.
  lows: number[] = []

  push(price: number): void {
    this.prices.push(price)
    this.lows.push(Math.min(price, this.lows.at(-1) ?? price))
  }

  pop(): number | undefined {
    this.lows.pop()
    return this.prices.pop()
  }

  lowest(): number | undefined {
    return this.lows.at(-1)
  }
}

const pile = new Pile()
pile.push(12)
pile.push(5)
pile.push(8)
console.log(pile.lowest()) // 5
pile.pop()
pile.pop()
console.log(pile.lowest()) // 12
`,
    checks: {
      tests: [
        {
          label: "Knows the lowest price",
          code: `const pile = new Pile()
const seen = []
for (const price of [12, 5, 8, 3]) {
  pile.push(price)
  seen.push(pile.lowest())
}
assert.deepEqual(seen, [12, 5, 5, 3])`,
        },
        {
          label: "Goes back to the price before it",
          code: `const pile = new Pile()
for (const price of [12, 5, 8, 3]) pile.push(price)
const seen = []
for (let i = 0; i < 4; i++) seen.push([pile.pop(), pile.lowest()])
assert.deepEqual(seen, [[3, 5], [8, 5], [5, 12], [12, undefined]])`,
        },
        {
          label: "Works if two books have the same price",
          code: `const pile = new Pile()
for (const price of [7, 4, 4]) pile.push(price)
pile.pop()
assert.equal(pile.lowest(), 4)
pile.pop()
assert.equal(pile.lowest(), 7)`,
        },
        {
          label: "Works with an empty pile",
          code: `const pile = new Pile()
assert.equal(pile.lowest(), undefined)
assert.equal(pile.pop(), undefined)
pile.push(9)
assert.equal(pile.lowest(), 9)`,
        },
        {
          label: "Stays fast on a high pile",
          code: `const pile = new Pile()
let sum = 0
for (let i = 1; i <= 300_000; i++) {
  pile.push(i)
  sum += pile.lowest()
}
assert.equal(sum, 300_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-stack-that-calculates",
    title: "A stack that calculates",
    steps: [
      {
        text: "People write `(8 - 3) * 2`. You can also write the operator after its numbers: `8 3 - 2 *`. That's called reverse Polish notation. It never needs brackets, and a stack can read it.",
        code: `const tokens = "8 3 - 2 *".split(" ")

console.log(tokens)`,
        focus: [1],
        seconds: 12,
      },
      {
        text: "Go through it from left to right. A number has to wait until we know what to do with it, so it goes on the stack.",
        code: `const tokens = "8 3 - 2 *".split(" ")
const stack: number[] = []

for (const token of tokens) {
  if (!"+-*/".includes(token)) {
    stack.push(Number(token))
  }
}
console.log(stack)`,
        focus: [2, 5, 6, 7],
        seconds: 9,
      },
      {
        text: "An operator takes the top two numbers off. The number on top was written last, so it's the right one. If you mix them up, 8 - 3 becomes 3 - 8.",
        code: `const tokens = "8 3 - 2 *".split(" ")
const stack: number[] = []

for (const token of tokens) {
  if (!"+-*/".includes(token)) {
    stack.push(Number(token))
    continue
  }
  const right = stack.pop()!
  const left = stack.pop()!
  console.log(left, token, right)
}`,
        focus: [9, 10],
        seconds: 11,
      },
      {
        text: "The multiplication got `undefined`, because the result of 8 - 3 wasn't there. So put every result back on the stack, for the next operator to use.",
        code: `const tokens = "8 3 - 2 *".split(" ")
const stack: number[] = []

for (const token of tokens) {
  if (!"+-*/".includes(token)) {
    stack.push(Number(token))
    continue
  }
  const right = stack.pop()!
  const left = stack.pop()!
  console.log(left, token, right)
  if (token === "+") stack.push(left + right)
  if (token === "-") stack.push(left - right)
  if (token === "*") stack.push(left * right)
  if (token === "/") stack.push(left / right)
}`,
        focus: [12, 13, 14, 15],
        seconds: 11,
      },
      {
        text: "At the end, one number is left, and that's the answer: 10. Numbers wait on the stack, and an operator uses the ones that came last.",
        code: `const tokens = "8 3 - 2 *".split(" ")
const stack: number[] = []

for (const token of tokens) {
  if (!"+-*/".includes(token)) {
    stack.push(Number(token))
    continue
  }
  const right = stack.pop()!
  const left = stack.pop()!
  if (token === "+") stack.push(left + right)
  if (token === "-") stack.push(left - right)
  if (token === "*") stack.push(left * right)
  if (token === "/") stack.push(left / right)
}
console.log(stack)`,
        focus: [16],
        seconds: 9,
      },
      {
        text: "This isn't just a trick. The instructions of Java and WebAssembly are made this way: they take values from a stack, and put the result back.",
        code: `const tokens = "8 3 - 2 *".split(" ")
const stack: number[] = []

for (const token of tokens) {
  if (!"+-*/".includes(token)) {
    stack.push(Number(token))
    continue
  }
  const right = stack.pop()!
  const left = stack.pop()!
  if (token === "+") stack.push(left + right)
  if (token === "-") stack.push(left - right)
  if (token === "*") stack.push(left * right)
  if (token === "/") stack.push(left / right)
}
console.log(stack)`,
        focus: [9, 10, 11, 12, 13, 14],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "multiply-first",
    title: "Multiply first",
    assignment:
      "Now a calculation the way people write it. `calculate` gets a text like `2 + 3 * 4` and returns the answer.\n\n- `*` and `/` go before `+` and `-`, so that's 14 and not 20.\n- Otherwise, go from left to right: `10 - 4 - 3` is 3, and `8 / 4 / 2` is 1.\n- There are no brackets, and no negative numbers in the text. There's always one space between two parts, and the text can also be just one number.\n\nGo through the text once, from left to right. Which numbers can you already use, and which ones have to wait? `eval` would be cheating.",
    starter: `console.log(calculate("2 + 3 * 4")) // 14
console.log(calculate("10 - 4 - 3")) // 3

function calculate(text: string): number {
  const tokens = text.split(" ")
  throw new Error("todo")
}
`,
    solution: `console.log(calculate("2 + 3 * 4")) // 14
console.log(calculate("10 - 4 - 3")) // 3

function calculate(text: string): number {
  const tokens = text.split(" ")
  // Everything in here gets added up at the end.
  const waiting = [Number(tokens[0])]
  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i]
    const number = Number(tokens[i + 1])
    if (operator === "+") waiting.push(number)
    if (operator === "-") waiting.push(-number)
    if (operator === "*") waiting.push(waiting.pop()! * number)
    if (operator === "/") waiting.push(waiting.pop()! / number)
  }
  return waiting.reduce((sum, number) => sum + number, 0)
}
`,
    checks: {
      tests: [
        {
          label: "Adds and subtracts from left to right",
          code: `assert.equal(calculate("1 + 2 + 3"), 6)
assert.equal(calculate("10 - 4 - 3"), 3)
assert.equal(calculate("10 - 4 + 3"), 9)`,
        },
        {
          label: "Multiplies and divides first",
          code: `assert.equal(calculate("2 + 3 * 4"), 14)
assert.equal(calculate("2 * 3 + 4 * 5"), 26)
assert.equal(calculate("20 - 8 / 2"), 16)`,
        },
        {
          label: "Multiplies and divides from left to right",
          code: `assert.equal(calculate("8 / 4 / 2"), 1)
assert.equal(calculate("8 / 4 * 2"), 4)
assert.equal(calculate("30 - 12 / 3 * 2 - 5"), 17)`,
        },
        {
          label: "Works with one number, and with decimals",
          code: `assert.equal(calculate("42"), 42)
assert.equal(calculate("1 / 4 + 100"), 100.25)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "waiting-for-something-higher",
    title: "Waiting for something higher",
    steps: [
      {
        text: "For every day, we want the temperature of the next warmer day. If you look ahead from each day, that's a loop inside a loop: O(n²). A stack can do better.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)

console.log(next)`,
        focus: [1, 2],
        seconds: 11,
      },
      {
        text: "Go through the days once. Every day is waiting for a warmer one, so it goes on a stack. We keep its index, because we need to know where to write the answer.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  waiting.push(day)
}
console.log(waiting, next)`,
        focus: [3, 5, 6, 7],
        seconds: 11,
      },
      {
        text: "But first, see who was waiting for today. As long as the day on top is colder, today is its answer, and it can leave.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  while (waiting.length > 0 && temps[waiting.at(-1)!] < temp) {
    next[waiting.pop()!] = temp
  }
  waiting.push(day)
}
console.log(waiting, next)`,
        focus: [6, 7, 8],
        seconds: 10,
      },
      {
        text: "Let's print the temperatures that are waiting. They always go down from left to right. If one was colder than the next, it would have left already. This is a monotonic stack.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  while (waiting.length > 0 && temps[waiting.at(-1)!] < temp) {
    next[waiting.pop()!] = temp
  }
  waiting.push(day)
  console.log(temp, "->", waiting.map((day) => temps[day]))
}
console.log(next)`,
        focus: [10],
        seconds: 12,
      },
      {
        text: "That's why looking at the top is enough. The coldest day is always there, so if today isn't warmer than that one, it isn't warmer than any of them.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  while (waiting.length > 0 && temps[waiting.at(-1)!] < temp) {
    next[waiting.pop()!] = temp
  }
  waiting.push(day)
  console.log(temp, "->", waiting.map((day) => temps[day]))
}
console.log(next)`,
        focus: [6],
        seconds: 10,
      },
      {
        text: "There is a loop inside a loop, but it's not O(n²). Every day goes on the stack once, and comes off at most once. All rounds of the `while` together are at most n, so it's O(n).",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  while (waiting.length > 0 && temps[waiting.at(-1)!] < temp) {
    next[waiting.pop()!] = temp
  }
  waiting.push(day)
}
console.log(next)`,
        focus: [5, 6, 7, 9],
        seconds: 12,
      },
      {
        text: "Turn the comparison around, and you get the next colder day. Now the stack goes up from left to right.",
        code: `const temps = [12, 14, 11, 10, 15]
const next: (number | null)[] = temps.map(() => null)
const waiting: number[] = []

for (const [day, temp] of temps.entries()) {
  while (waiting.length > 0 && temps[waiting.at(-1)!] > temp) {
    next[waiting.pop()!] = temp
  }
  waiting.push(day)
}
console.log(next)`,
        focus: [6],
        seconds: 8,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "looking-back",
    title: "Looking back",
    assignment:
      "The news says: “The price hasn't been this high for 4 days”. Write `streaks`, which calculates that number for every day.\n\nIt's how many days in a row, up to and including that day, had a price that was **not higher** than the price of that day. So it's always at least 1.\n\nFor `[100, 80, 60, 70, 60, 75, 85]`, the answer is `[1, 1, 1, 2, 1, 4, 6]`. The 75 gets a 4, because 60, 70 and 60 came right before it, and 80 is higher.\n\nThere can be hundreds of thousands of days, and the price can go up all the time. So looking back day by day is too slow.",
    starter: `console.log(streaks([100, 80, 60, 70, 60, 75, 85]))

function streaks(prices: number[]): number[] {
  throw new Error("todo")
}
`,
    solution: `console.log(streaks([100, 80, 60, 70, 60, 75, 85]))

function streaks(prices: number[]): number[] {
  // Days with a price that no later day has reached yet.
  const higher: number[] = []
  return prices.map((price, day) => {
    while (higher.length > 0 && prices[higher.at(-1)!] <= price) {
      higher.pop()
    }
    const lastHigher = higher.at(-1) ?? -1
    higher.push(day)
    return day - lastHigher
  })
}
`,
    checks: {
      tests: [
        {
          label: "Counts the days for the example",
          code: `assert.deepEqual(
  streaks([100, 80, 60, 70, 60, 75, 85]),
  [1, 1, 1, 2, 1, 4, 6]
)`,
        },
        {
          label: "Goes back to the start if nothing was higher",
          code: `assert.deepEqual(streaks([1, 2, 3, 4]), [1, 2, 3, 4])
assert.deepEqual(streaks([5, 3, 9]), [1, 1, 3])`,
        },
        {
          label: "Counts days with the same price",
          code: `assert.deepEqual(streaks([4, 4, 4]), [1, 2, 3])
assert.deepEqual(streaks([9, 4, 2, 4]), [1, 1, 1, 3])`,
        },
        {
          label: "Works without days, and if the price only goes down",
          code: `assert.deepEqual(streaks([]), [])
assert.deepEqual(streaks([3, 2, 1]), [1, 1, 1])`,
        },
        {
          label: "Stays fast with 400,000 rising prices",
          code: `const result = streaks(Array.from({ length: 400_000 }, (_, i) => i))
assert.equal(result.at(-1), 400_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "first-in-first-out",
    title: "First in, first out",
    steps: [
      {
        text: "In a queue, whoever came first goes first. First in, first out, or FIFO. You add at the back with `push`, and take from the front with `shift`.",
        code: `const queue = ["Ada", "Linus", "Grace"]
queue.push("Alan")

console.log(queue.shift())
console.log(queue)`,
        focus: [2, 4],
        seconds: 10,
      },
      {
        text: "But an array can't have a gap at the front. If the first one leaves, all the others have to move up one place. This loop does what `shift` does.",
        code: `const queue = ["Ada", "Linus", "Grace"]
queue.push("Alan")

for (let i = 1; i < queue.length; i++) {
  queue[i - 1] = queue[i]
}
queue.pop()
console.log(queue)`,
        focus: [4, 5, 6, 7],
        seconds: 10,
      },
      {
        text: "So one `shift` is O(n), and emptying the whole queue is O(n²). For 1000 people, that's almost 500,000 moves.",
        code: `const queue = Array.from({ length: 1000 }, (_, i) => i)
let moves = 0

while (queue.length > 0) {
  for (let i = 1; i < queue.length; i++) {
    queue[i - 1] = queue[i]
    moves++
  }
  queue.pop()
}
console.log(moves)`,
        focus: [4, 5, 6, 7, 8],
        seconds: 10,
      },
      {
        text: "JavaScript engines know tricks that make `shift` fast for short lists. For a small queue, just use it. With a hundred thousand values, you can't count on that.",
        code: `const queue = Array.from({ length: 1000 }, (_, i) => i)
let served = 0

while (queue.length > 0) {
  queue.shift()
  served++
}
console.log(served)`,
        focus: [5],
        seconds: 10,
      },
      {
        text: "What does always work: let everyone stay where they are, and remember who is next. Taking the first one is then just adding 1 to `head`, so it's O(1).",
        code: `const queue = Array.from({ length: 1000 }, (_, i) => i)
let head = 0
let served = 0

while (head < queue.length) {
  const first = queue[head]
  head++
  served++
}
console.log(served)`,
        focus: [2, 5, 6, 7],
        seconds: 11,
      },
      {
        text: "The array still holds everyone who left. For a queue that keeps running, that's a problem. A linked list with a tail doesn't have it, but needs an object for every value. There are more ways.",
        code: `const queue = Array.from({ length: 1000 }, (_, i) => i)
let head = 0
let served = 0

while (head < queue.length) {
  const first = queue[head]
  head++
  served++
}
console.log(served, queue.length)`,
        focus: [10],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-queue-from-two-stacks",
    title: "A queue from two stacks",
    assignment:
      "Make a queue out of two stacks. You may only use `push`, `pop`, `at(-1)` and `length` on the two arrays, so no `shift`, and no index either.\n\n- `add(value)` puts a value at the back.\n- `remove()` takes the value at the front and returns it, or `undefined` if the queue is empty.\n\nAfter adding A and B, `remove()` returns A.\n\nAdding and removing can happen in any order. One call may take a bit longer, but on average each one has to be O(1). So moving everything back and forth for each call is too slow. Remember what happens to the order if you move a whole stack onto another one.",
    starter: `class Queue<T> {
  first: T[] = []
  second: T[] = []

  add(value: T): void {
    throw new Error("todo")
  }

  remove(): T | undefined {
    throw new Error("todo")
  }
}

const queue = new Queue<string>()
queue.add("A")
queue.add("B")
console.log(queue.remove()) // A
queue.add("C")
console.log(queue.remove()) // B
console.log(queue.remove()) // C
`,
    solution: `class Queue<T> {
  first: T[] = []
  second: T[] = []

  add(value: T): void {
    this.first.push(value)
  }

  remove(): T | undefined {
    // Only when the second one is empty, or the order gets mixed up.
    if (this.second.length === 0) {
      while (this.first.length > 0) {
        this.second.push(this.first.pop()!)
      }
    }
    return this.second.pop()
  }
}

const queue = new Queue<string>()
queue.add("A")
queue.add("B")
console.log(queue.remove()) // A
queue.add("C")
console.log(queue.remove()) // B
console.log(queue.remove()) // C
`,
    checks: {
      tests: [
        {
          label: "Gives the values back in the same order",
          code: `const queue = new Queue()
for (const value of ["A", "B", "C"]) queue.add(value)
assert.deepEqual(
  [queue.remove(), queue.remove(), queue.remove()],
  ["A", "B", "C"]
)`,
        },
        {
          label: "Keeps the order if you add in between",
          code: `const queue = new Queue()
const got = []
queue.add(1)
queue.add(2)
queue.add(3)
got.push(queue.remove())
queue.add(4)
queue.add(5)
for (let i = 0; i < 4; i++) got.push(queue.remove())
assert.deepEqual(got, [1, 2, 3, 4, 5])`,
        },
        {
          label: "Works with an empty queue",
          code: `const queue = new Queue()
assert.equal(queue.remove(), undefined)
queue.add("A")
assert.equal(queue.remove(), "A")
assert.equal(queue.remove(), undefined)
queue.add("B")
assert.equal(queue.remove(), "B")`,
        },
        {
          label: "Stays fast with 300,000 values in it",
          code: `const queue = new Queue()
for (let i = 0; i < 300_000; i++) queue.add(i)
for (let i = 0; i < 300_000; i++) {
  if (queue.remove() !== i) assert.fail("The order isn't right")
  queue.add(300_000 + i)
}
assert.equal(queue.remove(), 300_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "round-and-round",
    title: "Round and round",
    steps: [
      {
        text: "Sometimes you know how many values a queue can hold at most. Then an array that never grows is enough. We remember where the queue starts, and how many are in it.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

console.log(slots)`,
        focus: [1, 2, 3, 4],
        seconds: 11,
      },
      {
        text: "The first free slot comes right after the last value. That's at `start + count`.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string) {
  slots[start + count] = value
  count++
}

add("A")
add("B")
console.log(slots)`,
        focus: [6, 7, 8, 9],
        seconds: 8,
      },
      {
        text: "To remove one, move `start` a place further. The old value just stays in its slot, until a new one takes its place.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string) {
  slots[start + count] = value
  count++
}

function remove(): string {
  const value = slots[start]
  start++
  count--
  return value
}

add("A")
add("B")
console.log(remove(), slots, start)`,
        focus: [11, 12, 13, 14, 15, 16],
        seconds: 10,
      },
      {
        text: "Now add C and D. There's room, because A is gone. But D ends up in a fourth slot, and the array has grown after all.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string) {
  slots[start + count] = value
  count++
}

function remove(): string {
  const value = slots[start]
  start++
  count--
  return value
}

for (const value of ["A", "B", "C"]) add(value)
remove()
add("D")
console.log(slots)`,
        focus: [7, 20],
        seconds: 10,
      },
      {
        text: "So after the last slot, go on at the first one, like a clock after 12. `% size` does that: 3 % 3 is 0. D now takes the old place of A. This is a ring buffer.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string) {
  slots[(start + count) % size] = value
  count++
}

function remove(): string {
  const value = slots[start]
  start = (start + 1) % size
  count--
  return value
}

for (const value of ["A", "B", "C"]) add(value)
remove()
add("D")
console.log(slots)`,
        focus: [7, 13],
        seconds: 12,
      },
      {
        text: "If you add to a full ring, you overwrite the oldest value without noticing. So decide what should happen then. Here, the ring says no.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string): boolean {
  if (count === size) return false
  slots[(start + count) % size] = value
  count++
  return true
}

for (const value of ["A", "B", "C", "D"]) {
  console.log(value, add(value))
}
console.log(slots)`,
        focus: [7],
        seconds: 10,
      },
      {
        text: "Adding and removing are both O(1), and the array never grows. That's why you find ring buffers in sound cards, network cards and logs.",
        code: `const size = 3
const slots: string[] = Array(size).fill("-")
let start = 0
let count = 0

function add(value: string): boolean {
  if (count === size) return false
  slots[(start + count) % size] = value
  count++
  return true
}

for (const value of ["A", "B", "C", "D"]) {
  console.log(value, add(value))
}
console.log(slots)`,
        focus: [2, 8],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-last-few-messages",
    title: "The last few messages",
    assignment:
      'A chat app only keeps the newest messages. Finish the class `Recent`:\n\n- `new Recent(3)` keeps at most 3 messages. The size is always at least 1.\n- `add(message)` adds a message. If it\'s full, the oldest one disappears.\n- `list()` returns the messages that are left, from old to new. It doesn\'t change anything.\n\nAfter adding `a`, `b`, `c` and `d` with size 3, `list()` returns `["b", "c", "d"]`.\n\n`add` has to be O(1), also if there are 200,000 messages in it. And the class may never keep more messages than its size, because old ones have to be really gone from memory.',
    starter: `class Recent {
  size: number
  slots: string[] = []

  constructor(size: number) {
    this.size = size
  }

  add(message: string): void {
    throw new Error("todo")
  }

  list(): string[] {
    throw new Error("todo")
  }
}

const recent = new Recent(3)
for (const message of ["a", "b", "c", "d"]) recent.add(message)
console.log(recent.list()) // [ 'b', 'c', 'd' ]
`,
    solution: `class Recent {
  size: number
  slots: string[] = []
  start = 0

  constructor(size: number) {
    this.size = size
  }

  add(message: string): void {
    if (this.slots.length < this.size) {
      this.slots.push(message)
    } else {
      this.slots[this.start] = message
      this.start = (this.start + 1) % this.size
    }
  }

  list(): string[] {
    return [
      ...this.slots.slice(this.start),
      ...this.slots.slice(0, this.start),
    ]
  }
}

const recent = new Recent(3)
for (const message of ["a", "b", "c", "d"]) recent.add(message)
console.log(recent.list()) // [ 'b', 'c', 'd' ]
`,
    checks: {
      tests: [
        {
          label: "Keeps everything until it's full",
          code: `const recent = new Recent(3)
assert.deepEqual(recent.list(), [])
recent.add("a")
recent.add("b")
assert.deepEqual(recent.list(), ["a", "b"])
recent.add("c")
assert.deepEqual(recent.list(), ["a", "b", "c"])`,
        },
        {
          label: "Drops the oldest, and stays in order",
          code: `const recent = new Recent(3)
const seen = []
for (const message of ["a", "b", "c", "d", "e", "f", "g"]) {
  recent.add(message)
  seen.push(recent.list().join(""))
}
assert.deepEqual(seen, ["a", "ab", "abc", "bcd", "cde", "def", "efg"])`,
        },
        {
          label: "Works with room for one message",
          code: `const recent = new Recent(1)
recent.add("a")
recent.add("b")
assert.deepEqual(recent.list(), ["b"])`,
        },
        {
          label: "Doesn't hold on to old messages",
          code: `const recent = new Recent(10)
for (let i = 0; i < 1000; i++) recent.add("message " + i)
const kept = Object.values(recent).filter(Array.isArray)
for (const list of kept) {
  assert(list.length <= 10, "There are " + list.length + " messages in an array for 10")
}`,
        },
        {
          label: "Stays fast with 200,000 messages in it",
          code: `const recent = new Recent(200_000)
for (let i = 0; i < 700_000; i++) recent.add("message " + i)
const list = recent.list()
assert.equal(list.length, 200_000)
assert.equal(list[0], "message 500000")
assert.equal(list.at(-1), "message 699999")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-queue-with-two-ends",
    title: "A queue with two ends",
    steps: [
      {
        text: "In a deque, you can add and remove on both sides. You say it like “deck”, and it's short for double-ended queue. With an array: `push` and `pop` at the back, `unshift` and `shift` at the front.",
        code: `const cards = [5, 8]
cards.push(9)
cards.unshift(2)

console.log(cards)
console.log(cards.pop(), cards.shift())`,
        focus: [2, 3, 6],
        seconds: 12,
      },
      {
        text: "But `unshift` and `shift` make all the others move. In a ring, they don't. To add at the front, `start` takes a step back. From 0 that's the last slot: 3.",
        code: `const size = 4
const cards = [5, 8, 9, 0]
let start = 0

start = (start - 1 + size) % size
cards[start] = 2
console.log(start, cards)`,
        focus: [5, 6],
        seconds: 11,
      },
      {
        text: "Why `+ size`? In JavaScript, `-1 % 4` is -1, and that's not a slot. If you add the size first, it's never below zero.",
        code: `const size = 4
const cards = [5, 8, 9, 0]
let start = 0

console.log((start - 1) % size, (start - 1 + size) % size)
start = (start - 1 + size) % size
cards[start] = 2
console.log(start, cards)`,
        focus: [5],
        seconds: 9,
      },
      {
        text: "Often you never add anything at the front, and only remove there. Then you don't need a ring: an array and a `head` are enough.",
        code: `const cards = [2, 5, 8, 9]
let head = 0

head++ // The 2 leaves at the front.
cards.pop() // The 9 leaves at the back.
console.log(cards.slice(head))`,
        focus: [2, 4, 5],
        seconds: 9,
      },
      {
        text: "The front is now at `cards[head]`, and the back is still at `cards.at(-1)`. The number of cards is the length, minus the ones that left.",
        code: `const cards = [2, 5, 8, 9]
let head = 0

head++ // The 2 leaves at the front.
cards.pop() // The 9 leaves at the back.
console.log("front", cards[head], "back", cards.at(-1))
console.log("count", cards.length - head)`,
        focus: [6, 7],
        seconds: 10,
      },
      {
        text: "Be careful when you empty it from the back. The 2 is still in the array, although it already left. So stop at `head`, and not at 0.",
        code: `const cards = [2, 5, 8, 9]
let head = 0

head++ // The 2 leaves at the front.
while (cards.length > head) {
  console.log(cards.pop())
}
console.log(cards)`,
        focus: [5, 6, 7],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-warmest-hours",
    title: "The warmest hours",
    assignment:
      "The last one, and the hardest. A weather station measures the temperature every hour. Write `warmest`. For every `size` hours in a row, it gives the highest temperature.\n\nFor `[3, 1, 2, 5, 4, 4]` and size 3, that's `[3, 5, 5, 5]`: the highest of 3, 1, 2, then of 1, 2, 5, and so on.\n\n- `size` is at least 1, and never larger than the number of temperatures.\n- So there are always `temps.length - size + 1` answers.\n\nIt has to be O(n), also if `size` is very large. So you can't look through all the hours each time, and you can't use `shift` on a long list. Think about which temperatures can never be the warmest anymore once a new one comes in, and which one is too old.",
    starter: `console.log(warmest([3, 1, 2, 5, 4, 4], 3))

function warmest(temps: number[], size: number): number[] {
  throw new Error("todo")
}
`,
    solution: `console.log(warmest([3, 1, 2, 5, 4, 4], 3))

function warmest(temps: number[], size: number): number[] {
  const result: number[] = []
  // Hours that can still be the warmest, from warm to cold.
  const hours: number[] = []
  let head = 0
  for (let hour = 0; hour < temps.length; hour++) {
    while (hours.length > head && temps[hours.at(-1)!] <= temps[hour]) {
      hours.pop()
    }
    hours.push(hour)
    if (hours[head] <= hour - size) head++
    if (hour >= size - 1) result.push(temps[hours[head]])
  }
  return result
}
`,
    checks: {
      tests: [
        {
          label: "Finds the warmest of every few hours",
          code: `assert.deepEqual(warmest([3, 1, 2, 5, 4, 4], 3), [3, 5, 5, 5])
assert.deepEqual(warmest([9, 1, 2, 8, 3, 3, 1], 3), [9, 8, 8, 8, 3])
assert.deepEqual(warmest([9, 2, 1, 10], 2), [9, 2, 10])`,
        },
        {
          label: "Works if temperatures are equal or below zero",
          code: `assert.deepEqual(warmest([4, 4, 1, 1], 2), [4, 4, 1])
assert.deepEqual(warmest([-5, -2, -9, -7], 2), [-2, -2, -7])`,
        },
        {
          label: "Works with 1 hour, and with all hours",
          code: `assert.deepEqual(warmest([3, 1, 2], 1), [3, 1, 2])
assert.deepEqual(warmest([3, 1, 7, 2], 4), [7])`,
        },
        {
          label: "Stays fast if it keeps getting warmer",
          code: `const temps = Array.from({ length: 700_000 }, (_, i) => i)
const result = warmest(temps, 300_000)
assert.equal(result.length, 400_001)
assert.equal(result[0], 299_999)
assert.equal(result.at(-1), 699_999)`,
        },
        {
          label: "Stays fast if it keeps getting colder",
          code: `const temps = Array.from({ length: 700_000 }, (_, i) => -i)
const result = warmest(temps, 300_000)
assert.equal(result.length, 400_001)
assert.equal(result[1], -1)
assert.equal(result.at(-1), -400_000)`,
        },
      ],
    },
  },
]
