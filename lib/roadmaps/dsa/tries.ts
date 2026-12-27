import type { Item } from "@/lib/roadmaps/types"

export const tries: Item[] = [
  {
    kind: "lesson",
    slug: "a-node-per-letter",
    title: "A node per letter",
    steps: [
      {
        text: "A trie is a tree that stores words letter by letter. You say it like “try”. Each node has an object with the nodes that can come next, one per letter. We start with an empty root.",
        code: `type Trie = { next: Record<string, Trie> }
const newNode = (): Trie => ({ next: {} })
const root = newNode()

console.log(root)`,
        focus: [1, 2, 3],
        seconds: 12,
      },
      {
        text: "To insert a word, you walk down from the root. If there's no node for a letter yet, `??=` makes one. The letters aren't in the nodes themselves, but on the way to them.",
        code: `type Trie = { next: Record<string, Trie> }
const newNode = (): Trie => ({ next: {} })
const root = newNode()

function insert(word: string) {
  let node = root
  for (const letter of word) {
    node = node.next[letter] ??= newNode()
  }
}

insert("car")
console.log(root.next)`,
        focus: [5, 6, 7, 8],
        seconds: 12,
      },
      {
        text: "`draw` shows the tree, with every next letter further to the right. `car` and `cat` share the nodes for `c` and `a`. Words with the same start take the same path.",
        code: `type Trie = { next: Record<string, Trie> }
const newNode = (): Trie => ({ next: {} })
const root = newNode()

function insert(word: string) {
  let node = root
  for (const letter of word) {
    node = node.next[letter] ??= newNode()
  }
}

function draw(node: Trie, indent = "") {
  for (const [letter, child] of Object.entries(node.next)) {
    console.log(indent + letter)
    draw(child, indent + "  ")
  }
}

for (const word of ["car", "cat", "dog"]) insert(word)
draw(root)`,
        focus: [12, 13, 14, 15, 16, 17, 19],
        seconds: 13,
      },
      {
        text: "Now we also insert `care`. It goes on where `car` stops. But then you can't see anymore that `car` is a word too. And is `ca` one? The tree doesn't say.",
        code: `type Trie = { next: Record<string, Trie> }
const newNode = (): Trie => ({ next: {} })
const root = newNode()

function insert(word: string) {
  let node = root
  for (const letter of word) {
    node = node.next[letter] ??= newNode()
  }
}

function draw(node: Trie, indent = "") {
  for (const [letter, child] of Object.entries(node.next)) {
    console.log(indent + letter)
    draw(child, indent + "  ")
  }
}

for (const word of ["car", "cat", "dog", "care"]) insert(word)
draw(root)`,
        focus: [19],
        seconds: 11,
      },
      {
        text: "So every node gets a mark, `end`, that says whether a word ends there. `draw` shows it as a star. Now `car` and `care` both have one, and `ca` doesn't.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

function insert(word: string) {
  let node = root
  for (const letter of word) {
    node = node.next[letter] ??= newNode()
  }
  node.end = true
}

function draw(node: Trie, indent = "") {
  for (const [letter, child] of Object.entries(node.next)) {
    console.log(indent + letter + (child.end ? " *" : ""))
    draw(child, indent + "  ")
  }
}

for (const word of ["car", "cat", "dog", "care"]) insert(word)
draw(root)`,
        focus: [1, 2, 10, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "a-broken-dictionary",
    title: "A broken dictionary",
    assignment:
      "This dictionary has a function to insert a word, and one to look it up. The program should print `true`, `true` and `false`: `car` and `cat` are in there, and `ca` isn't.\n\nThere is one mistake in `insert`, and one in `has`. Find and fix them. Draw the tree on paper if you don't see what happens.\n\n- `has` says `true` only for whole words that were inserted, not for the start of one.\n- It doesn't matter in which order the words go in.",
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function insert(root: Trie, word: string) {
  let node = root
  for (const letter of word) {
    node.next[letter] = newNode()
    node = node.next[letter]
  }
  node.end = true
}

function has(root: Trie, word: string): boolean {
  let node = root
  for (const letter of word) {
    if (!node.next[letter]) return false
    node = node.next[letter]
  }
  return true
}

const root = newNode()
insert(root, "car")
insert(root, "cat")
console.log(has(root, "car"))
console.log(has(root, "cat"))
console.log(has(root, "ca"))
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function insert(root: Trie, word: string) {
  let node = root
  for (const letter of word) {
    node = node.next[letter] ??= newNode()
  }
  node.end = true
}

function has(root: Trie, word: string): boolean {
  let node = root
  for (const letter of word) {
    if (!node.next[letter]) return false
    node = node.next[letter]
  }
  return node.end
}

const root = newNode()
insert(root, "car")
insert(root, "cat")
console.log(has(root, "car"))
console.log(has(root, "cat"))
console.log(has(root, "ca"))
`,
    checks: {
      tests: [
        {
          label: "Keeps words with the same start",
          code: `const root = newNode()
for (const word of ["car", "cat", "cow"]) insert(root, word)
for (const word of ["car", "cat", "cow"]) {
  assert(has(root, word), word + " should be in the dictionary")
}`,
        },
        {
          label: "Doesn't find the start of a word",
          code: `const root = newNode()
insert(root, "care")
assert(!has(root, "car"), "car was never inserted")
assert(!has(root, ""), "The empty text was never inserted")`,
        },
        {
          label: "Works in any order",
          code: `const root = newNode()
insert(root, "care")
insert(root, "car")
assert(has(root, "car"), "car should be in the dictionary")
assert(has(root, "care"), "care should still be in the dictionary")`,
        },
        {
          label: "Doesn't find other words",
          code: `const root = newNode()
insert(root, "car")
assert(!has(root, "cart"), "cart was never inserted")
assert(!has(root, "dog"), "dog was never inserted")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "looking-up-a-start",
    title: "Looking up a start",
    steps: [
      {
        text: "We put a few words in again, this time in one loop. The start of a word is called a prefix. `ca` is a prefix of `car`, and `car` is one of `care`.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "care", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}`,
        focus: [5, 6, 7, 8, 9],
        seconds: 11,
      },
      {
        text: "`find` walks down along the letters of a text. It returns the node where you end up, or `undefined` if there's no way to go on.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "care", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function find(text: string): Trie | undefined {
  let node: Trie | undefined = root
  for (const letter of text) node = node?.next[letter]
  return node
}

console.log(find("care"), find("cow"))`,
        focus: [11, 12, 13, 14],
        seconds: 11,
      },
      {
        text: "That one function answers two questions. Is there a node? Then some word starts with this text. Is it also marked? Then the text is a word itself. `ca` is only a prefix, `car` is both.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "care", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function find(text: string): Trie | undefined {
  let node: Trie | undefined = root
  for (const letter of text) node = node?.next[letter]
  return node
}

for (const text of ["ca", "car", "cow"]) {
  const node = find(text)
  console.log(text, node !== undefined, node?.end ?? false)
}`,
        focus: [18, 19],
        seconds: 13,
      },
      {
        text: "A `Set` also tells you right away whether `car` is a word. But to know if any word starts with `ca`, you'd have to go through all of them. That is what a trie is for.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "care", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function find(text: string): Trie | undefined {
  let node: Trie | undefined = root
  for (const letter of text) node = node?.next[letter]
  return node
}

for (const text of ["ca", "car", "cow"]) {
  const node = find(text)
  console.log(text, node !== undefined, node?.end ?? false)
}`,
        focus: [11, 13],
        seconds: 12,
      },
      {
        text: "Looking up takes one step per letter, whether there are ten words or a million: O(length). The price is memory. Every node is an object with another object in it, just for one letter.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "care", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function find(text: string): Trie | undefined {
  let node: Trie | undefined = root
  for (const letter of text) node = node?.next[letter]
  return node
}

for (const text of ["ca", "car", "cow"]) {
  const node = find(text)
  console.log(text, node !== undefined, node?.end ?? false)
}`,
        focus: [2, 13],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "what-they-share",
    title: "What they share",
    assignment:
      'Write `sharedStart`. It gets a list of words, and returns the longest start that they all have. For `["flower", "flow", "flight"]` that\'s `fl`.\n\n- If they share nothing, return an empty text.\n- With one word, the answer is that word. Without words, it\'s an empty text.\n- The same word can be in the list twice, and a word can be empty.\n\nPut the words in a trie, and look at its shape. How far do you walk down from the root, and what makes you stop? There are two reasons.',
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function sharedStart(words: string[]): string {
  throw new Error("todo")
}

console.log(sharedStart(["flower", "flow", "flight"]))
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function sharedStart(words: string[]): string {
  const root = newNode()
  for (const word of words) {
    let node = root
    for (const letter of word) node = node.next[letter] ??= newNode()
    node.end = true
  }

  let shared = ""
  let node = root
  // Stop where a word ends, or where the words go different ways.
  while (!node.end) {
    const letters = Object.keys(node.next)
    if (letters.length !== 1) break
    shared += letters[0]
    node = node.next[letters[0]]
  }
  return shared
}

console.log(sharedStart(["flower", "flow", "flight"]))
`,
    checks: {
      tests: [
        {
          label: "Stops where the words go different ways",
          code: `assert.equal(sharedStart(["flower", "flow", "flight"]), "fl")
assert.equal(sharedStart(["interview", "internet", "interval"]), "inter")`,
        },
        {
          label: "Stops where one of the words ends",
          code: `assert.equal(sharedStart(["care", "car", "cart"]), "car")
assert.equal(sharedStart(["a", "ab", "abc"]), "a")
assert.equal(sharedStart(["", "abc"]), "")`,
        },
        {
          label: "Gives an empty text if they share nothing",
          code: `assert.equal(sharedStart(["dog", "cat"]), "")
assert.equal(sharedStart([]), "")`,
        },
        {
          label: "Works with one word, or equal words",
          code: `assert.equal(sharedStart(["alone"]), "alone")
assert.equal(sharedStart(["same", "same"]), "same")`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "who-is-calling",
    title: "Who is calling",
    assignment:
      'The first digits of a phone number tell you which country it\'s from. But the codes have different lengths, and one can be the start of another: `1` is the United States, and `1242` is the Bahamas. The longest code that fits is the right one.\n\nWrite `makeLookup`. It gets all codes with their countries, and returns a function that finds the country of a number.\n\n```\nconst lookup = makeLookup({ "1": "United States", "1242": "Bahamas" })\nlookup("12425550123") // "Bahamas"\nlookup("12125550123") // "United States"\n```\n\n- If no code fits, the answer is `undefined`.\n- The number has to start with the whole code. So `lookup("124")` is the United States.\n\nA node doesn\'t have to be just marked. It can also hold a value.',
    starter: `type Lookup = (number: string) => string | undefined

function makeLookup(codes: Record<string, string>): Lookup {
  throw new Error("todo")
}

const lookup = makeLookup({
  "1": "United States",
  "1242": "Bahamas",
  "31": "Netherlands",
})
console.log(lookup("12425550123"))
console.log(lookup("12125550123"))
`,
    solution: `type Lookup = (number: string) => string | undefined
type Trie = { next: Record<string, Trie>; country?: string }
const newNode = (): Trie => ({ next: {} })

function makeLookup(codes: Record<string, string>): Lookup {
  const root = newNode()
  for (const [code, country] of Object.entries(codes)) {
    let node = root
    for (const digit of code) node = node.next[digit] ??= newNode()
    node.country = country
  }

  return (number) => {
    let node = root
    let country: string | undefined
    for (const digit of number) {
      if (!node.next[digit]) break
      node = node.next[digit]
      // Remember the last country we came past.
      country = node.country ?? country
    }
    return country
  }
}

const lookup = makeLookup({
  "1": "United States",
  "1242": "Bahamas",
  "31": "Netherlands",
})
console.log(lookup("12425550123"))
console.log(lookup("12125550123"))
`,
    checks: {
      tests: [
        {
          label: "Finds codes of different lengths",
          code: `const lookup = makeLookup({ "1": "United States", "31": "Netherlands", "352": "Luxembourg", "358": "Finland" })
assert.equal(lookup("31201234567"), "Netherlands")
assert.equal(lookup("35891234567"), "Finland")
assert.equal(lookup("12125550123"), "United States")`,
        },
        {
          label: "Picks the longest code that fits",
          code: `const lookup = makeLookup({ "1242": "Bahamas", "1": "United States", "1246": "Barbados" })
assert.equal(lookup("12425550123"), "Bahamas")
assert.equal(lookup("12465550123"), "Barbados")`,
        },
        {
          label: "Goes back to a shorter code if the long one stops fitting",
          code: `const lookup = makeLookup({ "1": "United States", "1242": "Bahamas" })
assert.equal(lookup("12495550123"), "United States")
assert.equal(lookup("124"), "United States")`,
        },
        {
          label: "Gives undefined if no code fits",
          code: `const lookup = makeLookup({ "31": "Netherlands", "352": "Luxembourg" })
assert.equal(lookup("4915112345"), undefined)
assert.equal(lookup("3"), undefined)
assert.equal(lookup("35"), undefined)
assert.equal(lookup(""), undefined)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "popular-searches",
    title: "Popular searches",
    assignment:
      'A web shop wants to know what people search for. Finish `SearchLog`:\n\n- `add(text)` remembers one search.\n- `count(start)` returns how many searches so far began with that text.\n\nAfter `shoes`, `shirt`, `shoes` and `hat`, `count("sh")` is 3 and `count("sho")` is 2.\n\n- If someone searches for the same thing again, it counts again.\n- A search also begins with itself, so `count("hat")` is 1.\n- Every search begins with the empty text, so `count("")` is the number of searches.\n\nThe shop asks for a count 100,000 times, with 100,000 searches in the log. So you can\'t visit all searches, or all nodes below a prefix, for every count.',
    starter: `class SearchLog {
  add(text: string) {
    throw new Error("todo")
  }

  count(start: string): number {
    throw new Error("todo")
  }
}

const log = new SearchLog()
for (const text of ["shoes", "shirt", "shoes", "hat"]) log.add(text)
console.log(log.count("sh"), log.count("sho"))
`,
    solution: `type Trie = { next: Record<string, Trie>; count: number }
const newNode = (): Trie => ({ next: {}, count: 0 })

class SearchLog {
  root = newNode()

  add(text: string) {
    let node = this.root
    node.count++
    for (const letter of text) {
      node = node.next[letter] ??= newNode()
      // One more search that goes through this node.
      node.count++
    }
  }

  count(start: string): number {
    let node: Trie | undefined = this.root
    for (const letter of start) node = node?.next[letter]
    return node?.count ?? 0
  }
}

const log = new SearchLog()
for (const text of ["shoes", "shirt", "shoes", "hat"]) log.add(text)
console.log(log.count("sh"), log.count("sho"))
`,
    checks: {
      tests: [
        {
          label: "Counts searches with the same start",
          code: `const log = new SearchLog()
for (const text of ["shoes", "shirt", "shoes", "hat"]) log.add(text)
assert.equal(log.count("sh"), 3)
assert.equal(log.count("sho"), 2)
assert.equal(log.count("hat"), 1)`,
        },
        {
          label: "Gives 0 if no search starts like that",
          code: `const log = new SearchLog()
assert.equal(log.count("sh"), 0)
log.add("hat")
assert.equal(log.count("hats"), 0)
assert.equal(log.count("at"), 0)`,
        },
        {
          label: "Counts all searches for an empty text",
          code: `const log = new SearchLog()
assert.equal(log.count(""), 0)
log.add("a")
log.add("a")
log.add("b")
assert.equal(log.count(""), 3)`,
        },
        {
          label: "Keeps counting after a question",
          code: `const log = new SearchLog()
log.add("red shoes")
assert.equal(log.count("red"), 1)
log.add("red")
assert.equal(log.count("red"), 2)
assert.equal(new SearchLog().count("red"), 0)`,
        },
        {
          label: "Is fast with 100,000 searches and counts",
          code: `const log = new SearchLog()
for (let i = 0; i < 100_000; i++) log.add("s" + i)
let total = 0
for (let i = 0; i < 100_000; i++) total += log.count("s")
assert.equal(total, 10_000_000_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "words-in-order",
    title: "Words in order",
    steps: [
      {
        text: "To get the words out again, you walk through the whole tree. On the way down, `word` grows by a letter each time. At every mark, there's a word to print.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["dog", "cat", "care", "car"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function print(node: Trie, word: string) {
  if (node.end) console.log(word)
  for (const letter of Object.keys(node.next)) {
    print(node.next[letter], word + letter)
  }
}

print(root, "")`,
        focus: [11, 12, 13, 14, 15],
        seconds: 12,
      },
      {
        text: "`car` already comes before `care`, although it was inserted later. A node is visited before the ones below it, so a prefix always comes first. That's pre-order, as you know it from trees.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["dog", "cat", "care", "car"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function print(node: Trie, word: string) {
  if (node.end) console.log(word)
  for (const letter of Object.keys(node.next)) {
    print(node.next[letter], word + letter)
  }
}

print(root, "")`,
        focus: [12, 13],
        seconds: 12,
      },
      {
        text: "But `dog` comes before `cat`, because the letters are in the order in which they came in. Sort the letters in each node, and all words come out in alphabetical order.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["dog", "cat", "care", "car"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function print(node: Trie, word: string) {
  if (node.end) console.log(word)
  for (const letter of Object.keys(node.next).sort()) {
    print(node.next[letter], word + letter)
  }
}

print(root, "")`,
        focus: [13],
        seconds: 11,
      },
      {
        text: "You don't have to start at the root. If you start at the node of `ca`, you only get words with that prefix. That's autocomplete: walk to what was typed, and print what's below it.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["dog", "cat", "care", "car"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function print(node: Trie, word: string) {
  if (node.end) console.log(word)
  for (const letter of Object.keys(node.next).sort()) {
    print(node.next[letter], word + letter)
  }
}

print(root.next.c.next.a, "ca")`,
        focus: [18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "while-you-type",
    title: "While you type",
    assignment:
      'A search box shows suggestions after every letter you type. Write `suggest`. It gets all the products and what someone types, and returns a list of suggestions **for every letter**: the first 3 products in alphabetical order that start with what\'s typed so far.\n\nWith products `mouse`, `mobile`, `monitor`, `money`, and `mou` as the text:\n\n```\n[\n  ["mobile", "money", "monitor"],\n  ["mobile", "money", "monitor"],\n  ["mouse"],\n]\n```\n\n- With fewer than 3 products that fit, show them all. If nothing fits, the list is empty.\n- After a letter that doesn\'t fit, nothing after it fits either.\n- All products are different, in small letters. Something is always typed.\n\nIt\'s nice if you stop looking once you have three, instead of collecting everything below a node.',
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function suggest(products: string[], typed: string): string[][] {
  throw new Error("todo")
}

console.log(suggest(["mouse", "mobile", "monitor", "money"], "mou"))
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function suggest(products: string[], typed: string): string[][] {
  const root = newNode()
  for (const product of products) {
    let node = root
    for (const letter of product) node = node.next[letter] ??= newNode()
    node.end = true
  }

  function collect(node: Trie, word: string, found: string[]) {
    if (found.length === 3) return
    if (node.end) found.push(word)
    for (const letter of Object.keys(node.next).sort()) {
      collect(node.next[letter], word + letter, found)
    }
  }

  let node: Trie | undefined = root
  return [...typed].map((letter, index) => {
    const found: string[] = []
    node = node?.next[letter]
    if (node) collect(node, typed.slice(0, index + 1), found)
    return found
  })
}

console.log(suggest(["mouse", "mobile", "monitor", "money"], "mou"))
`,
    checks: {
      tests: [
        {
          label: "Suggests products after every letter",
          code: `assert.deepEqual(suggest(["mouse", "mobile", "monitor", "money"], "mou"), [
  ["mobile", "money", "monitor"],
  ["mobile", "money", "monitor"],
  ["mouse"],
])`,
        },
        {
          label: "Shows at most 3, in alphabetical order",
          code: `assert.deepEqual(suggest(["tee", "tax", "tie", "tab", "top"], "t"), [["tab", "tax", "tee"]])`,
        },
        {
          label: "Puts a product before longer ones that start with it",
          code: `assert.deepEqual(suggest(["penguin", "pencil", "pen", "pent"], "pen"), [
  ["pen", "pencil", "penguin"],
  ["pen", "pencil", "penguin"],
  ["pen", "pencil", "penguin"],
])`,
        },
        {
          label: "Stays empty after a letter that doesn't fit",
          code: `assert.deepEqual(suggest(["bag", "bat"], "bxag"), [["bag", "bat"], [], [], []])
assert.deepEqual(suggest(["bag"], "bags"), [["bag"], ["bag"], ["bag"], []])
assert.deepEqual(suggest([], "a"), [[]])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "short-names",
    title: "Short names",
    assignment:
      'In a terminal you don\'t want to type whole names. Write `shorten`. For every name, it returns the shortest start that belongs to that name only.\n\nFor `["anna", "anton", "bas"]` that\'s `["ann", "ant", "b"]`. With `an` you can\'t tell the first two apart.\n\n- Sometimes a whole name is the start of another one. Then no start of it is unique, so return the name itself. `["bo", "bob"]` stays `["bo", "bob"]`.\n- Return them in the order of the names. All names are different, and have at least one letter.\n- It should be fast with 60,000 names, so you can\'t compare every name with all the others.',
    starter: `function shorten(names: string[]): string[] {
  throw new Error("todo")
}

console.log(shorten(["anna", "anton", "bas"]))
`,
    solution: `type Trie = { next: Record<string, Trie>; count: number }
const newNode = (): Trie => ({ next: {}, count: 0 })

function shorten(names: string[]): string[] {
  const root = newNode()
  for (const name of names) {
    let node = root
    for (const letter of name) {
      node = node.next[letter] ??= newNode()
      node.count++
    }
  }

  return names.map((name) => {
    let node = root
    let start = ""
    for (const letter of name) {
      node = node.next[letter]
      start += letter
      // Only this name comes past here.
      if (node.count === 1) break
    }
    return start
  })
}

console.log(shorten(["anna", "anton", "bas"]))
`,
    checks: {
      tests: [
        {
          label: "Finds the shortest unique start",
          code: `assert.deepEqual(shorten(["anna", "anton", "bas"]), ["ann", "ant", "b"])
assert.deepEqual(shorten(["status", "stash", "start", "commit"]), ["stat", "stas", "star", "c"])`,
        },
        {
          label: "Keeps a name that starts another one",
          code: `assert.deepEqual(shorten(["bo", "bob"]), ["bo", "bob"])
assert.deepEqual(shorten(["roberta", "rob", "robert"]), ["roberta", "rob", "robert"])`,
        },
        {
          label: "Needs one letter if nothing looks like it",
          code: `assert.deepEqual(shorten(["zoe"]), ["z"])
assert.deepEqual(shorten([]), [])`,
        },
        {
          label: "Is fast with 60,000 names",
          code: `const names = Array.from({ length: 60_000 }, (_, i) => "user" + (100_000 + i) + "x")
const short = shorten(names)
assert.equal(short[0], "user100000")
assert.equal(short[59_999], "user159999")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "any-letter-will-do",
    title: "Any letter will do",
    steps: [
      {
        text: "Looking up a word also works with recursion. Take the first letter, and ask the next node about the rest. When there are no letters left, the mark has the answer.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "cat", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function has(node: Trie, text: string): boolean {
  if (text === "") return node.end
  const child = node.next[text[0]]
  return child !== undefined && has(child, text.slice(1))
}

console.log(has(root, "cat"), has(root, "cow"))`,
        focus: [11, 12, 13, 14],
        seconds: 12,
      },
      {
        text: "Now for a crossword: a dot can be any letter. We don't know where to go, so we try every child, and one that works is enough. That's backtracking, with the trie as the choices.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "cat", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function has(node: Trie, text: string): boolean {
  if (text === "") return node.end
  const rest = text.slice(1)
  if (text[0] === ".") {
    return Object.values(node.next).some((c) => has(c, rest))
  }
  const child = node.next[text[0]]
  return child !== undefined && has(child, rest)
}

console.log(has(root, "c.t"), has(root, "c.w"))`,
        focus: [14, 15, 16],
        seconds: 13,
      },
      {
        text: "A dot stands for exactly one letter, so the length still has to be right. `.o.` finds `dog`, but `do.g` finds nothing, and neither do two dots.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "cat", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function has(node: Trie, text: string): boolean {
  if (text === "") return node.end
  const rest = text.slice(1)
  if (text[0] === ".") {
    return Object.values(node.next).some((c) => has(c, rest))
  }
  const child = node.next[text[0]]
  return child !== undefined && has(child, rest)
}

console.log(has(root, ".o."), has(root, "do.g"), has(root, ".."))`,
        focus: [12, 21],
        seconds: 11,
      },
      {
        text: "With a set, you'd have to try all 26 letters for every dot, so three dots give 17,576 words to look up. The trie only goes where words are. For `...` it stops at the first word it finds.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()

for (const word of ["car", "cat", "dog"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

function has(node: Trie, text: string): boolean {
  if (text === "") return node.end
  const rest = text.slice(1)
  if (text[0] === ".") {
    return Object.values(node.next).some((c) => has(c, rest))
  }
  const child = node.next[text[0]]
  return child !== undefined && has(child, rest)
}

console.log(has(root, "..."))`,
        focus: [15, 21],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "one-letter-off",
    title: "One letter off",
    assignment:
      'Someone hit the wrong key once. Which words could they have meant? Write `makeChecker`. It gets all the words, and returns a function that finds every word in which **exactly one letter** is different.\n\n```\nconst check = makeChecker(["cat", "car", "cow", "cart", "bat"])\ncheck("cat") // "car" and "bat"\n```\n\n- `cat` isn\'t in the answer itself, because it has no wrong letter.\n- The length has to be the same, so `cart` isn\'t in there either.\n- The order of the answer doesn\'t matter. If nothing fits, it\'s an empty list.\n- All words are different, and have only small letters.\n\nThere can be 100,000 words, and the function is called 30,000 times. So you can\'t compare what was typed with every word.',
    starter: `type Checker = (typed: string) => string[]

function makeChecker(words: string[]): Checker {
  throw new Error("todo")
}

const check = makeChecker(["cat", "car", "cow", "cart", "bat"])
console.log(check("cat"))
`,
    solution: `type Checker = (typed: string) => string[]
type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function makeChecker(words: string[]): Checker {
  const root = newNode()
  for (const word of words) {
    let node = root
    for (const letter of word) node = node.next[letter] ??= newNode()
    node.end = true
  }

  return (typed) => {
    const found: string[] = []

    function walk(node: Trie, word: string, wrong: boolean) {
      if (word.length === typed.length) {
        if (wrong && node.end) found.push(word)
        return
      }
      const right = typed[word.length]
      // After the wrong letter, there's only one way to go.
      const letters = wrong ? [right] : Object.keys(node.next)
      for (const letter of letters) {
        const child = node.next[letter]
        if (child) walk(child, word + letter, wrong || letter !== right)
      }
    }

    walk(root, "", false)
    return found
  }
}

const check = makeChecker(["cat", "car", "cow", "cart", "bat"])
console.log(check("cat"))
`,
    checks: {
      tests: [
        {
          label: "Finds words with one other letter",
          code: `const check = makeChecker(["cat", "car", "cow", "cart", "bat"])
assert.deepEqual(check("cat").sort(), ["bat", "car"])
assert.deepEqual(check("cot").sort(), ["cat", "cow"])`,
        },
        {
          label: "Leaves out the word itself, and other lengths",
          code: `const check = makeChecker(["dog", "dogs", "do"])
assert.deepEqual(check("dog"), [])
assert.deepEqual(check("dig"), ["dog"])`,
        },
        {
          label: "Allows only one wrong letter",
          code: `const check = makeChecker(["house", "mouse"])
assert.deepEqual(check("moose"), ["mouse"])
assert.deepEqual(check("hoosy"), [])
assert.deepEqual(check(""), [])`,
        },
        {
          label: "Is fast with 100,000 words",
          code: `const toWord = (i: number) => String(100_000 + i).slice(1).replace(/\\d/g, (digit) => "abcdefghij"[Number(digit)])
const check = makeChecker(Array.from({ length: 100_000 }, (_, i) => toWord(i)))
let total = 0
for (let i = 0; i < 30_000; i++) total += check(toWord(i)).length
assert.equal(total, 30_000 * 45)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "taking-a-word-out",
    title: "Taking a word out",
    steps: [
      {
        text: "This trie is written out by hand, so you see every node. It has two words: `do` ends at the `o`, and `dog` at the `g`.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const g: Trie = { next: {}, end: true }
const o: Trie = { next: { g }, end: true }
const d: Trie = { next: { o }, end: false }
const root: Trie = { next: { d }, end: false }

console.dir(root, { depth: null })`,
        focus: [2, 3, 4, 5],
        seconds: 11,
      },
      {
        text: "To delete `do`, you can't throw its node away, because `dog` needs it too. Taking the mark away is enough.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const g: Trie = { next: {}, end: true }
const o: Trie = { next: { g }, end: true }
const d: Trie = { next: { o }, end: false }
const root: Trie = { next: { d }, end: false }

o.end = false

console.dir(root, { depth: null })`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "But what if you delete `dog`? Without its mark, the `g` stays behind and leads nowhere. If you keep doing that, the tree fills up with dead branches.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const g: Trie = { next: {}, end: true }
const o: Trie = { next: { g }, end: true }
const d: Trie = { next: { o }, end: false }
const root: Trie = { next: { d }, end: false }

g.end = false

console.dir(root, { depth: null })`,
        focus: [7],
        seconds: 10,
      },
      {
        text: "So we walk down with recursion, and take the mark away at the end. For now, this does the same as before.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const g: Trie = { next: {}, end: true }
const o: Trie = { next: { g }, end: true }
const d: Trie = { next: { o }, end: false }
const root: Trie = { next: { d }, end: false }

function remove(node: Trie, word: string) {
  if (word === "") node.end = false
  const child = node.next[word[0]]
  if (!child) return
  remove(child, word.slice(1))
}

remove(root, "dog")
console.dir(root, { depth: null })`,
        focus: [7, 8, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "On the way back up, each node looks at its child. If that has no mark and nothing below it, no word needs it anymore, so it goes. The `g` is gone, and the `o` stays, because of `do`.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const g: Trie = { next: {}, end: true }
const o: Trie = { next: { g }, end: true }
const d: Trie = { next: { o }, end: false }
const root: Trie = { next: { d }, end: false }

function remove(node: Trie, word: string) {
  if (word === "") node.end = false
  const child = node.next[word[0]]
  if (!child) return
  remove(child, word.slice(1))
  const empty = Object.keys(child.next).length === 0
  if (empty && !child.end) delete node.next[word[0]]
}

remove(root, "dog")
console.dir(root, { depth: null })`,
        focus: [12, 13],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "cut-the-branch",
    title: "Cut the branch",
    assignment:
      'Write `removeAll`. It takes every word that starts with a prefix out of a trie, and returns how many that were.\n\nWith `car`, `care`, `cart` and `dog`, `removeAll(root, "car")` returns 3, and only `dog` is left.\n\n- Leave no dead branches. In the example, the nodes for `c` and `a` have to go too, because no word needs them anymore.\n- Words that are shorter than the prefix stay. After `removeAll(root, "dog")`, `do` is still there.\n- If no word starts with the prefix, return 0 and change nothing.\n- An empty prefix takes everything out. The root itself always stays.\n\n`insert` is already there. The words are never empty.',
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function insert(root: Trie, word: string) {
  let node = root
  for (const letter of word) node = node.next[letter] ??= newNode()
  node.end = true
}

function removeAll(root: Trie, prefix: string): number {
  throw new Error("todo")
}

const root = newNode()
for (const word of ["car", "care", "cart", "dog"]) insert(root, word)
console.log(removeAll(root, "car"))
console.dir(root, { depth: null })
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function insert(root: Trie, word: string) {
  let node = root
  for (const letter of word) node = node.next[letter] ??= newNode()
  node.end = true
}

function countWords(node: Trie): number {
  let count = node.end ? 1 : 0
  for (const child of Object.values(node.next)) count += countWords(child)
  return count
}

function removeAll(root: Trie, prefix: string): number {
  if (prefix === "") {
    const count = countWords(root)
    root.next = {}
    return count
  }
  const child = root.next[prefix[0]]
  if (!child) return 0
  const count = removeAll(child, prefix.slice(1))
  const empty = Object.keys(child.next).length === 0
  // At the end of the prefix, the word itself goes too.
  if (empty && (!child.end || prefix.length === 1)) {
    delete root.next[prefix[0]]
  }
  return count
}

const root = newNode()
for (const word of ["car", "care", "cart", "dog"]) insert(root, word)
console.log(removeAll(root, "car"))
console.dir(root, { depth: null })
`,
    checks: {
      tests: [
        {
          label: "Takes out every word with the prefix",
          code: `const build = (words: string[]) => {
  const root = newNode()
  for (const word of words) insert(root, word)
  return root
}
const root = build(["car", "care", "cart", "dog"])
assert.equal(removeAll(root, "car"), 3)
assert.deepEqual(root, build(["dog"]))`,
        },
        {
          label: "Leaves shorter words, and other branches",
          code: `const build = (words: string[]) => {
  const root = newNode()
  for (const word of words) insert(root, word)
  return root
}
const root = build(["do", "dog", "dogs", "door", "cat"])
assert.equal(removeAll(root, "dog"), 2)
assert.deepEqual(root, build(["do", "door", "cat"]))
assert.equal(removeAll(root, "doo"), 1)
assert.deepEqual(root, build(["do", "cat"]))`,
        },
        {
          label: "Works if the prefix isn't a word itself",
          code: `const build = (words: string[]) => {
  const root = newNode()
  for (const word of words) insert(root, word)
  return root
}
const root = build(["shoes", "shirt", "sun"])
assert.equal(removeAll(root, "sh"), 2)
assert.deepEqual(root, build(["sun"]))`,
        },
        {
          label: "Changes nothing if no word has the prefix",
          code: `const build = (words: string[]) => {
  const root = newNode()
  for (const word of words) insert(root, word)
  return root
}
const root = build(["car", "dog"])
assert.equal(removeAll(root, "care"), 0)
assert.equal(removeAll(root, "cow"), 0)
assert.deepEqual(root, build(["car", "dog"]))`,
        },
        {
          label: "Takes everything out with an empty prefix",
          code: `const root = newNode()
for (const word of ["a", "ab", "b"]) insert(root, word)
assert.equal(removeAll(root, ""), 3)
assert.deepEqual(root, newNode())
assert.equal(removeAll(root, ""), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "text-without-spaces",
    title: "Text without spaces",
    steps: [
      {
        text: "Someone forgot the spaces. Can you split `carpets` into words we know? We walk through the trie from the first letter. Every mark on the way is a word that fits, and the next word can start behind it.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()
for (const word of ["car", "carpet", "pets"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

const text = "carpets"
let node = root
for (let i = 0; i < text.length; i++) {
  node = node.next[text[i]]
  if (!node) break
  if (node.end) console.log("next word at", i + 1)
}`,
        focus: [11, 12, 13, 14, 15],
        seconds: 14,
      },
      {
        text: "There are two: after `car`, and after `carpet`. If you're greedy and take the longest, only an `s` is left, and you're stuck. So we remember both places, in a table.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()
for (const word of ["car", "carpet", "pets"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

const text = "carpets"
const canStart: boolean[] = Array(text.length + 1).fill(false)
canStart[0] = true
let node = root
for (let i = 0; i < text.length; i++) {
  node = node.next[text[i]]
  if (!node) break
  if (node.end) canStart[i + 1] = true
}

console.log(canStart)`,
        focus: [11, 12, 17],
        seconds: 13,
      },
      {
        text: "Then we do the same from every place where a word can start. From 3 we find `pets`, so 7 becomes true too. That's the end of the text, so it can be split.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()
for (const word of ["car", "carpet", "pets"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

const text = "carpets"
const canStart: boolean[] = Array(text.length + 1).fill(false)
canStart[0] = true
for (let start = 0; start < text.length; start++) {
  let node = canStart[start] ? root : undefined
  for (let i = start; i < text.length; i++) {
    node = node?.next[text[i]]
    if (!node) break
    if (node.end) canStart[i + 1] = true
  }
}

console.log(canStart, canStart[text.length])`,
        focus: [13, 14, 15, 18, 22],
        seconds: 13,
      },
      {
        text: "This is dynamic programming: `canStart` has the answers for shorter pieces of the text. The trie does the rest. One walk finds all words at a place, and stops as soon as no word can fit.",
        code: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })
const root = newNode()
for (const word of ["car", "carpet", "pets"]) {
  let node = root
  for (const char of word) node = node.next[char] ??= newNode()
  node.end = true
}

const text = "carpets"
const canStart: boolean[] = Array(text.length + 1).fill(false)
canStart[0] = true
for (let start = 0; start < text.length; start++) {
  let node = canStart[start] ? root : undefined
  for (let i = start; i < text.length; i++) {
    node = node?.next[text[i]]
    if (!node) break
    if (node.end) canStart[i + 1] = true
  }
}

console.log(canStart, canStart[text.length])`,
        focus: [11, 16, 17],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "read-it-both-ways",
    title: "Read it both ways",
    assignment:
      'Some texts without spaces can be read in more than one way. Write `countReadings`. It gets a text and the words you know, and returns in how many ways the text can be split into those words.\n\n`countReadings("carpets", ["car", "carpet", "pets", "s"])` is 2: `car pets` and `carpet s`.\n\n- You can use a word more than once.\n- All letters have to be part of a word. If that\'s not possible, there are 0 ways.\n- All words are different. The text and the words have at least one letter.\n- There can be trillions of ways, so don\'t go past them one by one.',
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function countReadings(text: string, words: string[]): number {
  throw new Error("todo")
}

console.log(countReadings("carpets", ["car", "carpet", "pets", "s"]))
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function countReadings(text: string, words: string[]): number {
  const root = newNode()
  for (const word of words) {
    let node = root
    for (const letter of word) node = node.next[letter] ??= newNode()
    node.end = true
  }

  // ways[i]: the number of ways to split the first i letters.
  const ways: number[] = Array(text.length + 1).fill(0)
  ways[0] = 1
  for (let start = 0; start < text.length; start++) {
    if (ways[start] === 0) continue
    let node = root
    for (let i = start; i < text.length; i++) {
      node = node.next[text[i]]
      if (!node) break
      if (node.end) ways[i + 1] += ways[start]
    }
  }
  return ways[text.length]
}

console.log(countReadings("carpets", ["car", "carpet", "pets", "s"]))
`,
    checks: {
      tests: [
        {
          label: "Counts both ways to read the example",
          code: `assert.equal(countReadings("carpets", ["car", "carpet", "pets", "s"]), 2)`,
        },
        {
          label: "Uses a word more than once",
          code: `assert.equal(countReadings("byebye", ["bye"]), 1)
assert.equal(countReadings("aaaa", ["a", "aa"]), 5)`,
        },
        {
          label: "Gives 0 if letters are left over",
          code: `assert.equal(countReadings("carpets", ["car", "carpet", "pet"]), 0)
assert.equal(countReadings("cats", ["dog"]), 0)
assert.equal(countReadings("car", ["carpet"]), 0)`,
        },
        {
          label: "Is fast with trillions of ways",
          code: `assert.equal(countReadings("a".repeat(70), ["a", "aa"]), 308061521170129)
assert.equal(countReadings("a".repeat(70) + "b", ["a", "aa", "aaa"]), 0)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "word-search",
    title: "Word search",
    assignment:
      'The last one of this track. You get a grid of letters and a long list of words. Write `findWords`, which returns all words that are hidden in the grid.\n\nYou know the rules from the word snake in Backtracking: a word can start anywhere, every next letter is right above, below, left or right, and a word can\'t use the same square twice.\n\n```\nT E A\nR O C\nE E K\n```\n\nWith the words `tree`, `rock`, `tea`, `toe` and `coat`, the answer is `tree`, `rock` and `tea`.\n\n- You get the grid as a list of rows, all in small letters, like `["tea", "roc", "eek"]`.\n- The order of the answer doesn\'t matter. Return a word only once, even if it\'s in the grid in more places.\n- All words are different, and have at least one letter.\n- There can be 2,000 words that look a lot like each other. Searching the grid again for each word is too slow.\n\nSo turn it around: walk through the grid once, and let the trie tell you at every step whether it still makes sense to go on.',
    starter: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function findWords(grid: string[], words: string[]): string[] {
  throw new Error("todo")
}

const words = ["tree", "rock", "tea", "toe", "coat"]
console.log(findWords(["tea", "roc", "eek"], words))
`,
    solution: `type Trie = { next: Record<string, Trie>; end: boolean }
const newNode = (): Trie => ({ next: {}, end: false })

function findWords(grid: string[], words: string[]): string[] {
  const root = newNode()
  for (const word of words) {
    let node = root
    for (const letter of word) node = node.next[letter] ??= newNode()
    node.end = true
  }

  const letters = grid.map((row) => [...row])
  const found: string[] = []

  function walk(row: number, col: number, node: Trie, word: string) {
    const letter = letters[row]?.[col]
    const child = letter && node.next[letter]
    if (!child) return
    if (child.end) {
      found.push(word + letter)
      // So we don't find it again.
      child.end = false
    }
    // An empty square never fits, so we can't come back here.
    letters[row][col] = ""
    walk(row, col + 1, child, word + letter)
    walk(row + 1, col, child, word + letter)
    walk(row, col - 1, child, word + letter)
    walk(row - 1, col, child, word + letter)
    letters[row][col] = letter
  }

  for (let row = 0; row < letters.length; row++) {
    for (let col = 0; col < letters[row].length; col++) {
      walk(row, col, root, "")
    }
  }
  return found
}

const words = ["tree", "rock", "tea", "toe", "coat"]
console.log(findWords(["tea", "roc", "eek"], words))
`,
    checks: {
      tests: [
        {
          label: "Finds the words from the example",
          code: `const words = ["tree", "rock", "tea", "toe", "coat"]
assert.deepEqual(findWords(["tea", "roc", "eek"], words).sort(), ["rock", "tea", "tree"])`,
        },
        {
          label: "Finds words inside other words",
          code: `assert.deepEqual(findWords(["cart", "sdne"], ["car", "cart", "art", "a", "cat", "carts", "end"]).sort(), ["a", "art", "car", "cart", "end"])`,
        },
        {
          label: "Returns a word only once",
          code: `assert.deepEqual(findWords(["aa", "aa"], ["a", "aa"]).sort(), ["a", "aa"])`,
        },
        {
          label: "Never uses a square twice",
          code: `assert.deepEqual(findWords(["ab"], ["aba", "ab", "ba", "bab"]).sort(), ["ab", "ba"])
assert.deepEqual(findWords(["abce", "sfes", "adee"], ["abceseeefs", "abcb"]), ["abceseeefs"])
assert.deepEqual(findWords(["ab"], ["x"]), [])`,
        },
        {
          label: "Is fast with 2,000 words that look alike",
          code: `const grid = Array(6).fill("aaaaaa")
const words = Array.from({ length: 2000 }, (_, i) => "a".repeat(12) + "bcdefghijk"[i % 10] + i)
assert.deepEqual(findWords(grid, [...words, "aaaa"]), ["aaaa"])`,
        },
      ],
    },
  },
]
