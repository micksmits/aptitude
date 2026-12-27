import type { Item } from "@/lib/roadmaps/types"

export const linkedLists: Item[] = [
  {
    kind: "lesson",
    slug: "nodes",
    title: "Nodes",
    steps: [
      {
        text: "In an array, values are next to each other in memory. In a linked list, each value can be anywhere, and it points to the next one. Such a value with its pointer is a node.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
console.log(milan)`,
        focus: [1, 3],
        seconds: 12,
      },
      {
        text: "This is a train journey. Paris points to Milan. That's a reference to the same object, not a copy. The last node points to `null`, because nothing comes after it.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
const paris: ListNode = { value: "Paris", next: milan }
console.log(paris)`,
        focus: [3, 4],
        seconds: 11,
      },
      {
        text: "The first node is called the head. If you have that one, you have the whole list, because you can get to all the others from there.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
const paris: ListNode = { value: "Paris", next: milan }
const head: ListNode = { value: "London", next: paris }
console.log(head.value, head.next?.value)`,
        focus: [5, 6],
        seconds: 10,
      },
      {
        text: "To see all the values, you walk through the list. `node` starts at the head and goes to the next one each time, until there's nothing left.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
const paris: ListNode = { value: "Paris", next: milan }
const head: ListNode = { value: "London", next: paris }

let node: ListNode | null = head
while (node !== null) {
  console.log(node.value)
  node = node.next
}`,
        focus: [7, 8, 9, 10, 11],
        seconds: 10,
      },
      {
        text: "There is no `head[2]`. The nodes aren't side by side, so you can't calculate where the third one is. You have to walk there, and that's O(n). An array is better at this.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
const paris: ListNode = { value: "Paris", next: milan }
const head: ListNode = { value: "London", next: paris }

let node: ListNode | null = head
while (node !== null) {
  console.log(node.value)
  node = node.next
}`,
        focus: [8, 10],
        seconds: 12,
      },
      {
        text: "But adding something at the front is O(1). You make one node that points to the old head, and nothing has to move. In an array, all the others would have to.",
        code: `type ListNode = { value: string; next: ListNode | null }

const milan: ListNode = { value: "Milan", next: null }
const paris: ListNode = { value: "Paris", next: milan }
let head: ListNode = { value: "London", next: paris }
head = { value: "Leeds", next: head }

let node: ListNode | null = head
while (node !== null) {
  console.log(node.value)
  node = node.next
}`,
        focus: [6],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "weigh-the-train",
    title: "Weigh the train",
    assignment:
      "Every wagon of a train is a node, and its value is how heavy it is. `totalWeight` should add them all up, but this train of 10, 20 and 30 tonnes comes out at 30.\n\nFind out which wagon it forgets, and why. An empty list is `null`, and weighs 0. At the moment, the function even crashes on that.\n\n`fromArray` makes a list out of an array. You'll see it, and its opposite `toArray`, in the next challenges too. You don't have to change them.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function totalWeight(head: ListNode | null): number {
  let total = 0
  let node = head
  while (node!.next !== null) {
    total += node!.value
    node = node!.next
  }
  return total
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

console.log(totalWeight(fromArray([10, 20, 30])))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function totalWeight(head: ListNode | null): number {
  let total = 0
  let node = head
  while (node !== null) {
    total += node.value
    node = node.next
  }
  return total
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

console.log(totalWeight(fromArray([10, 20, 30])))
`,
    checks: {
      tests: [
        {
          label: "Weighs every wagon",
          code: `assert.equal(totalWeight(fromArray([10, 20, 30])), 60)`,
        },
        {
          label: "Works with one wagon",
          code: `assert.equal(totalWeight(fromArray([15])), 15)`,
        },
        {
          label: "Returns 0 for an empty list",
          code: `assert.equal(totalWeight(null), 0)`,
        },
        {
          label: "Leaves the list as it is",
          code: `const head = fromArray([1, 2, 3])
totalWeight(head)
assert.deepEqual(head, { value: 1, next: { value: 2, next: { value: 3, next: null } } })`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "changing-the-links",
    title: "Changing the links",
    steps: [
      {
        text: "Here's a list with three nodes: A, B and D. We also have variables for the nodes themselves, so we can change them.",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

for (let n: ListNode | null = a; n; n = n.next) {
  console.log(n.value)
}`,
        focus: [3, 4, 5],
        seconds: 9,
      },
      {
        text: "C should go between B and D. First we let C point to what comes after B. Then we let B point to C. Two links, and it's in the list.",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

const c: ListNode = { value: "C", next: b.next }
b.next = c

for (let n: ListNode | null = a; n; n = n.next) {
  console.log(n.value)
}`,
        focus: [7, 8],
        seconds: 11,
      },
      {
        text: "The order matters. If B points to C first, `b.next` is already C itself. So C ends up pointing to itself, and nothing points to D anymore. We've lost the rest of the list.",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

const c: ListNode = { value: "C", next: null }
b.next = c
c.next = b.next
console.log(c.next === c)`,
        focus: [8, 9, 10],
        seconds: 13,
      },
      {
        text: "So first connect the new node, and only then let the old one point to it. Never change a link while it's your only way to the rest.",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

const c: ListNode = { value: "C", next: null }
c.next = b.next
b.next = c

for (let n: ListNode | null = a; n; n = n.next) {
  console.log(n.value)
}`,
        focus: [8, 9],
        seconds: 11,
      },
      {
        text: "To remove B, let the node before it skip it. A now points to C. Nobody can get to B anymore from the head, so it's no longer in the list.",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

const c: ListNode = { value: "C", next: null }
c.next = b.next
b.next = c
a.next = b.next

for (let n: ListNode | null = a; n; n = n.next) {
  console.log(n.value)
}`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "Both only change one or two links, so they're O(1), no matter how long the list is. But you do need the node before it. If you still have to walk there, that part is O(n).",
        code: `type ListNode = { value: string; next: ListNode | null }

const d: ListNode = { value: "D", next: null }
const b: ListNode = { value: "B", next: d }
const a: ListNode = { value: "A", next: b }

const c: ListNode = { value: "C", next: null }
c.next = b.next
b.next = c
a.next = b.next

for (let n: ListNode | null = a; n; n = n.next) {
  console.log(n.value)
}`,
        focus: [8, 9, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "in-the-right-place",
    title: "In the right place",
    assignment:
      "A list of scores is sorted from low to high. Write `insertSorted`, which adds a new score in the right place, and returns the head of the list.\n\nSo adding 5 to `2 → 4 → 9` gives `2 → 4 → 5 → 9`.\n\n- The new score can be the lowest of all. Then it's the new head.\n- It can also be the highest, and go at the end.\n- The list can be empty, so `null`.\n- Keep the nodes that are already there, and make only one new one.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function insertSorted(head: ListNode | null, value: number): ListNode {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(insertSorted(fromArray([2, 4, 9]), 5)))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function insertSorted(head: ListNode | null, value: number): ListNode {
  if (head === null || value <= head.value) return { value, next: head }

  let node = head
  while (node.next !== null && node.next.value < value) {
    node = node.next
  }
  node.next = { value, next: node.next }
  return head
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(insertSorted(fromArray([2, 4, 9]), 5)))
`,
    checks: {
      tests: [
        {
          label: "Inserts in the middle",
          code: `assert.deepEqual(toArray(insertSorted(fromArray([2, 4, 9]), 5)), [2, 4, 5, 9])
assert.deepEqual(toArray(insertSorted(fromArray([2, 4, 4, 9]), 4)), [2, 4, 4, 4, 9])`,
        },
        {
          label: "Inserts at the front and at the end",
          code: `assert.deepEqual(toArray(insertSorted(fromArray([2, 4]), 1)), [1, 2, 4])
assert.deepEqual(toArray(insertSorted(fromArray([2, 4]), 7)), [2, 4, 7])`,
        },
        {
          label: "Works with an empty list",
          code: `assert.deepEqual(toArray(insertSorted(null, 3)), [3])`,
        },
        {
          label: "Keeps the nodes that were there",
          code: `const head = fromArray([2, 4, 9])!
const last = head.next!.next
const result = insertSorted(head, 5)
assert(result === head, "The first node should still be the same one")
assert(result.next!.next!.next === last, "The last node should still be the same one")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-dummy-head",
    title: "A dummy head",
    steps: [
      {
        text: "This removes the first node with a certain value. We look for the node before it, because that's the one whose link has to change.",
        code: `type ListNode = { value: number; next: ListNode | null }

function remove(head: ListNode | null, value: number) {
  let node = head
  while (node?.next && node.next.value !== value) {
    node = node.next
  }
  if (node?.next) node.next = node.next.next
  return head
}

const second = { value: 8, next: { value: 5, next: null } }
console.log(remove({ value: 3, next: second }, 8))`,
        focus: [4, 5, 6, 8],
        seconds: 11,
      },
      {
        text: "But it can't remove the 3. That's the head, and there's no node before it. So we need extra code for that case. It's easy to forget, and it comes back in almost every function for lists.",
        code: `type ListNode = { value: number; next: ListNode | null }

function remove(head: ListNode | null, value: number) {
  if (head?.value === value) return head.next
  let node = head
  while (node?.next && node.next.value !== value) {
    node = node.next
  }
  if (node?.next) node.next = node.next.next
  return head
}

const second = { value: 8, next: { value: 5, next: null } }
console.log(remove({ value: 3, next: second }, 3))`,
        focus: [4, 14],
        seconds: 13,
      },
      {
        text: "The trick is to put a node in front of the list yourself. It's called a dummy head, and its value doesn't matter. Now every real node has one before it, so the extra case is gone.",
        code: `type ListNode = { value: number; next: ListNode | null }

function remove(head: ListNode | null, value: number) {
  const dummy: ListNode = { value: 0, next: head }
  let node = dummy
  while (node.next && node.next.value !== value) {
    node = node.next
  }
  if (node.next) node.next = node.next.next
  return dummy.next
}

const second = { value: 8, next: { value: 5, next: null } }
console.log(remove({ value: 3, next: second }, 3))`,
        focus: [4, 5],
        seconds: 13,
      },
      {
        text: "At the end, return `dummy.next`, and not `head`. If the first node was removed, `head` still points to that old one.",
        code: `type ListNode = { value: number; next: ListNode | null }

function remove(head: ListNode | null, value: number) {
  const dummy: ListNode = { value: 0, next: head }
  let node = dummy
  while (node.next && node.next.value !== value) {
    node = node.next
  }
  if (node.next) node.next = node.next.next
  return dummy.next
}

const second = { value: 8, next: { value: 5, next: null } }
console.log(remove({ value: 3, next: second }, 3))`,
        focus: [10],
        seconds: 10,
      },
      {
        text: "It also works for an empty list. `dummy.next` is `null` then, so nothing happens and you get `null` back.",
        code: `type ListNode = { value: number; next: ListNode | null }

function remove(head: ListNode | null, value: number) {
  const dummy: ListNode = { value: 0, next: head }
  let node = dummy
  while (node.next && node.next.value !== value) {
    node = node.next
  }
  if (node.next) node.next = node.next.next
  return dummy.next
}

console.log(remove(null, 3))`,
        focus: [4, 13],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "remove-them-all",
    title: "Remove them all",
    assignment:
      "Write `removeAll`. It removes **every** node with a certain value, and returns the head of what's left.\n\nWithout the sevens, `7 → 1 → 7 → 7 → 2` becomes `1 → 2`.\n\n- There can be several in a row, also at the front or at the end.\n- If nothing is left, or the list was already empty, return `null`.\n- Change the links of the nodes that are there, and don't make a new list.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function removeAll(head: ListNode | null, value: number): ListNode | null {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(removeAll(fromArray([7, 1, 7, 7, 2]), 7)))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function removeAll(head: ListNode | null, value: number): ListNode | null {
  const dummy: ListNode = { value: 0, next: head }
  let node = dummy
  while (node.next !== null) {
    // After removing one, stay here: the next one may have to go too.
    if (node.next.value === value) node.next = node.next.next
    else node = node.next
  }
  return dummy.next
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(removeAll(fromArray([7, 1, 7, 7, 2]), 7)))
`,
    checks: {
      tests: [
        {
          label: "Removes several in a row",
          code: `assert.deepEqual(toArray(removeAll(fromArray([1, 7, 7, 7, 2]), 7)), [1, 2])`,
        },
        {
          label: "Removes them at the front and at the end",
          code: `assert.deepEqual(toArray(removeAll(fromArray([7, 7, 1, 2]), 7)), [1, 2])
assert.deepEqual(toArray(removeAll(fromArray([1, 2, 7, 7]), 7)), [1, 2])`,
        },
        {
          label: "Returns null if nothing is left",
          code: `assert.equal(removeAll(fromArray([7, 7, 7]), 7), null)
assert.equal(removeAll(null, 7), null)`,
        },
        {
          label: "Keeps the other nodes",
          code: `const head = fromArray([1, 7, 2])!
const last = head.next!.next
const result = removeAll(head, 7)
assert(result === head, "The first node should still be the same one")
assert(result.next === last, "The last node should still be the same one")
assert.deepEqual(toArray(removeAll(fromArray([1, 2]), 7)), [1, 2])`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "two-lists-into-one",
    title: "Two lists into one",
    assignment:
      "Two gates of a stadium each have a list of arrival times, sorted from early to late. Write `mergeSorted`, which makes one sorted list out of both, and returns its head.\n\n`1 → 4 → 6` and `2 → 4 → 9` become `1 → 2 → 4 → 4 → 6 → 9`.\n\n- If two times are equal, the node from `left` goes first.\n- One of the lists can be empty, or both. One can also be much longer than the other.\n- Use the nodes you already have, and make no new ones for the result. One helper node at the front is fine.\n- Don't put the values in an array to sort them.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function mergeSorted(
  left: ListNode | null,
  right: ListNode | null
): ListNode | null {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(mergeSorted(fromArray([1, 4, 6]), fromArray([2, 4, 9]))))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function mergeSorted(
  left: ListNode | null,
  right: ListNode | null
): ListNode | null {
  const dummy: ListNode = { value: 0, next: null }
  let last = dummy
  while (left !== null && right !== null) {
    if (left.value <= right.value) {
      last.next = left
      left = left.next
    } else {
      last.next = right
      right = right.next
    }
    last = last.next
  }
  // What's left is already sorted and connected.
  last.next = left ?? right
  return dummy.next
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(mergeSorted(fromArray([1, 4, 6]), fromArray([2, 4, 9]))))
`,
    checks: {
      tests: [
        {
          label: "Merges two sorted lists",
          code: `const merged = mergeSorted(fromArray([1, 4, 6]), fromArray([2, 4, 9]))
assert.deepEqual(toArray(merged), [1, 2, 4, 4, 6, 9])`,
        },
        {
          label: "Keeps the rest of the longest list",
          code: `assert.deepEqual(toArray(mergeSorted(fromArray([5]), fromArray([1, 6, 7, 8]))), [1, 5, 6, 7, 8])
assert.deepEqual(toArray(mergeSorted(fromArray([2, 3, 4]), fromArray([1]))), [1, 2, 3, 4])`,
        },
        {
          label: "Works with empty lists",
          code: `assert.deepEqual(toArray(mergeSorted(null, fromArray([1, 2]))), [1, 2])
assert.deepEqual(toArray(mergeSorted(fromArray([1, 2]), null)), [1, 2])
assert.equal(mergeSorted(null, null), null)`,
        },
        {
          label: "Uses the same nodes, and left goes first",
          code: `const left = fromArray([3])
const right = fromArray([3])
const merged = mergeSorted(left, right)
assert(merged === left, "The first node should be the one from left")
assert(merged!.next === right, "The second node should be the one from right")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "turning-it-around",
    title: "Turning it around",
    steps: [
      {
        text: "We want this list from back to front, so 3, 2, 1. The values can stay where they are. Only the links have to point the other way.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let node: ListNode | null = head
while (node !== null) {
  console.log(node.value, "points to", node.next?.value)
  node = node.next
}`,
        focus: [3, 4, 5],
        seconds: 11,
      },
      {
        text: "Each node has to point to the one before it. But a node doesn't know which one that is. So while we walk, we remember it in `previous`. Before the first, there's nothing.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let previous: ListNode | null = null
let node: ListNode | null = head
while (node !== null) {
  console.log(node.value, "comes after", previous?.value)
  previous = node
  node = node.next
}`,
        focus: [7, 11],
        seconds: 12,
      },
      {
        text: "If we now change `node.next`, we lose the way to the rest. That's why we first keep the next node in a variable of its own.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let previous: ListNode | null = null
let node: ListNode | null = head
while (node !== null) {
  const next: ListNode | null = node.next
  console.log(node.value, "comes after", previous?.value)
  previous = node
  node = next
}`,
        focus: [10, 13],
        seconds: 10,
      },
      {
        text: "And then we can turn the link around. Now 1 points to nothing, 2 points to 1, and 3 points to 2.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let previous: ListNode | null = null
let node: ListNode | null = head
while (node !== null) {
  const next: ListNode | null = node.next
  node.next = previous
  console.log(node.value, "points to", node.next?.value)
  previous = node
  node = next
}`,
        focus: [11, 12],
        seconds: 9,
      },
      {
        text: "At the end, `node` is `null`, and `previous` is the last node we saw. That's the new head. `head` is still node 1, which is now at the back.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let previous: ListNode | null = null
let node: ListNode | null = head
while (node !== null) {
  const next: ListNode | null = node.next
  node.next = previous
  previous = node
  node = next
}
console.log(previous)`,
        focus: [12, 15],
        seconds: 11,
      },
      {
        text: "So it's always the same four lines: keep the next one, turn the link, and move both variables. It takes O(n) time, and O(1) memory.",
        code: `type ListNode = { value: number; next: ListNode | null }

const third: ListNode = { value: 3, next: null }
const second: ListNode = { value: 2, next: third }
const head: ListNode = { value: 1, next: second }

let previous: ListNode | null = null
let node: ListNode | null = head
while (node !== null) {
  const next: ListNode | null = node.next
  node.next = previous
  previous = node
  node = next
}
console.log(previous)`,
        focus: [10, 11, 12, 13],
        seconds: 10,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "turn-the-first-few",
    title: "Turn the first few",
    assignment:
      "Write `reverseFirst`. It turns around only the first `count` nodes, and leaves the rest as it was. It returns the new head.\n\nWith a count of 3, `1 → 2 → 3 → 4 → 5` becomes `3 → 2 → 1 → 4 → 5`.\n\n- If `count` is larger than the list, turn the whole list around.\n- With a count of 0 or 1, nothing changes.\n- The list can be empty.\n- Change the links, and make no new nodes for the result.\n\nThink about which node has to be connected to the rest, once you've turned the first part around.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function reverseFirst(head: ListNode | null, count: number): ListNode | null {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(reverseFirst(fromArray([1, 2, 3, 4, 5]), 3)))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function reverseFirst(head: ListNode | null, count: number): ListNode | null {
  if (head === null || count < 1) return head

  let previous: ListNode | null = null
  let node: ListNode | null = head
  for (let i = 0; i < count && node !== null; i++) {
    const next: ListNode | null = node.next
    node.next = previous
    previous = node
    node = next
  }
  // The old head is now the last one of the turned part.
  head.next = node
  return previous
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(reverseFirst(fromArray([1, 2, 3, 4, 5]), 3)))
`,
    checks: {
      tests: [
        {
          label: "Turns the first part, and keeps the rest",
          code: `assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3, 4, 5]), 3)), [3, 2, 1, 4, 5])
assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3]), 2)), [2, 1, 3])`,
        },
        {
          label: "Turns everything if count is large",
          code: `assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3]), 3)), [3, 2, 1])
assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3]), 10)), [3, 2, 1])`,
        },
        {
          label: "Changes nothing with a count of 0 or 1",
          code: `assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3]), 0)), [1, 2, 3])
assert.deepEqual(toArray(reverseFirst(fromArray([1, 2, 3]), 1)), [1, 2, 3])`,
        },
        {
          label: "Works with an empty list",
          code: `assert.equal(reverseFirst(null, 3), null)`,
        },
        {
          label: "Uses the same nodes",
          code: `const head = fromArray([1, 2, 3])!
const second = head.next
const result = reverseFirst(head, 2)
assert(result === second, "The second node should be the new head")
assert(result!.next === head, "The old head should come after it")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "slow-and-fast",
    title: "Slow and fast",
    steps: [
      {
        text: "Which node is in the middle? A list doesn't know its own length. So you could walk through it once to count, and then once more to the half.",
        code: `type ListNode = { value: number; next: ListNode | null }

let head: ListNode | null = null
for (const value of [5, 4, 3, 2, 1]) {
  head = { value, next: head }
}

let length = 0
for (let node = head; node; node = node.next) length++
let node = head
for (let i = 0; i < Math.floor(length / 2); i++) {
  node = node!.next
}
console.log(node?.value)`,
        focus: [8, 9, 10, 11, 12],
        seconds: 11,
      },
      {
        text: "It also works in one go, with two pointers. `slow` takes one step at a time, and `fast` takes two.",
        code: `type ListNode = { value: number; next: ListNode | null }

let head: ListNode | null = null
for (const value of [5, 4, 3, 2, 1]) {
  head = { value, next: head }
}

let slow = head
let fast = head
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
  console.log("slow", slow?.value, "fast", fast?.value)
}`,
        focus: [8, 9, 11, 12],
        seconds: 10,
      },
      {
        text: "`fast` has always gone twice as far. So when it's at the end, `slow` is exactly in the middle.",
        code: `type ListNode = { value: number; next: ListNode | null }

let head: ListNode | null = null
for (const value of [5, 4, 3, 2, 1]) {
  head = { value, next: head }
}

let slow = head
let fast = head
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
}
console.log("middle", slow?.value)`,
        focus: [10, 14],
        seconds: 9,
      },
      {
        text: "With 6 nodes, there are two in the middle: 3 and 4. `fast` steps past the end, and `slow` stops at the second of them. Always try both an even and an odd length.",
        code: `type ListNode = { value: number; next: ListNode | null }

let head: ListNode | null = null
for (const value of [6, 5, 4, 3, 2, 1]) {
  head = { value, next: head }
}

let slow = head
let fast = head
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
}
console.log("middle", slow?.value, "fast", fast?.value)`,
        focus: [4, 14],
        seconds: 12,
      },
      {
        text: "It's still O(n), and it saves you only half a walk. But the idea is useful: how two pointers move compared to each other tells you something about a list you can't see the end of.",
        code: `type ListNode = { value: number; next: ListNode | null }

let head: ListNode | null = null
for (const value of [6, 5, 4, 3, 2, 1]) {
  head = { value, next: head }
}

let slow = head
let fast = head
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
}
console.log("middle", slow?.value, "fast", fast?.value)`,
        focus: [8, 9, 11, 12],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "counted-from-the-end",
    title: "Counted from the end",
    assignment:
      "Write `removeFromEnd`. It removes the node at place `n`, **counted from the end**, and returns the head. The last node is number 1.\n\nWith `n` 2, `1 → 2 → 3 → 4 → 5` becomes `1 → 2 → 3 → 5`.\n\n- `n` is always at least 1, and never more than the length of the list.\n- So it can also be the head that has to go. If that was the only node, return `null`.\n- Change the links of the nodes that are there.\n\nCounting the nodes first is allowed. But can you also do it in one walk, with two pointers? This time they're equally fast.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function removeFromEnd(head: ListNode | null, n: number): ListNode | null {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(removeFromEnd(fromArray([1, 2, 3, 4, 5]), 2)))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function removeFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy: ListNode = { value: 0, next: head }
  let first = head
  for (let i = 0; i < n; i++) first = first!.next

  // They stay n nodes apart, so this ends just before the one to remove.
  let before = dummy
  while (first !== null) {
    first = first.next
    before = before.next!
  }
  before.next = before.next!.next
  return dummy.next
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

console.log(toArray(removeFromEnd(fromArray([1, 2, 3, 4, 5]), 2)))
`,
    checks: {
      tests: [
        {
          label: "Removes a node in the middle",
          code: `assert.deepEqual(toArray(removeFromEnd(fromArray([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5])
assert.deepEqual(toArray(removeFromEnd(fromArray([1, 2, 3, 4]), 3)), [1, 3, 4])`,
        },
        {
          label: "Removes the last node",
          code: `assert.deepEqual(toArray(removeFromEnd(fromArray([1, 2, 3]), 1)), [1, 2])`,
        },
        {
          label: "Removes the head",
          code: `assert.deepEqual(toArray(removeFromEnd(fromArray([1, 2, 3]), 3)), [2, 3])
assert.equal(removeFromEnd(fromArray([1]), 1), null)`,
        },
        {
          label: "Keeps the other nodes",
          code: `const head = fromArray([1, 2, 3])!
const last = head.next!.next
const result = removeFromEnd(head, 2)
assert(result === head, "The first node should still be the same one")
assert(result.next === last, "The last node should still be the same one")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "going-round-in-circles",
    title: "Going round in circles",
    steps: [
      {
        text: "The last node of this list doesn't point to `null`, but back to node 2. That's a cycle. If you walk through it, you never get to the end. We stop after 8 steps here.",
        code: `type ListNode = { value: number; next: ListNode | null }

const d: ListNode = { value: 4, next: null }
const c: ListNode = { value: 3, next: d }
const b: ListNode = { value: 2, next: c }
const a: ListNode = { value: 1, next: b }
d.next = b

let node: ListNode | null = a
for (let i = 0; i < 8 && node; i++) {
  console.log(node.value)
  node = node.next
}`,
        focus: [7, 10],
        seconds: 13,
      },
      {
        text: "How do you notice a cycle? You could remember every node in a `Set`, and see if you get to one again. We store the nodes themselves, because two nodes can have the same value.",
        code: `type ListNode = { value: number; next: ListNode | null }

const d: ListNode = { value: 4, next: null }
const c: ListNode = { value: 3, next: d }
const b: ListNode = { value: 2, next: c }
const a: ListNode = { value: 1, next: b }
d.next = b

const seen = new Set<ListNode>()
let node: ListNode | null = a
while (node && !seen.has(node)) {
  seen.add(node)
  node = node.next
}
console.log(node ? "cycle" : "no cycle")`,
        focus: [9, 11, 12],
        seconds: 12,
      },
      {
        text: "That's O(n) time, but also O(n) memory. With a slow and a fast pointer, you need no `Set`. Think of two runners. On a straight road, the fast one just gets to the end first.",
        code: `type ListNode = { value: number; next: ListNode | null }

const d: ListNode = { value: 4, next: null }
const c: ListNode = { value: 3, next: d }
const b: ListNode = { value: 2, next: c }
const a: ListNode = { value: 1, next: b }

let slow: ListNode | null = a
let fast: ListNode | null = a
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
  console.log(slow?.value, fast?.value)
}
console.log("no cycle")`,
        focus: [8, 9, 10, 11, 12],
        seconds: 13,
      },
      {
        text: "On a round track, the fast one comes up behind the slow one. Every step it gets one node closer, so it can't jump over. At some moment they're at the same node.",
        code: `type ListNode = { value: number; next: ListNode | null }

const d: ListNode = { value: 4, next: null }
const c: ListNode = { value: 3, next: d }
const b: ListNode = { value: 2, next: c }
const a: ListNode = { value: 1, next: b }
d.next = b

let slow: ListNode | null = a
let fast: ListNode | null = a
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
  console.log(slow?.value, fast?.value)
  if (slow === fast) break
}
console.log(fast?.next ? "cycle" : "no cycle")`,
        focus: [7, 12, 13, 15],
        seconds: 13,
      },
      {
        text: "This is Floyd's algorithm. Once both are in the cycle, the slow one can't even finish a round before it's caught. So it's O(n) time, with O(1) memory.",
        code: `type ListNode = { value: number; next: ListNode | null }

const d: ListNode = { value: 4, next: null }
const c: ListNode = { value: 3, next: d }
const b: ListNode = { value: 2, next: c }
const a: ListNode = { value: 1, next: b }
d.next = b

let slow: ListNode | null = a
let fast: ListNode | null = a
while (fast?.next) {
  slow = slow!.next
  fast = fast.next.next
  console.log(slow?.value, fast?.value)
  if (slow === fast) break
}
console.log(fast?.next ? "cycle" : "no cycle")`,
        focus: [11, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "how-long-is-the-loop",
    title: "How long is the loop",
    assignment:
      "Write `cycleLength`. It returns how many nodes there are in the cycle of a list, or 0 if there's no cycle.\n\nIf `1 → 2 → 3 → 4` goes from 4 back to 2, the answer is 3. Node 1 isn't in the cycle, so it doesn't count.\n\n- A node can point to itself. That's a cycle of 1.\n- The list can be empty.\n- Several nodes can have the same value, so compare the nodes, and not their values.\n- Leave the list as it is.\n\n`withCycle(values, place)` makes a list whose last node points back to the node at that place, counting from 0. Try to do it without a `Set` or `Map`.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function cycleLength(head: ListNode | null): number {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function withCycle(values: number[], place: number): ListNode {
  const nodes = values.map((value): ListNode => ({ value, next: null }))
  nodes.forEach((node, i) => (node.next = nodes[i + 1] ?? nodes[place]))
  return nodes[0]
}

console.log(cycleLength(withCycle([1, 2, 3, 4], 1)))
console.log(cycleLength(fromArray([1, 2, 3, 4])))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function cycleLength(head: ListNode | null): number {
  let slow = head
  let fast = head
  while (fast?.next) {
    slow = slow!.next
    fast = fast.next.next
    if (slow === fast) return countRound(slow!)
  }
  return 0
}

/** Walks from a node in a cycle until it's back there. */
function countRound(start: ListNode): number {
  let count = 1
  for (let node = start.next; node !== start; node = node!.next) count++
  return count
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function withCycle(values: number[], place: number): ListNode {
  const nodes = values.map((value): ListNode => ({ value, next: null }))
  nodes.forEach((node, i) => (node.next = nodes[i + 1] ?? nodes[place]))
  return nodes[0]
}

console.log(cycleLength(withCycle([1, 2, 3, 4], 1)))
console.log(cycleLength(fromArray([1, 2, 3, 4])))
`,
    checks: {
      tests: [
        {
          label: "Counts only the nodes in the cycle",
          code: `assert.equal(cycleLength(withCycle([1, 2, 3, 4], 1)), 3)
assert.equal(cycleLength(withCycle([1, 2, 3, 4, 5, 6, 7], 5)), 2)`,
        },
        {
          label: "Works if the whole list is a cycle",
          code: `assert.equal(cycleLength(withCycle([1, 2, 3, 4, 5], 0)), 5)`,
        },
        {
          label: "Works if a node points to itself",
          code: `assert.equal(cycleLength(withCycle([1], 0)), 1)
assert.equal(cycleLength(withCycle([1, 2, 3], 2)), 1)`,
        },
        {
          label: "Returns 0 without a cycle",
          code: `assert.equal(cycleLength(fromArray([1, 2, 3, 4])), 0)
assert.equal(cycleLength(fromArray([1])), 0)
assert.equal(cycleLength(null), 0)`,
        },
        {
          label: "Isn't confused by equal values",
          code: `assert.equal(cycleLength(fromArray([5, 5, 5, 5])), 0)
assert.equal(cycleLength(withCycle([5, 5, 5, 5], 0)), 4)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "fold-the-list",
    title: "Fold the list",
    assignment:
      "Imagine the list is a strip of paper, and you fold it in half. Then the last node ends up next to the first, the second to last next to the second, and so on.\n\nWrite `fold`, which puts the nodes in that order: first, last, second, second to last. So `1 → 2 → 3 → 4 → 5` becomes `1 → 5 → 2 → 4 → 3`.\n\n- The head stays the same, so the function returns nothing.\n- It has to work for an even and an odd number of nodes, for 1 node, and for an empty list.\n- Change the links, and leave the values where they are.\n- It has to be O(n). Walking to the end again for every node is too slow.\n\nTry to do it without an array, so with O(1) memory. You already know all the parts you need for that.",
    starter: `type ListNode = { value: number; next: ListNode | null }

function fold(head: ListNode | null): void {
  throw new Error("todo")
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

const strip = fromArray([1, 2, 3, 4, 5])
fold(strip)
console.log(toArray(strip))
`,
    solution: `type ListNode = { value: number; next: ListNode | null }

function fold(head: ListNode | null): void {
  if (head === null) return

  // Find the middle, and cut the list there.
  let slow = head
  let fast: ListNode | null = head
  while (fast?.next) {
    slow = slow.next!
    fast = fast.next.next
  }
  let back = reverse(slow.next)
  slow.next = null

  // Put one from the back after each one from the front.
  let front: ListNode | null = head
  while (front !== null && back !== null) {
    const nextFront: ListNode | null = front.next
    const nextBack: ListNode | null = back.next
    front.next = back
    back.next = nextFront
    front = nextFront
    back = nextBack
  }
}

function reverse(head: ListNode | null): ListNode | null {
  let previous: ListNode | null = null
  let node = head
  while (node !== null) {
    const next: ListNode | null = node.next
    node.next = previous
    previous = node
    node = next
  }
  return previous
}

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null
  for (const value of values.toReversed()) head = { value, next: head }
  return head
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = []
  for (let node = head; node !== null; node = node.next) {
    values.push(node.value)
    if (values.length > 1_000_000) throw new Error("The list never ends")
  }
  return values
}

const strip = fromArray([1, 2, 3, 4, 5])
fold(strip)
console.log(toArray(strip))
`,
    checks: {
      tests: [
        {
          label: "Folds an odd number of nodes",
          code: `const list = fromArray([1, 2, 3, 4, 5])
fold(list)
assert.deepEqual(toArray(list), [1, 5, 2, 4, 3])`,
        },
        {
          label: "Folds an even number of nodes",
          code: `const list = fromArray([1, 2, 3, 4, 5, 6])
fold(list)
assert.deepEqual(toArray(list), [1, 6, 2, 5, 3, 4])`,
        },
        {
          label: "Works with 0, 1 and 2 nodes",
          code: `fold(null)
const one = fromArray([1])
fold(one)
assert.deepEqual(toArray(one), [1])
const two = fromArray([1, 2])
fold(two)
assert.deepEqual(toArray(two), [1, 2])`,
        },
        {
          label: "Moves the nodes, and not the values",
          code: `const list = fromArray([1, 2, 3])!
const second = list.next!
const third = second.next
fold(list)
assert(list.next === third, "The last node should come after the first")
assert(third!.next === second, "The second node should come after that")
assert.deepEqual([list.value, second.value, third!.value], [1, 2, 3])`,
        },
        {
          label: "Is fast with 400,000 nodes",
          code: `const list = fromArray(Array.from({ length: 400_000 }, (_, i) => i))
fold(list)
const values = toArray(list)
assert.equal(values.length, 400_000)
assert.deepEqual(values.slice(0, 4), [0, 399_999, 1, 399_998])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "links-both-ways",
    title: "Links both ways",
    steps: [
      {
        text: "Until now, a node only knew the next one. To remove it, you first had to walk to the one before it. In a doubly linked list, every node also has a link back: `prev`.",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [a, b, c] = ["A", "B", "C"].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(a, b)
link(b, c)
console.log(b.prev?.value, b.next?.value)`,
        focus: [1, 6, 7, 8, 9, 12],
        seconds: 13,
      },
      {
        text: "So B knows its neighbours. To remove it, you link those two to each other. You don't need the head, and you don't have to walk. If you have the node, it's O(1).",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [a, b, c] = ["A", "B", "C"].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(a, b)
link(b, c)
link(b.prev!, b.next!)
console.log(a.next?.value, c.prev?.value)`,
        focus: [12, 13],
        seconds: 12,
      },
      {
        text: "But A has no neighbour on the left, and C has none on the right. So we use the trick of the dummy head again, this time at both ends. These two are always there, and hold no value of the list.",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [start, a, b, c, end] = ["", "A", "B", "C", ""].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(start, a)
link(a, b)
link(b, c)
link(c, end)
console.log(start.next?.value, end.prev?.value)`,
        focus: [4, 10, 13, 14],
        seconds: 13,
      },
      {
        text: "Now every real node has a neighbour on both sides, so removing is the same two links for all of them. Here we remove C, and B becomes the last.",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [start, a, b, c, end] = ["", "A", "B", "C", ""].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(start, a)
link(a, b)
link(b, c)
link(c, end)
link(c.prev!, c.next!)
console.log(start.next?.value, end.prev?.value)`,
        focus: [14, 15],
        seconds: 11,
      },
      {
        text: "And with two more links, you put it back at the front. First C to the old first node, then the start to C. Moving a node is O(1) too, wherever it was.",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [start, a, b, c, end] = ["", "A", "B", "C", ""].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(start, a)
link(a, b)
link(b, c)
link(c, end)
link(c.prev!, c.next!)
link(c, start.next!)
link(start, c)
console.log(start.next?.value, end.prev?.value)`,
        focus: [15, 16, 17],
        seconds: 12,
      },
      {
        text: "The price is one more link per node, and you have to keep both right. If you forget one, the list is different from front to back than from back to front. A function like `link` helps with that.",
        code: `type Item = { value: string; prev?: Item; next?: Item }

const make = (value: string): Item => ({ value })
const [start, a, b, c, end] = ["", "A", "B", "C", ""].map(make)

function link(left: Item, right: Item) {
  left.next = right
  right.prev = left
}
link(start, a)
link(a, b)
link(b, c)
link(c, end)
link(c.prev!, c.next!)
link(c, start.next!)
link(start, c)
console.log(start.next?.value, end.prev?.value)`,
        focus: [6, 7, 8, 9],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-waiting-line",
    title: "The waiting line",
    assignment:
      "People wait on the phone for the helpdesk. The first in line is helped first, but anyone can hang up at any moment, also in the middle. Finish the class `WaitingLine`:\n\n- `join(name)` adds someone at the end, and returns their node.\n- `leave(node)` removes the person with that node. You always get a node that's still in the line.\n- `next()` removes the first person, and returns their name. If nobody is waiting, it returns `undefined`.\n\nAll three have to be O(1). `start` and `end` are dummies: they're always there, and they aren't people. `names` and `namesBackwards` are ready. The checks use both, so all links have to be right in both directions.",
    starter: `type Caller = { name: string; prev: Caller | null; next: Caller | null }

class WaitingLine {
  start: Caller = { name: "", prev: null, next: null }
  end: Caller = { name: "", prev: this.start, next: null }

  constructor() {
    this.start.next = this.end
  }

  join(name: string): Caller {
    throw new Error("todo")
  }

  leave(caller: Caller): void {
    throw new Error("todo")
  }

  next(): string | undefined {
    throw new Error("todo")
  }

  names(): string[] {
    const names: string[] = []
    let caller = this.start.next!
    while (caller !== this.end) {
      names.push(caller.name)
      caller = caller.next!
    }
    return names
  }

  namesBackwards(): string[] {
    const names: string[] = []
    let caller = this.end.prev!
    while (caller !== this.start) {
      names.push(caller.name)
      caller = caller.prev!
    }
    return names
  }
}

const line = new WaitingLine()
line.join("Ada")
const linus = line.join("Linus")
line.join("Grace")
line.leave(linus)
console.log(line.names(), line.namesBackwards())
console.log(line.next(), line.next(), line.next())
`,
    solution: `type Caller = { name: string; prev: Caller | null; next: Caller | null }

class WaitingLine {
  start: Caller = { name: "", prev: null, next: null }
  end: Caller = { name: "", prev: this.start, next: null }

  constructor() {
    this.start.next = this.end
  }

  join(name: string): Caller {
    const last = this.end.prev!
    const caller: Caller = { name, prev: last, next: this.end }
    last.next = caller
    this.end.prev = caller
    return caller
  }

  leave(caller: Caller): void {
    caller.prev!.next = caller.next
    caller.next!.prev = caller.prev
  }

  next(): string | undefined {
    const first = this.start.next!
    if (first === this.end) return undefined
    this.leave(first)
    return first.name
  }

  names(): string[] {
    const names: string[] = []
    let caller = this.start.next!
    while (caller !== this.end) {
      names.push(caller.name)
      caller = caller.next!
    }
    return names
  }

  namesBackwards(): string[] {
    const names: string[] = []
    let caller = this.end.prev!
    while (caller !== this.start) {
      names.push(caller.name)
      caller = caller.prev!
    }
    return names
  }
}

const line = new WaitingLine()
line.join("Ada")
const linus = line.join("Linus")
line.join("Grace")
line.leave(linus)
console.log(line.names(), line.namesBackwards())
console.log(line.next(), line.next(), line.next())
`,
    checks: {
      tests: [
        {
          label: "Adds people at the end",
          code: `const line = new WaitingLine()
const ada = line.join("Ada")
line.join("Linus")
line.join("Grace")
assert.equal(ada.name, "Ada")
assert.deepEqual(line.names(), ["Ada", "Linus", "Grace"])
assert.deepEqual(line.namesBackwards(), ["Grace", "Linus", "Ada"])`,
        },
        {
          label: "Lets anyone leave, also with the same name",
          code: `const line = new WaitingLine()
const [first, , third, last] = ["Ada", "Bob", "Bob", "Eve"].map((name) => line.join(name))
line.leave(third)
line.join("Zoe")
line.leave(last)
assert.deepEqual(line.names(), ["Ada", "Bob", "Zoe"])
assert.deepEqual(line.namesBackwards(), ["Zoe", "Bob", "Ada"])
line.leave(first)
assert.deepEqual(line.names(), ["Bob", "Zoe"])
assert.deepEqual(line.namesBackwards(), ["Zoe", "Bob"])`,
        },
        {
          label: "Helps the first person first",
          code: `const line = new WaitingLine()
line.join("Ada")
line.join("Linus")
assert.equal(line.next(), "Ada")
assert.deepEqual(line.names(), ["Linus"])
assert.deepEqual(line.namesBackwards(), ["Linus"])`,
        },
        {
          label: "Can become empty, and fill up again",
          code: `const line = new WaitingLine()
assert.equal(line.next(), undefined)
line.leave(line.join("Ada"))
assert.equal(line.next(), undefined)
assert.deepEqual([line.names(), line.namesBackwards()], [[], []])
line.join("Linus")
assert.deepEqual([line.names(), line.namesBackwards()], [["Linus"], ["Linus"]])`,
        },
        {
          label: "Is fast with 300,000 people",
          code: `const line = new WaitingLine()
const callers = Array.from({ length: 300_000 }, (_, i) => line.join("Caller " + i))
for (let i = 1; i < 299_999; i += 2) line.leave(callers[i])
for (let i = 2; i < 299_999; i += 2) line.leave(callers[i])
assert.deepEqual(line.names(), ["Caller 0", "Caller 299999"])
for (let i = 0; i < 300_000; i++) line.join("Caller")
for (let i = 0; i < 300_000; i++) line.next()
assert.deepEqual(line.namesBackwards(), ["Caller", "Caller"])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-cache-that-forgets",
    title: "A cache that forgets",
    steps: [
      {
        text: "A cache keeps answers that took a long time to get, so you don't have to get them again. A `Map` is perfect for that. The second time, `load` finds the page right away.",
        code: `const cache = new Map<string, string>()

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  return cache.get(page)
}

load("home")
load("news")
load("home")`,
        focus: [1, 4, 6, 8],
        seconds: 12,
      },
      {
        text: "But it only gets bigger, until the memory is full. So we want a limit. When it's full, something has to go. The best choice is often what hasn't been used for the longest time.",
        code: `const cache = new Map<string, string>()

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  return cache.get(page)
}

for (const page of ["home", "news", "home", "sport"]) load(page)
console.log(cache.size)`,
        focus: [6, 11, 12],
        seconds: 12,
      },
      {
        text: "That's an LRU cache, for least recently used. We need to know the order in which things were used. In this list, the page you used last is always at the front.",
        code: `const cache = new Map<string, string>()
let order: string[] = []

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  order = [page, ...order.filter((other) => other !== page)]
  return cache.get(page)
}

for (const page of ["home", "news", "home", "sport"]) load(page)
console.log(order)`,
        focus: [2, 9],
        seconds: 13,
      },
      {
        text: "Say there's room for 2. When a third comes in, the last one in the list goes. That's news and not home, because home was used again after it.",
        code: `const cache = new Map<string, string>()
let order: string[] = []

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  order = [page, ...order.filter((other) => other !== page)]
  if (order.length > 2) cache.delete(order.pop()!)
  return cache.get(page)
}

for (const page of ["home", "news", "home", "sport"]) load(page)
console.log(order, [...cache.keys()])`,
        focus: [10, 15],
        seconds: 12,
      },
      {
        text: "This works, but `filter` and the three dots go through the whole list each time you use something. A cache of 100,000 pages would become slow itself. It should be O(1).",
        code: `const cache = new Map<string, string>()
let order: string[] = []

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  order = [page, ...order.filter((other) => other !== page)]
  if (order.length > 2) cache.delete(order.pop()!)
  return cache.get(page)
}

for (const page of ["home", "news", "home", "sport"]) load(page)
console.log(order, [...cache.keys()])`,
        focus: [9],
        seconds: 12,
      },
      {
        text: "So what do we need? Finding something by its key, moving it to the front from anywhere, and taking off the last. You know a structure for the first, and one for the other two.",
        code: `const cache = new Map<string, string>()
let order: string[] = []

function load(page: string) {
  if (!cache.has(page)) {
    console.log("slow:", page)
    cache.set(page, "text of " + page)
  }
  order = [page, ...order.filter((other) => other !== page)]
  if (order.length > 2) cache.delete(order.pop()!)
  return cache.get(page)
}

for (const page of ["home", "news", "home", "sport"]) load(page)
console.log(order, [...cache.keys()])`,
        focus: [1, 9, 10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "least-recently-used",
    title: "Least recently used",
    assignment:
      "The last one, and the hardest. Build the class `Cache`, which holds at most `limit` values. `limit` is at least 1.\n\n- `get(key)` returns the value, or `undefined` if it isn't there.\n- `set(key, value)` stores a value, or replaces it if the key is already there.\n- If a new key makes it more than `limit`, the key that hasn't been used for the longest time is removed.\n- Both `get` and `set` count as using a key. A `get` for a key that isn't there changes nothing.\n- A value can also be `0`.\n\nWith a limit of 2: after `set(\"a\", 1)`, `set(\"b\", 2)`, `get(\"a\")` and `set(\"c\", 3)`, it's `b` that's gone.\n\nEverything has to be O(1). Combine a `Map` with a doubly linked list that you make yourself. JavaScript's `Map` remembers the order of its keys, so there's a shortcut with only a `Map`. But then you miss the best part, and in most languages it doesn't work.\n\nStart with a drawing of the nodes. Ask yourself what the `Map` should give you, and what a node has to know when it's removed.",
    starter: `class Cache {
  limit: number

  constructor(limit: number) {
    this.limit = limit
  }

  get(key: string): number | undefined {
    throw new Error("todo")
  }

  set(key: string, value: number): void {
    throw new Error("todo")
  }
}

const cache = new Cache(2)
cache.set("a", 1)
cache.set("b", 2)
cache.get("a")
cache.set("c", 3)
console.log(cache.get("a"), cache.get("b"), cache.get("c"))
`,
    solution: `type Entry = {
  key: string
  value: number
  prev: Entry | null
  next: Entry | null
}

class Cache {
  limit: number
  entries = new Map<string, Entry>()
  // Dummies. The entry after start was used last, the one before end goes first.
  start: Entry = { key: "", value: 0, prev: null, next: null }
  end: Entry = { key: "", value: 0, prev: this.start, next: null }

  constructor(limit: number) {
    this.limit = limit
    this.start.next = this.end
  }

  get(key: string): number | undefined {
    const entry = this.entries.get(key)
    if (!entry) return undefined
    this.remove(entry)
    this.addToFront(entry)
    return entry.value
  }

  set(key: string, value: number): void {
    const old = this.entries.get(key)
    if (old) this.remove(old)

    const entry: Entry = { key, value, prev: null, next: null }
    this.entries.set(key, entry)
    this.addToFront(entry)

    if (this.entries.size > this.limit) {
      const oldest = this.end.prev!
      this.remove(oldest)
      this.entries.delete(oldest.key)
    }
  }

  remove(entry: Entry): void {
    entry.prev!.next = entry.next
    entry.next!.prev = entry.prev
  }

  addToFront(entry: Entry): void {
    const first = this.start.next!
    entry.prev = this.start
    entry.next = first
    this.start.next = entry
    first.prev = entry
  }
}

const cache = new Cache(2)
cache.set("a", 1)
cache.set("b", 2)
cache.get("a")
cache.set("c", 3)
console.log(cache.get("a"), cache.get("b"), cache.get("c"))
`,
    checks: {
      tests: [
        {
          label: "Stores and replaces values",
          code: `const cache = new Cache(3)
cache.set("a", 0)
cache.set("b", 2)
cache.set("b", 5)
assert.deepEqual([cache.get("a"), cache.get("b"), cache.get("c")], [0, 5, undefined])`,
        },
        {
          label: "Removes what was used the longest ago",
          code: `const cache = new Cache(2)
cache.set("a", 1)
cache.set("b", 2)
cache.set("c", 3)
cache.set("d", 4)
assert.deepEqual(["a", "b", "c", "d"].map((key) => cache.get(key)), [undefined, undefined, 3, 4])`,
        },
        {
          label: "Counts get as using it, also for 0",
          code: `const cache = new Cache(2)
cache.set("a", 0)
cache.set("b", 2)
cache.get("a")
cache.get("nothing")
cache.set("c", 3)
assert.deepEqual(["a", "b", "c"].map((key) => cache.get(key)), [0, undefined, 3])`,
        },
        {
          label: "Counts replacing as using it, and removes nothing",
          code: `const cache = new Cache(2)
cache.set("a", 1)
cache.set("b", 2)
cache.set("a", 9)
assert.equal(cache.get("b"), 2)
cache.set("b", 3)
cache.set("a", 10)
cache.set("c", 4)
assert.deepEqual(["a", "b", "c"].map((key) => cache.get(key)), [10, undefined, 4])`,
        },
        {
          label: "Works with a limit of 1",
          code: `const cache = new Cache(1)
cache.set("a", 1)
cache.set("a", 2)
assert.equal(cache.get("a"), 2)
cache.set("b", 3)
assert.deepEqual([cache.get("a"), cache.get("b")], [undefined, 3])`,
        },
        {
          label: "Is fast with a limit of 200,000",
          code: `const cache = new Cache(200_000)
const keyAt = (i: number) => "key " + ((i * 7919) % 200_000)
for (let i = 0; i < 200_000; i++) cache.set("key " + i, i)
for (let i = 0; i < 200_000; i++) cache.get(keyAt(i))
for (let i = 0; i < 10_000; i++) cache.set("new " + i, i)
assert.equal(cache.get(keyAt(9_999)), undefined)
assert.equal(cache.get(keyAt(10_000)), 190_000)
assert.equal(cache.get("new 0"), 0)`,
        },
      ],
    },
  },
]
