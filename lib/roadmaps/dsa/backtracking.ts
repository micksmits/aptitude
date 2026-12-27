import type { Item } from "@/lib/roadmaps/types"

export const backtracking: Item[] = [
  {
    kind: "lesson",
    slug: "choose-explore-undo",
    title: "Choose, explore, undo",
    steps: [
      {
        text: "We want every pizza you can make with three toppings. `explore` goes past them one by one. At the end, it prints what was chosen, which is still nothing.",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []

function explore(index: number) {
  if (index === toppings.length) {
    console.log(chosen)
    return
  }
  explore(index + 1)
}

explore(0)`,
        focus: [4, 5, 6, 7, 9],
        seconds: 11,
      },
      {
        text: "For each topping there are two choices: with it, or without it. So `explore` calls itself twice. But the output is wrong: toppings from earlier tries stay in the list.",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []

function explore(index: number) {
  if (index === toppings.length) {
    console.log(chosen)
    return
  }
  chosen.push(toppings[index])
  explore(index + 1)
  explore(index + 1)
}

explore(0)`,
        focus: [9, 10, 11],
        seconds: 12,
      },
      {
        text: "All calls share one list. So before you try the other choice, you have to undo the first one. Now you get all eight pizzas, from everything to nothing.",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []

function explore(index: number) {
  if (index === toppings.length) {
    console.log(chosen)
    return
  }
  chosen.push(toppings[index])
  explore(index + 1)
  chosen.pop()
  explore(index + 1)
}

explore(0)`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "This is called backtracking. You choose something, explore everything that can follow, and undo the choice. After the undo, the list is exactly as it was before.",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []

function explore(index: number) {
  if (index === toppings.length) {
    console.log(chosen)
    return
  }
  chosen.push(toppings[index]) // choose
  explore(index + 1) // explore
  chosen.pop() // undo
  explore(index + 1)
}

explore(0)`,
        focus: [9, 10, 11],
        seconds: 11,
      },
      {
        text: "To keep the results, you might push `chosen` into a list. This prints eight empty lists. It's the same array eight times, and at the end everything in it has been undone.",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []
const pizzas: string[][] = []

function explore(index: number) {
  if (index === toppings.length) {
    pizzas.push(chosen)
    return
  }
  chosen.push(toppings[index]) // choose
  explore(index + 1) // explore
  chosen.pop() // undo
  explore(index + 1)
}

explore(0)
console.log(pizzas)`,
        focus: [3, 7, 17],
        seconds: 12,
      },
      {
        text: "So save a copy. Every extra topping doubles the number of pizzas: 3 toppings give 2 × 2 × 2 = 8, and 20 give over a million. That's O(2ⁿ).",
        code: `const toppings = ["ham", "egg", "kale"]
const chosen: string[] = []
const pizzas: string[][] = []

function explore(index: number) {
  if (index === toppings.length) {
    pizzas.push([...chosen])
    return
  }
  chosen.push(toppings[index]) // choose
  explore(index + 1) // explore
  chosen.pop() // undo
  explore(index + 1)
}

explore(0)
console.log(pizzas)`,
        focus: [7],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "flip-the-coin",
    title: "Flip the coin",
    assignment:
      'You flip a coin a few times. `flips` should return every series you can get, with `"H"` for heads and `"T"` for tails. So `flips(2)` is:\n\n```\n[["H", "H"], ["H", "T"], ["T", "H"], ["T", "T"]]\n```\n\nBut it returns something else. There are two mistakes in it. Run it, look at what comes out, and fix them. Keep the series in this order.',
    starter: `function flips(count: number): string[][] {
  const all: string[][] = []
  const series: string[] = []

  function flip(left: number) {
    if (left === 0) {
      all.push(series)
      return
    }
    for (const side of ["H", "T"]) {
      series.push(side)
      flip(left - 1)
    }
  }

  flip(count)
  return all
}

console.log(flips(2))
`,
    solution: `function flips(count: number): string[][] {
  const all: string[][] = []
  const series: string[] = []

  function flip(left: number) {
    if (left === 0) {
      all.push([...series])
      return
    }
    for (const side of ["H", "T"]) {
      series.push(side)
      flip(left - 1)
      series.pop()
    }
  }

  flip(count)
  return all
}

console.log(flips(2))
`,
    checks: {
      tests: [
        {
          label: "Works for one flip",
          code: `assert.deepEqual(flips(1), [["H"], ["T"]])`,
        },
        {
          label: "Gives every series of two flips",
          code: `assert.deepEqual(flips(2), [["H", "H"], ["H", "T"], ["T", "H"], ["T", "T"]])`,
        },
        {
          label: "Gives 1024 different series of ten flips",
          code: `const all = flips(10)
assert.equal(all.length, 1024)
assert.equal(new Set(all.map((series) => series.join(""))).size, 1024)
assert(all.every((series) => series.length === 10), "Every series should have 10 flips")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "every-order",
    title: "Every order",
    steps: [
      {
        text: "In how many orders can three friends stand in line? For each place in the line we loop over the names. Choose, explore, undo, just like before.",
        code: `const names = ["Ada", "Bo", "Cy"]
const line: string[] = []

function fill() {
  if (line.length === names.length) {
    console.log(line.join(" "))
    return
  }
  for (const name of names) {
    line.push(name)
    fill()
    line.pop()
  }
}

fill()`,
        focus: [9, 10, 11, 12, 13],
        seconds: 11,
      },
      {
        text: "This prints 27 lines, starting with `Ada Ada Ada`. Nothing stops a name from being chosen twice.",
        code: `const names = ["Ada", "Bo", "Cy"]
const line: string[] = []

function fill() {
  if (line.length === names.length) {
    console.log(line.join(" "))
    return
  }
  for (const name of names) {
    line.push(name)
    fill()
    line.pop()
  }
}

fill()`,
        focus: [9, 10],
        seconds: 8,
      },
      {
        text: "So we remember who is already in the line, in a `Set`. A name that's in there is skipped.",
        code: `const names = ["Ada", "Bo", "Cy"]
const line: string[] = []
const used = new Set<string>()

function fill() {
  if (line.length === names.length) {
    console.log(line.join(" "))
    return
  }
  for (const name of names) {
    if (used.has(name)) continue
    line.push(name)
    used.add(name)
    fill()
    line.pop()
  }
}

fill()`,
        focus: [3, 11, 13],
        seconds: 9,
      },
      {
        text: "That printed only one line. After `Ada Bo Cy` everyone stays used forever. If a choice changes two things, you have to undo both.",
        code: `const names = ["Ada", "Bo", "Cy"]
const line: string[] = []
const used = new Set<string>()

function fill() {
  if (line.length === names.length) {
    console.log(line.join(" "))
    return
  }
  for (const name of names) {
    if (used.has(name)) continue
    line.push(name)
    used.add(name)
    fill()
    line.pop()
    used.delete(name)
  }
}

fill()`,
        focus: [12, 13, 15, 16],
        seconds: 10,
      },
      {
        text: "Now there are 6 orders, or permutations. The first place has 3 choices, the second 2, and the last 1. For n names that's n × (n − 1) × … × 1, written as n!. With 10 names it's already 3,628,800.",
        code: `const names = ["Ada", "Bo", "Cy"]
const line: string[] = []
const used = new Set<string>()

function fill() {
  if (line.length === names.length) {
    console.log(line.join(" "))
    return
  }
  for (const name of names) {
    if (used.has(name)) continue
    line.push(name)
    used.add(name)
    fill()
    line.pop()
    used.delete(name)
  }
}

fill()`,
        focus: [10, 11],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "every-pair-of-brackets",
    title: "Every pair of brackets",
    assignment:
      "In code, brackets have to match: `(())` and `()()` are fine, but `())(` isn't, because it closes something that was never opened.\n\nWrite `brackets`. It gets a number of pairs, and returns every text you can make with that many pairs that match.\n\n`brackets(3)` gives `((()))`, `(()())`, `(())()`, `()(())` and `()()()`.\n\n- The order of the texts doesn't matter, but return each only once.\n- There is always at least one pair.\n\nAt every place you have at most two choices. What do you need to know to decide which of them are allowed?",
    starter: `function brackets(pairs: number): string[] {
  throw new Error("todo")
}

console.log(brackets(3))
`,
    solution: `function brackets(pairs: number): string[] {
  const texts: string[] = []
  const chosen: string[] = []

  function add(opened: number, closed: number) {
    if (closed === pairs) {
      texts.push(chosen.join(""))
      return
    }
    if (opened < pairs) {
      chosen.push("(")
      add(opened + 1, closed)
      chosen.pop()
    }
    // Only close what is still open.
    if (closed < opened) {
      chosen.push(")")
      add(opened, closed + 1)
      chosen.pop()
    }
  }

  add(0, 0)
  return texts
}

console.log(brackets(3))
`,
    checks: {
      tests: [
        {
          label: "Works for one and two pairs",
          code: `assert.deepEqual(brackets(1), ["()"])
assert.deepEqual(brackets(2).sort(), ["(())", "()()"])`,
        },
        {
          label: "Finds all five texts with three pairs",
          code: `assert.deepEqual(brackets(3).sort(), ["((()))", "(()())", "(())()", "()(())", "()()()"])`,
        },
        {
          label: "Never closes more than it opened",
          code: `for (const text of brackets(5)) {
  let open = 0
  for (const bracket of text) {
    open += bracket === "(" ? 1 : -1
    assert(open >= 0, text + " closes too early")
  }
  assert.equal(open, 0, text + " doesn't close everything")
}`,
        },
        {
          label: "Finds 1430 different texts with eight pairs",
          code: `const texts = brackets(8)
assert.equal(texts.length, 1430)
assert.equal(new Set(texts).size, 1430)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "keep-them-apart",
    title: "Keep them apart",
    assignment:
      'A group poses for a photo, side by side. Two of them had a fight, so they can\'t stand next to each other.\n\nWrite `lineups`. It gets all the names and the two rivals, and returns every order that is allowed.\n\nFor `["Ada", "Bo", "Cy"]` with rivals `["Ada", "Bo"]` there are two: `["Ada", "Cy", "Bo"]` and `["Bo", "Cy", "Ada"]`.\n\n- All names are different, and both rivals are in the group.\n- The order in which you return the lineups doesn\'t matter.\n- If nothing is allowed, return an empty list.\n\nYou don\'t have to make a whole line first to know that it\'s wrong.',
    starter: `function lineups(names: string[], rivals: [string, string]): string[][] {
  throw new Error("todo")
}

console.log(lineups(["Ada", "Bo", "Cy"], ["Ada", "Bo"]))
`,
    solution: `function lineups(names: string[], rivals: [string, string]): string[][] {
  const all: string[][] = []
  const line: string[] = []
  const used = new Set<string>()

  function canStand(name: string) {
    const neighbor = line.at(-1)
    const bothRivals =
      neighbor !== undefined &&
      rivals.includes(neighbor) &&
      rivals.includes(name)
    return !used.has(name) && !bothRivals
  }

  function fill() {
    if (line.length === names.length) {
      all.push([...line])
      return
    }
    for (const name of names) {
      if (!canStand(name)) continue
      line.push(name)
      used.add(name)
      fill()
      line.pop()
      used.delete(name)
    }
  }

  fill()
  return all
}

console.log(lineups(["Ada", "Bo", "Cy"], ["Ada", "Bo"]))
`,
    checks: {
      tests: [
        {
          label: "Keeps two of three people apart",
          code: `const lines = lineups(["Ada", "Bo", "Cy"], ["Ada", "Bo"]).map((line) => line.join(" "))
assert.deepEqual(lines.sort(), ["Ada Cy Bo", "Bo Cy Ada"])`,
        },
        {
          label: "Works whichever rival comes first",
          code: `const lines = lineups(["Ada", "Bo", "Cy"], ["Cy", "Bo"]).map((line) => line.join(" "))
assert.deepEqual(lines.sort(), ["Bo Ada Cy", "Cy Ada Bo"])`,
        },
        {
          label: "Finds all 480 lineups of six people",
          code: `const lines = lineups(["A", "B", "C", "D", "E", "F"], ["B", "E"]).map((line) => line.join(""))
assert.equal(lines.length, 480)
assert.equal(new Set(lines).size, 480)
assert(lines.every((line) => !line.includes("BE") && !line.includes("EB")), "B and E should never be neighbors")`,
        },
        {
          label: "Gives an empty list if there are only two people",
          code: `assert.deepEqual(lineups(["Ada", "Bo"], ["Ada", "Bo"]), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "groups-without-an-order",
    title: "Groups without an order",
    steps: [
      {
        text: "Eggs come in packs of 2, 3 and 5. We want exactly 8 eggs, and there's enough of every pack. We choose a pack, explore with fewer eggs left, and undo.",
        code: `const packs = [2, 3, 5]
const chosen: number[] = []

function fill(left: number) {
  if (left === 0) console.log(chosen.join(" + "))
  if (left <= 0) return
  for (const pack of packs) {
    chosen.push(pack)
    fill(left - pack)
    chosen.pop()
  }
}

fill(8)`,
        focus: [7, 8, 9, 10, 11],
        seconds: 12,
      },
      {
        text: "This finds six answers, but `3 + 5` and `5 + 3` are the same packs. We want combinations: groups in which the order doesn't count.",
        code: `const packs = [2, 3, 5]
const chosen: number[] = []

function fill(left: number) {
  if (left === 0) console.log(chosen.join(" + "))
  if (left <= 0) return
  for (const pack of packs) {
    chosen.push(pack)
    fill(left - pack)
    chosen.pop()
  }
}

fill(8)`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "The trick is to never look back. With `start`, a call only chooses from the pack at that place and the ones after it. So after a 5, no 3 can follow, and three answers are left.",
        code: `const packs = [2, 3, 5]
const chosen: number[] = []

function fill(left: number, start: number) {
  if (left === 0) console.log(chosen.join(" + "))
  if (left <= 0) return
  for (let i = start; i < packs.length; i++) {
    chosen.push(packs[i])
    fill(left - packs[i], i)
    chosen.pop()
  }
}

fill(8, 0)`,
        focus: [4, 7, 9],
        seconds: 13,
      },
      {
        text: "We pass on `i`, so the same pack can be chosen again. If there is only one of each, pass on `i + 1`. Then only `3 + 5` is left.",
        code: `const packs = [2, 3, 5]
const chosen: number[] = []

function fill(left: number, start: number) {
  if (left === 0) console.log(chosen.join(" + "))
  if (left <= 0) return
  for (let i = start; i < packs.length; i++) {
    chosen.push(packs[i])
    fill(left - packs[i], i + 1)
    chosen.pop()
  }
}

fill(8, 0)`,
        focus: [9],
        seconds: 10,
      },
      {
        text: "The packs go from small to large. So if this one is too big, all the next ones are too, and we can stop the loop. Cutting off tries that can't work is called pruning.",
        code: `const packs = [2, 3, 5]
const chosen: number[] = []

function fill(left: number, start: number) {
  if (left === 0) console.log(chosen.join(" + "))
  for (let i = start; i < packs.length; i++) {
    if (packs[i] > left) break
    chosen.push(packs[i])
    fill(left - packs[i], i + 1)
    chosen.pop()
  }
}

fill(8, 0)`,
        focus: [7],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "kakuro",
    title: "Kakuro",
    assignment:
      "A kakuro is a crossword with numbers. You get a row of empty cells and their total, and fill in the digits 1 to 9. A digit can't be in the same row twice.\n\nWrite `options`. It returns every group of digits that fits, each from low to high. Two cells with a total of 5 can be 1 and 4, or 2 and 3, so `options(2, 5)` is `[[1, 4], [2, 3]]`.\n\n- You need exactly as many digits as there are cells, and there is at least one cell.\n- The order of the groups doesn't matter.\n- If nothing fits, return an empty list.",
    starter: `function options(cells: number, total: number): number[][] {
  throw new Error("todo")
}

console.log(options(2, 5))
`,
    solution: `function options(cells: number, total: number): number[][] {
  const groups: number[][] = []
  const chosen: number[] = []

  function choose(left: number, start: number) {
    if (chosen.length === cells) {
      if (left === 0) groups.push([...chosen])
      return
    }
    for (let digit = start; digit <= 9 && digit <= left; digit++) {
      chosen.push(digit)
      choose(left - digit, digit + 1)
      chosen.pop()
    }
  }

  choose(total, 1)
  return groups
}

console.log(options(2, 5))
`,
    checks: {
      tests: [
        {
          label: "Fills two cells",
          code: `assert.deepEqual(options(2, 5).sort(), [[1, 4], [2, 3]])
assert.deepEqual(options(2, 4), [[1, 3]])`,
        },
        {
          label: "Uses the highest digits",
          code: `assert.deepEqual(options(3, 24), [[7, 8, 9]])
assert.deepEqual(options(1, 9), [[9]])`,
        },
        {
          label: "Finds all twelve groups of four with a total of 20",
          code: `const groups = options(4, 20)
assert.equal(groups.length, 12)
assert.equal(new Set(groups.map((group) => group.join(""))).size, 12)
assert(groups.every((group) => group.length === 4), "Every group should have 4 digits")`,
        },
        {
          label: "Gives an empty list if nothing fits",
          code: `assert.deepEqual(options(2, 18), [])
assert.deepEqual(options(1, 10), [])
assert.deepEqual(options(3, 5), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "skipping-duplicates",
    title: "Skipping duplicates",
    steps: [
      {
        text: "You have three gift cards, and two are the same. We print every group, also the ones that aren't finished. That's another way to get all subsets.",
        code: `const cards = [5, 10, 5]
const chosen: number[] = []

function choose(start: number) {
  console.log(chosen)
  for (let i = start; i < cards.length; i++) {
    chosen.push(cards[i])
    choose(i + 1)
    chosen.pop()
  }
}

choose(0)`,
        focus: [1, 5],
        seconds: 11,
      },
      {
        text: "`[5]` is in there twice, and `[5, 10]` also as `[10, 5]`. You could throw duplicates away at the end, but then you still do all the work. It's better to never make them.",
        code: `const cards = [5, 10, 5]
const chosen: number[] = []

function choose(start: number) {
  console.log(chosen)
  for (let i = start; i < cards.length; i++) {
    chosen.push(cards[i])
    choose(i + 1)
    chosen.pop()
  }
}

choose(0)`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "First, sort the cards. Equal ones are now next to each other, so duplicates always have the same order, like `[5, 10]` and `[5, 10]`.",
        code: `const cards = [5, 10, 5].sort((a, b) => a - b)
const chosen: number[] = []

function choose(start: number) {
  console.log(chosen)
  for (let i = start; i < cards.length; i++) {
    chosen.push(cards[i])
    choose(i + 1)
    chosen.pop()
  }
}

choose(0)`,
        focus: [1],
        seconds: 10,
      },
      {
        text: "Then skip a card that's equal to the one before it. The duplicates are gone, but so is `[5, 5]`. That's too strict.",
        code: `const cards = [5, 10, 5].sort((a, b) => a - b)
const chosen: number[] = []

function choose(start: number) {
  console.log(chosen)
  for (let i = start; i < cards.length; i++) {
    if (i > 0 && cards[i] === cards[i - 1]) continue
    chosen.push(cards[i])
    choose(i + 1)
    chosen.pop()
  }
}

choose(0)`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "One loop makes one choice. In the same loop, a second 5 gives the same groups again. In a deeper call, it's a second card. So we only skip if it isn't the first of this loop: `i > start`.",
        code: `const cards = [5, 10, 5].sort((a, b) => a - b)
const chosen: number[] = []

function choose(start: number) {
  console.log(chosen)
  for (let i = start; i < cards.length; i++) {
    if (i > start && cards[i] === cards[i - 1]) continue
    chosen.push(cards[i])
    choose(i + 1)
    chosen.pop()
  }
}

choose(0)`,
        focus: [7],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "exact-postage",
    title: "Exact postage",
    assignment:
      "You have a drawer full of stamps, and want to pay for a letter exactly. Write `postage`. It gets the values of your stamps and the amount, and returns every group of stamps that adds up to it.\n\nWith stamps `[3, 1, 2, 1]` you can pay 4 in two ways: `[1, 1, 2]` and `[1, 3]`.\n\n- You can use each stamp once. If a value is in the list twice, you have two of them.\n- Two groups with the same values count as one, so return it only once.\n- Put the values in a group from low to high. The order of the groups doesn't matter.\n- All values and the amount are above 0. If it isn't possible, return an empty list.\n\nThe drawer can have 40 equal stamps, so don't make the duplicates and throw them away later.",
    starter: `function postage(stamps: number[], amount: number): number[][] {
  throw new Error("todo")
}

console.log(postage([3, 1, 2, 1], 4))
`,
    solution: `function postage(stamps: number[], amount: number): number[][] {
  const sorted = [...stamps].sort((a, b) => a - b)
  const groups: number[][] = []
  const chosen: number[] = []

  function choose(left: number, start: number) {
    if (left === 0) {
      groups.push([...chosen])
      return
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > left) break
      if (i > start && sorted[i] === sorted[i - 1]) continue
      chosen.push(sorted[i])
      choose(left - sorted[i], i + 1)
      chosen.pop()
    }
  }

  choose(amount, 0)
  return groups
}

console.log(postage([3, 1, 2, 1], 4))
`,
    checks: {
      tests: [
        {
          label: "Finds both ways from the example",
          code: `assert.deepEqual(postage([3, 1, 2, 1], 4).sort(), [[1, 1, 2], [1, 3]])`,
        },
        {
          label: "Never uses a stamp twice",
          code: `assert.deepEqual(postage([2, 3], 4), [])
assert.deepEqual(postage([5, 10], 10), [[10]])`,
        },
        {
          label: "Finds groups with more than one equal stamp",
          code: `const groups = postage([10, 1, 2, 7, 6, 1, 5], 8).map((group) => group.join(" "))
assert.deepEqual(groups.sort(), ["1 1 6", "1 2 5", "1 7", "2 6"])
assert.deepEqual(postage([2, 2, 2], 6), [[2, 2, 2]])`,
        },
        {
          label: "Gives an empty list if it isn't possible",
          code: `assert.deepEqual(postage([5, 5], 7), [])
assert.deepEqual(postage([], 3), [])`,
        },
        {
          label: "Is fast with 40 equal stamps",
          code: `assert.deepEqual(postage(Array(40).fill(1), 20), [Array(20).fill(1)])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fridge-magnets",
    title: "Fridge magnets",
    assignment:
      'There are a few letter magnets on your fridge. Write `arrangements`. It returns every different text you can make if you use all of them.\n\n`arrangements("noon")` gives `nnoo`, `nono`, `noon`, `onno`, `onon` and `oonn`.\n\n- Return every text only once. The order of the texts doesn\'t matter.\n- There is always at least one letter.\n- With 12 times an `a` and one `b`, there are only 13 texts. That should take no time at all, even though 13 magnets can be placed in more than six billion orders.',
    starter: `function arrangements(letters: string): string[] {
  throw new Error("todo")
}

console.log(arrangements("noon"))
`,
    solution: `function arrangements(letters: string): string[] {
  const left = new Map<string, number>()
  for (const letter of letters) {
    left.set(letter, (left.get(letter) ?? 0) + 1)
  }
  const texts: string[] = []
  const chosen: string[] = []

  function place() {
    if (chosen.length === letters.length) {
      texts.push(chosen.join(""))
      return
    }
    // Every different letter is one choice, however many there are of it.
    for (const [letter, count] of left) {
      if (count === 0) continue
      chosen.push(letter)
      left.set(letter, count - 1)
      place()
      chosen.pop()
      left.set(letter, count)
    }
  }

  place()
  return texts
}

console.log(arrangements("noon"))
`,
    checks: {
      tests: [
        {
          label: "Finds all six texts from the example",
          code: `assert.deepEqual(arrangements("noon").sort(), ["nnoo", "nono", "noon", "onno", "onon", "oonn"])`,
        },
        {
          label: "Works if all letters are different",
          code: `assert.deepEqual(arrangements("tea").sort(), ["aet", "ate", "eat", "eta", "tae", "tea"])`,
        },
        {
          label: "Works with one letter, and with equal letters",
          code: `assert.deepEqual(arrangements("x"), ["x"])
assert.deepEqual(arrangements("zzz"), ["zzz"])`,
        },
        {
          label: "Works if equal letters aren't together",
          code: `const texts = arrangements("banana")
assert.equal(texts.length, 60)
assert.equal(new Set(texts).size, 60)`,
        },
        {
          label: "Is fast with many equal letters",
          code: `const texts = arrangements("aaaaaabaaaaaa")
assert.equal(texts.length, 13)
assert.equal(new Set(texts).size, 13)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "placing-queens",
    title: "Placing queens",
    steps: [
      {
        text: "Can you put 4 queens on a board of 4 by 4, so that none can attack another? There's one in each row, so `queens` only has their columns. For now, every square is safe.",
        code: `const size = 4
const queens: number[] = []

function isSafe(col: number) {
  return true
}

function place(): boolean {
  if (queens.length === size) return true
  for (let col = 0; col < size; col++) {
    if (!isSafe(col)) continue
    queens.push(col)
    if (place()) return true
    queens.pop()
  }
  return false
}

console.log(place(), queens)`,
        focus: [2, 4, 5, 6],
        seconds: 13,
      },
      {
        text: "We need one answer, not all of them. So `place` returns whether it worked. On `true` it stops right away, before the undo, and the queens stay on the board.",
        code: `const size = 4
const queens: number[] = []

function isSafe(col: number) {
  return true
}

function place(): boolean {
  if (queens.length === size) return true
  for (let col = 0; col < size; col++) {
    if (!isSafe(col)) continue
    queens.push(col)
    if (place()) return true
    queens.pop()
  }
  return false
}

console.log(place(), queens)`,
        focus: [9, 13, 14, 16],
        seconds: 12,
      },
      {
        text: "A queen attacks everything in her column, so the columns have to be different. Now we get 0, 1, 2, 3. But a queen also attacks diagonally, and this is one long diagonal.",
        code: `const size = 4
const queens: number[] = []

function isSafe(col: number) {
  return queens.every((c) => c !== col)
}

function place(): boolean {
  if (queens.length === size) return true
  for (let col = 0; col < size; col++) {
    if (!isSafe(col)) continue
    queens.push(col)
    if (place()) return true
    queens.pop()
  }
  return false
}

console.log(place(), queens)`,
        focus: [5],
        seconds: 12,
      },
      {
        text: "Two squares are on the same diagonal if they are as many rows apart as columns. With that check, the queens go in columns 1, 3, 0 and 2.",
        code: `const size = 4
const queens: number[] = []

function isSafe(col: number) {
  const row = queens.length
  return queens.every(
    (c, r) => c !== col && Math.abs(c - col) !== row - r
  )
}

function place(): boolean {
  if (queens.length === size) return true
  for (let col = 0; col < size; col++) {
    if (!isSafe(col)) continue
    queens.push(col)
    if (place()) return true
    queens.pop()
  }
  return false
}

console.log(place(), queens)`,
        focus: [5, 6, 7, 8],
        seconds: 12,
      },
      {
        text: "On a normal board of 8 by 8, it puts down a queen only 113 times. Without `isSafe`, there would be more than 16 million boards to look at. Checking early is what makes backtracking fast.",
        code: `const size = 8
const queens: number[] = []
let tries = 0

function isSafe(col: number) {
  const row = queens.length
  return queens.every(
    (c, r) => c !== col && Math.abs(c - col) !== row - r
  )
}

function place(): boolean {
  if (queens.length === size) return true
  for (let col = 0; col < size; col++) {
    if (!isSafe(col)) continue
    tries++
    queens.push(col)
    if (place()) return true
    queens.pop()
  }
  return false
}

console.log(place(), queens, tries)`,
        focus: [1, 16, 24],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-broken-board",
    title: "A broken board",
    assignment:
      "Your chessboard has a few holes in it. In how many ways can you still put one queen in every row, so that none can attack another?\n\nWrite `countQueens`. It gets the size of the board and a list of holes, each with its row and column, counting from 0.\n\n- You can't put a queen on a hole. Queens do attack across it.\n- A board of 4 by 4 has 2 ways. With a hole at `[0, 1]`, only 1 is left.\n- A board of 1 by 1 without holes has 1 way.",
    starter: `function countQueens(size: number, holes: [number, number][]): number {
  throw new Error("todo")
}

console.log(countQueens(4, []))
console.log(countQueens(4, [[0, 1]]))
`,
    solution: `function countQueens(size: number, holes: [number, number][]): number {
  const queens: number[] = []

  function isSafe(col: number) {
    const row = queens.length
    if (holes.some(([r, c]) => r === row && c === col)) return false
    return queens.every((c, r) => c !== col && Math.abs(c - col) !== row - r)
  }

  function count(): number {
    if (queens.length === size) return 1
    let ways = 0
    for (let col = 0; col < size; col++) {
      if (!isSafe(col)) continue
      queens.push(col)
      ways += count()
      queens.pop()
    }
    return ways
  }

  return count()
}

console.log(countQueens(4, []))
console.log(countQueens(4, [[0, 1]]))
`,
    checks: {
      tests: [
        {
          label: "Counts the ways on small boards",
          code: `assert.equal(countQueens(1, []), 1)
assert.equal(countQueens(4, []), 2)
assert.equal(countQueens(6, []), 4)`,
        },
        {
          label: "Gives 0 if it isn't possible",
          code: `assert.equal(countQueens(2, []), 0)
assert.equal(countQueens(3, []), 0)
assert.equal(countQueens(1, [[0, 0]]), 0)`,
        },
        {
          label: "Never puts a queen on a hole",
          code: `assert.equal(countQueens(4, [[0, 1]]), 1)
assert.equal(countQueens(4, [[0, 1], [3, 1]]), 0)
assert.equal(countQueens(4, [[1, 0]]), 1)`,
        },
        {
          label: "Counts all ways on a normal board",
          code: `assert.equal(countQueens(8, []), 92)
assert.equal(countQueens(8, [[0, 0]]), 88)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "routes-through-a-grid",
    title: "Routes through a grid",
    steps: [
      {
        text: "How many routes are there from the top left to the bottom right? Going only right and down, there are 6. Outside the grid, `grid[row]?.[col]` is `undefined`, so we turn back.",
        code: `const grid = ["...", "...", "..."]
let routes = 0

function walk(row: number, col: number) {
  if (!grid[row]?.[col]) return
  if (row === 2 && col === 2) {
    routes++
    return
  }
  walk(row, col + 1)
  walk(row + 1, col)
}

walk(0, 0)
console.log(routes)`,
        focus: [5, 6, 7, 8, 9, 10, 11],
        seconds: 13,
      },
      {
        text: "Now we may also go left and up. Then you could walk in circles forever, so we remember which squares we've `seen`. But this finds only 2 routes.",
        code: `const grid = ["...", "...", "..."]
const seen = new Set<string>()
let routes = 0

function walk(row: number, col: number) {
  const key = row + "," + col
  if (!grid[row]?.[col] || seen.has(key)) return
  if (row === 2 && col === 2) {
    routes++
    return
  }
  seen.add(key)
  walk(row, col + 1)
  walk(row + 1, col)
  walk(row, col - 1)
  walk(row - 1, col)
}

walk(0, 0)
console.log(routes)`,
        focus: [2, 7, 12, 15, 16],
        seconds: 12,
      },
      {
        text: "To search a graph, that was right: visiting a square once is enough. But another route may use the same square. So when we leave it, we undo that too. Now there are 12.",
        code: `const grid = ["...", "...", "..."]
const seen = new Set<string>()
let routes = 0

function walk(row: number, col: number) {
  const key = row + "," + col
  if (!grid[row]?.[col] || seen.has(key)) return
  if (row === 2 && col === 2) {
    routes++
    return
  }
  seen.add(key)
  walk(row, col + 1)
  walk(row + 1, col)
  walk(row, col - 1)
  walk(row - 1, col)
  seen.delete(key)
}

walk(0, 0)
console.log(routes)`,
        focus: [12, 17],
        seconds: 13,
      },
      {
        text: "`seen` now means: on the route I'm walking at the moment. With a wall in the middle, you can only go around it, so 2 routes are left.",
        code: `const grid = ["...", ".#.", "..."]
const seen = new Set<string>()
let routes = 0

function walk(row: number, col: number) {
  const key = row + "," + col
  if (grid[row]?.[col] !== "." || seen.has(key)) return
  if (row === 2 && col === 2) {
    routes++
    return
  }
  seen.add(key)
  walk(row, col + 1)
  walk(row + 1, col)
  walk(row, col - 1)
  walk(row - 1, col)
  seen.delete(key)
}

walk(0, 0)
console.log(routes)`,
        focus: [1, 7],
        seconds: 11,
      },
      {
        text: "Trying every route gets slow very fast. Our 3 by 3 grid had 12 routes. This one of 5 by 5 already has 8,512, and 7 by 7 has more than 500 million.",
        code: `const grid = Array(5).fill(".....")
const seen = new Set<string>()
let routes = 0

function walk(row: number, col: number) {
  const key = row + "," + col
  if (grid[row]?.[col] !== "." || seen.has(key)) return
  if (row === 4 && col === 4) {
    routes++
    return
  }
  seen.add(key)
  walk(row, col + 1)
  walk(row + 1, col)
  walk(row, col - 1)
  walk(row - 1, col)
  seen.delete(key)
}

walk(0, 0)
console.log(routes)`,
        focus: [1, 8],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "word-snake",
    title: "Word snake",
    assignment:
      'Write `hasWord`. It says whether a word is hidden in a grid of letters. The word can start anywhere, and winds through the grid like a snake: every next letter is right above, below, left or right of the one before.\n\n```\nT E A\nR O C\nE E K\n```\n\nThis grid has `TREE` and `ROCK`, but not `TOE`, because diagonal steps aren\'t allowed.\n\n- You can\'t use the same square twice in one word. So `TET` isn\'t in this grid.\n- You get the grid as a list of rows, like `["TEA", "ROC", "EEK"]`.\n- The word has at least one letter, and can be as long as the whole grid.',
    starter: `function hasWord(grid: string[], word: string): boolean {
  throw new Error("todo")
}

const grid = ["TEA", "ROC", "EEK"]
console.log(hasWord(grid, "ROCK"))
console.log(hasWord(grid, "TOE"))
`,
    solution: `function hasWord(grid: string[], word: string): boolean {
  const seen = new Set<string>()

  function search(row: number, col: number, index: number): boolean {
    const key = row + "," + col
    if (grid[row]?.[col] !== word[index] || seen.has(key)) return false
    if (index === word.length - 1) return true
    seen.add(key)
    const found =
      search(row, col + 1, index + 1) ||
      search(row + 1, col, index + 1) ||
      search(row, col - 1, index + 1) ||
      search(row - 1, col, index + 1)
    seen.delete(key)
    return found
  }

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (search(row, col, 0)) return true
    }
  }
  return false
}

const grid = ["TEA", "ROC", "EEK"]
console.log(hasWord(grid, "ROCK"))
console.log(hasWord(grid, "TOE"))
`,
    checks: {
      tests: [
        {
          label: "Finds words that wind through the grid",
          code: `const rows = ["TEA", "ROC", "EEK"]
assert(hasWord(rows, "TREE"), "TREE should be found")
assert(hasWord(rows, "ROCK"), "ROCK should be found")
assert(hasWord(rows, "KCA"), "KCA should be found, going up")
assert(hasWord(["A"], "A"), "A should be found in a grid of one letter")`,
        },
        {
          label: "Doesn't take diagonal steps, or skip letters",
          code: `const rows = ["TEA", "ROC", "EEK"]
assert(!hasWord(rows, "TOE"), "TOE needs a diagonal step")
assert(!hasWord(rows, "TEAK"), "TEAK skips a square")
assert(!hasWord(rows, "ZOO"), "There is no Z")`,
        },
        {
          label: "Never uses a square twice",
          code: `assert(!hasWord(["TEA", "ROC", "EEK"], "TET"), "TET uses the T twice")
assert(!hasWord(["AB"], "ABAB"), "ABAB uses both squares twice")`,
        },
        {
          label: "Frees the squares of a failed try",
          code: `assert(hasWord(["ABCE", "SFES", "ADEE"], "ABCESEEEFS"), "ABCESEEEFS should be found")
assert(hasWord(["CCBC", "CAAA", "CAAB"], "BAAACBCC"), "BAAACBCC should be found")`,
        },
        {
          label: "Is fast with a word as long as the grid",
          code: `const rows = ["ABCDEF", "LKJIHG", "MNOPQR", "XWVUTS", "YZABCD", "JIHGFE"]
assert(hasWord(rows, "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJ"), "The long word should be found")
assert(!hasWord(rows, "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIX"), "This word has another last letter")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fill-the-shelves",
    title: "Fill the shelves",
    assignment:
      "You're moving, and want to put all your boxes on shelves. It only looks good if every shelf ends up exactly equally full.\n\nWrite `canFill`. It gets the width of every box and the number of shelves, and says whether that's possible.\n\n- `canFill([4, 3, 1, 2, 2], 3)` is `true`: 4, 3 + 1 and 2 + 2.\n- `canFill([4, 4, 4], 2)` is `false`. Both shelves would need 6.\n- Every box has to be on a shelf, and no shelf stays empty.\n- There is at least one box, and at least one shelf. All widths are whole numbers above 0.\n\nThere can be 16 boxes. With 4 shelves, that's more than four billion ways to place them. So think about which tries you can skip, and what you know before you even start.",
    starter: `function canFill(boxes: number[], shelves: number): boolean {
  throw new Error("todo")
}

console.log(canFill([4, 3, 1, 2, 2], 3))
console.log(canFill([4, 4, 4], 2))
`,
    solution: `function canFill(boxes: number[], shelves: number): boolean {
  const total = boxes.reduce((sum, box) => sum + box, 0)
  if (total % shelves !== 0) return false
  const width = total / shelves

  // Large boxes have the fewest places, so failing happens early.
  const sorted = [...boxes].sort((a, b) => b - a)
  const space: number[] = Array(shelves).fill(width)

  function place(index: number): boolean {
    if (index === sorted.length) return true
    const box = sorted[index]
    const tried = new Set<number>()
    for (let shelf = 0; shelf < shelves; shelf++) {
      // Two shelves with the same space left are the same choice.
      if (box > space[shelf] || tried.has(space[shelf])) continue
      tried.add(space[shelf])
      space[shelf] -= box
      if (place(index + 1)) return true
      space[shelf] += box
    }
    return false
  }

  return place(0)
}

console.log(canFill([4, 3, 1, 2, 2], 3))
console.log(canFill([4, 4, 4], 2))
`,
    checks: {
      tests: [
        {
          label: "Fills all shelves equally",
          code: `assert.equal(canFill([4, 3, 1, 2, 2], 3), true)
assert.equal(canFill([3, 3, 3, 3], 2), true)
assert.equal(canFill([7], 1), true)`,
        },
        {
          label: "Tries again if the largest boxes don't go together",
          code: `assert.equal(canFill([5, 4, 4, 3, 3, 3], 2), true)`,
        },
        {
          label: "Says no if it doesn't fit",
          code: `assert.equal(canFill([4, 4, 4], 2), false)
assert.equal(canFill([5, 1, 1, 1], 2), false)
assert.equal(canFill([1, 2, 4], 2), false)
assert.equal(canFill([6], 2), false)`,
        },
        {
          label: "Is fast with 16 boxes",
          code: `assert.equal(canFill([9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 5], 4), false)
assert.equal(canFill([8, 8, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 5, 5, 5, 5], 4), true)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "small-sudoku",
    title: "Small sudoku",
    assignment:
      "The last one: a sudoku of 6 by 6. Every row, every column and every block has the numbers 1 to 6 exactly once. A block is 2 rows high and 3 columns wide.\n\n```\n1 _ _ | _ 5 _\n_ 5 _ | 1 _ _\n------+------\n_ _ 1 | _ _ 4\n5 _ _ | 2 _ _\n------+------\n_ 1 _ | _ 4 _\n_ _ 5 | _ _ 2\n```\n\nWrite `solve`. It gets the rows, with a 0 for every empty square, and returns the solved sudoku.\n\n- If there is no solution, return `null`. The numbers that are already there never break a rule themselves.\n- If there is more than one solution, any of them is fine.\n- Don't change the grid you get.\n\nSolve it in parts: finding the next empty square, checking whether a number fits there, and trying.",
    starter: `function solve(grid: number[][]): number[][] | null {
  throw new Error("todo")
}

const solved = solve([
  [1, 0, 0, 0, 5, 0],
  [0, 5, 0, 1, 0, 0],
  [0, 0, 1, 0, 0, 4],
  [5, 0, 0, 2, 0, 0],
  [0, 1, 0, 0, 4, 0],
  [0, 0, 5, 0, 0, 2],
])
console.log(solved?.map((row) => row.join(" ")).join("\\n"))
`,
    solution: `function solve(grid: number[][]): number[][] | null {
  const cells = grid.map((row) => [...row])

  function fits(row: number, col: number, value: number) {
    const top = row - (row % 2)
    const left = col - (col % 3)
    for (let i = 0; i < 6; i++) {
      if (cells[row][i] === value || cells[i][col] === value) return false
      const blockRow = top + Math.floor(i / 3)
      if (cells[blockRow][left + (i % 3)] === value) return false
    }
    return true
  }

  function fill(index: number): boolean {
    if (index === 36) return true
    const row = Math.floor(index / 6)
    const col = index % 6
    if (cells[row][col] !== 0) return fill(index + 1)
    for (let value = 1; value <= 6; value++) {
      if (!fits(row, col, value)) continue
      cells[row][col] = value
      if (fill(index + 1)) return true
      cells[row][col] = 0
    }
    return false
  }

  return fill(0) ? cells : null
}

const solved = solve([
  [1, 0, 0, 0, 5, 0],
  [0, 5, 0, 1, 0, 0],
  [0, 0, 1, 0, 0, 4],
  [5, 0, 0, 2, 0, 0],
  [0, 1, 0, 0, 4, 0],
  [0, 0, 5, 0, 0, 2],
])
console.log(solved?.map((row) => row.join(" ")).join("\\n"))
`,
    checks: {
      tests: [
        {
          label: "Solves a sudoku with one solution",
          code: `assert.deepEqual(solve([
  [1, 0, 3, 4, 0, 6],
  [4, 5, 0, 1, 2, 0],
  [2, 0, 1, 5, 6, 4],
  [0, 6, 4, 2, 0, 1],
  [3, 1, 0, 6, 4, 5],
  [0, 4, 5, 0, 1, 2],
]), [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 1, 5, 6, 4],
  [5, 6, 4, 2, 3, 1],
  [3, 1, 2, 6, 4, 5],
  [6, 4, 5, 3, 1, 2],
])`,
        },
        {
          label: "Follows all rules in an empty sudoku",
          code: `const cells = solve(Array.from({ length: 6 }, () => Array(6).fill(0)))
assert(cells, "An empty sudoku has a solution")
const six = [0, 1, 2, 3, 4, 5]
for (const i of six) {
  const block = six.map((j) => cells[i - (i % 2) + Math.floor(j / 3)][(i % 2) * 3 + (j % 3)])
  assert.equal(new Set(cells[i]).size, 6, "A row has the same number twice")
  assert.equal(new Set(cells.map((row) => row[i])).size, 6, "A column has the same number twice")
  assert.equal(new Set(block).size, 6, "A block has the same number twice")
}
assert(cells.flat().every((value) => six.includes(value - 1)), "Only use 1 to 6")`,
        },
        {
          label: "Gives null if there is no solution",
          code: `assert.equal(solve([
  [1, 2, 3, 4, 5, 0],
  [4, 5, 6, 1, 2, 0],
  [2, 3, 1, 5, 0, 6],
  [0, 6, 4, 0, 3, 1],
  [3, 0, 2, 6, 0, 5],
  [6, 4, 0, 3, 0, 2],
]), null)`,
        },
        {
          label: "Leaves the original grid alone",
          code: `const grid = Array.from({ length: 6 }, () => Array(6).fill(0))
grid[0][0] = 3
const cells = solve(grid)
assert.equal(cells?.[0][0], 3)
assert.equal(grid.flat().filter((value) => value !== 0).length, 1)`,
        },
      ],
    },
  },
]
