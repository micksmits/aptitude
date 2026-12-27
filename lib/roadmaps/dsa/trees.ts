import type { Item } from "@/lib/roadmaps/types"

export const trees: Item[] = [
  {
    kind: "lesson",
    slug: "two-ways-down",
    title: "Two ways down",
    steps: [
      {
        text: "A node in a linked list points to one next node. A node in a tree points to at most two: `left` and `right`. This one has nothing on either side yet, and that's a tree too.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

const root: Tree = { value: 8, left: null, right: null }
console.log(root.value)`,
        focus: [1, 3],
        seconds: 11,
      },
      {
        text: "This helper saves a lot of typing. If you leave a side out, it becomes `null`.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8)
console.log(root.value)`,
        focus: [3, 4, 5, 7],
        seconds: 8,
      },
      {
        text: "Now the node gets two children, 3 and 10. It's their parent. The node at the top is called the root, because trees in programming grow downwards.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3), node(10))
console.log(root.value)`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "Children can have children too. A node without any is called a leaf. Here, those are 1, 6 and 10.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(root.value)`,
        focus: [7],
        seconds: 9,
      },
      {
        text: "From the root, there's exactly one way to every node. You get to 6 by going left, and then right. That's two steps down, so its depth is 2. The root has depth 0.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(root.left?.right?.value)`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "Take any node, and forget everything above it. What you have left is a smaller tree, called a subtree. That's why trees and recursion go so well together.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(root.left)`,
        focus: [8],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "follow-the-directions",
    title: "Follow the directions",
    assignment:
      "Write `follow`. It gets a tree and a text with directions, such as `LR`: first left, then right. It returns the value you end up at.\n\nIn the tree below, `LR` brings you to 6.\n\n```\n    8\n   / \\\n  3   10\n / \\\n1   6\n```\n\n- If there's no node in that place, return `null`.\n- An empty text means that you stay at the root.\n- The tree itself can also be empty, so `null`.\n- A value can be any number, also 0.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function follow(root: Tree, directions: string): number | null {
  throw new Error("todo")
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(follow(root, "LR"))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function follow(root: Tree, directions: string): number | null {
  let tree = root
  for (const direction of directions) {
    if (!tree) return null
    tree = direction === "L" ? tree.left : tree.right
  }
  return tree ? tree.value : null
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(follow(root, "LR"))
`,
    checks: {
      tests: [
        {
          label: "Follows the directions",
          code: `const root = node(8, node(3, node(1), node(6)), node(10))
assert.equal(follow(root, "LR"), 6)
assert.equal(follow(root, "R"), 10)`,
        },
        {
          label: "Stays at the root without directions",
          code: `assert.equal(follow(node(5, node(4)), ""), 5)`,
        },
        {
          label: "Returns null if there is no node",
          code: `assert.equal(follow(node(5, node(4)), "R"), null)
assert.equal(follow(node(5, node(4)), "RLLR"), null)
assert.equal(follow(null, ""), null)`,
        },
        {
          label: "Finds a 0 too",
          code: `assert.equal(follow(node(5, node(0)), "L"), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "ask-both-sides",
    title: "Ask both sides",
    steps: [
      {
        text: "How many nodes does a tree have? An empty tree has 0. That's the base case, where the recursion will stop. For now, we count any other tree as 1.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function count(tree: Tree): number {
  if (!tree) return 0
  return 1
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(count(root))`,
        focus: [7, 8, 9],
        seconds: 10,
      },
      {
        text: "Now we ask both sides for their count, and add 1 for the node itself. You don't have to follow every call in your head. Trust that each side gives the right answer for its own, smaller tree.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function count(tree: Tree): number {
  if (!tree) return 0
  return count(tree.left) + 1 + count(tree.right)
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(count(root))`,
        focus: [9],
        seconds: 12,
      },
      {
        text: "Many questions about trees have this shape. For the sum of all values, only the 1 changes.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function sum(tree: Tree): number {
  if (!tree) return 0
  return sum(tree.left) + tree.value + sum(tree.right)
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(sum(root))`,
        focus: [7, 9, 13],
        seconds: 8,
      },
      {
        text: "The height is how many levels there are. That's the tallest of the two sides, plus 1 for the node itself. Here it's 3.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(height(root))`,
        focus: [7, 9, 13],
        seconds: 12,
      },
      {
        text: "Every node gets exactly one call, so this is O(n). At any moment, the call stack only holds the way from the root to where you are. So it gets as deep as the tree is high.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function height(tree: Tree): number {
  if (!tree) return 0
  console.log("at", tree.value)
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(height(root))`,
        focus: [9],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-shortest-branch",
    title: "The shortest branch",
    assignment:
      "`shortest` should say how many nodes there are on the shortest way from the root down to a leaf. An empty tree gives 0.\n\n```\n  8\n / \\\n3   10\n|\n1\n```\n\nHere that's 2, for 8 and 10.\n\nIt works for this tree, but not for every tree. Find a small one that it gets wrong, and fix it. Remember what a leaf is: a node without any children.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function shortest(tree: Tree): number {
  if (!tree) return 0
  return Math.min(shortest(tree.left), shortest(tree.right)) + 1
}

console.log(shortest(node(8, node(3, node(1)), node(10))))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function shortest(tree: Tree): number {
  if (!tree) return 0
  // An empty side isn't a leaf, so the way down is on the other side.
  if (!tree.left) return shortest(tree.right) + 1
  if (!tree.right) return shortest(tree.left) + 1
  return Math.min(shortest(tree.left), shortest(tree.right)) + 1
}

console.log(shortest(node(8, node(3, node(1)), node(10))))
`,
    checks: {
      tests: [
        {
          label: "Finds the shortest branch",
          code: `assert.equal(shortest(node(8, node(3, node(1)), node(10))), 2)
assert.equal(shortest(node(8, node(3, node(1)), node(10, null, node(12, node(11))))), 3)`,
        },
        {
          label: "Doesn't stop at a node with one child",
          code: `assert.equal(shortest(node(8, node(3))), 2)
assert.equal(shortest(node(1, null, node(2, null, node(3)))), 3)`,
        },
        {
          label: "Works for one node, and for none",
          code: `assert.equal(shortest(node(8)), 1)
assert.equal(shortest(null), 0)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "before-between-or-after",
    title: "Before, between or after",
    steps: [
      {
        text: "This function visits every node, but it doesn't do anything with them yet. It goes down on the left as far as it can, before it looks at the right. That's called depth-first.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const seen: number[] = []

function walk(tree: Tree) {
  if (!tree) return
  walk(tree.left)
  walk(tree.right)
}

walk(node(8, node(3, node(1), node(6)), node(10)))
console.log(seen.join(" "))`,
        focus: [9, 10, 11, 12],
        seconds: 12,
      },
      {
        text: "Now we note each value before we go to its children. This is called pre-order. A parent always comes before everything below it.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const seen: number[] = []

function walk(tree: Tree) {
  if (!tree) return
  seen.push(tree.value)
  walk(tree.left)
  walk(tree.right)
}

walk(node(8, node(3, node(1), node(6)), node(10)))
console.log(seen.join(" "))`,
        focus: [11],
        seconds: 10,
      },
      {
        text: "Put that same line in between, and you get in-order: everything on the left, then the node itself, then everything on the right. For this tree, that's 1 3 6 8 10.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const seen: number[] = []

function walk(tree: Tree) {
  if (!tree) return
  walk(tree.left)
  seen.push(tree.value)
  walk(tree.right)
}

walk(node(8, node(3, node(1), node(6)), node(10)))
console.log(seen.join(" "))`,
        focus: [12],
        seconds: 11,
      },
      {
        text: "Put it last, and it's post-order. Now a parent comes after everything below it, so the root is at the end.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const seen: number[] = []

function walk(tree: Tree) {
  if (!tree) return
  walk(tree.left)
  walk(tree.right)
  seen.push(tree.value)
}

walk(node(8, node(3, node(1), node(6)), node(10)))
console.log(seen.join(" "))`,
        focus: [13],
        seconds: 10,
      },
      {
        text: "You need post-order if a node depends on its children. Here every node notes the total of its own subtree. It can only do that once both sides have given theirs.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const seen: number[] = []

function walk(tree: Tree): number {
  if (!tree) return 0
  const left = walk(tree.left)
  const right = walk(tree.right)
  const total = left + tree.value + right
  seen.push(total)
  return total
}

walk(node(8, node(3, node(1), node(6)), node(10)))
console.log(seen.join(" "))`,
        focus: [9, 10, 11, 12, 13, 14, 15],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "folder-sizes",
    title: "Folder sizes",
    assignment:
      'Not every tree has a left and a right. A folder can have any number of folders in it, so here every node has a list of children.\n\nWrite `sizes`. It returns a list with the name and the total size of every folder. The total is `files`, the size of the files directly in it, plus the totals of all the folders in it.\n\nA folder comes **after** all the folders in it. Folders next to each other stay in the order they\'re in. So the example gives:\n\n```\n[["cats", 40], ["photos", 50], ["music", 30], ["home", 85]]\n```\n\nA folder without other folders has an empty list.',
    starter: `type Folder = { name: string; files: number; folders: Folder[] }

function sizes(folder: Folder): [string, number][] {
  throw new Error("todo")
}

const cats: Folder = { name: "cats", files: 40, folders: [] }
const photos: Folder = { name: "photos", files: 10, folders: [cats] }
const music: Folder = { name: "music", files: 30, folders: [] }
const home: Folder = { name: "home", files: 5, folders: [photos, music] }
console.log(sizes(home))
`,
    solution: `type Folder = { name: string; files: number; folders: Folder[] }

function sizes(folder: Folder): [string, number][] {
  const lines: [string, number][] = []

  function total(folder: Folder): number {
    let size = folder.files
    for (const inside of folder.folders) size += total(inside)
    lines.push([folder.name, size])
    return size
  }

  total(folder)
  return lines
}

const cats: Folder = { name: "cats", files: 40, folders: [] }
const photos: Folder = { name: "photos", files: 10, folders: [cats] }
const music: Folder = { name: "music", files: 30, folders: [] }
const home: Folder = { name: "home", files: 5, folders: [photos, music] }
console.log(sizes(home))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.deepEqual(sizes(home), [
  ["cats", 40],
  ["photos", 50],
  ["music", 30],
  ["home", 85],
])`,
        },
        {
          label: "Works for a folder without folders",
          code: `assert.deepEqual(sizes({ name: "empty", files: 0, folders: [] }), [["empty", 0]])`,
        },
        {
          label: "Adds up folders that are deeper inside",
          code: `const c = { name: "c", files: 3, folders: [] }
const b = { name: "b", files: 2, folders: [c] }
const a = { name: "a", files: 1, folders: [b] }
assert.deepEqual(sizes(a), [
  ["c", 3],
  ["b", 5],
  ["a", 6],
])`,
        },
        {
          label: "Works with more than two folders",
          code: `const letters = ["x", "y", "z"]
const folders = letters.map((name) => ({ name, files: 7, folders: [] }))
assert.deepEqual(sizes({ name: "all", files: 0, folders }), [
  ["x", 7],
  ["y", 7],
  ["z", 7],
  ["all", 21],
])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "level-by-level",
    title: "Level by level",
    steps: [
      {
        text: "You can also go through a tree level by level, which is called breadth-first. For that you need a queue: a line of nodes that still have to be visited. It starts with just the root.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
const queue = [root]
for (const { value } of queue) {
  console.log(value)
}`,
        focus: [8],
        seconds: 11,
      },
      {
        text: "Every node puts its children at the back of the line. A `for...of` loop also reaches what you add while it's running, so you don't have to take anything off the front with a slow `shift`.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
const queue = [root]
for (const { value, left, right } of queue) {
  console.log(value)
  if (left) queue.push(left)
  if (right) queue.push(right)
}`,
        focus: [9, 11, 12],
        seconds: 12,
      },
      {
        text: "Why does this go level by level? 3 and 10 were in line before 1 and 6. So everything at one depth has its turn before anything deeper does.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
const queue = [root]
for (const { value, left, right } of queue) {
  console.log(value)
  if (left) queue.push(left)
  if (right) queue.push(right)
}`,
        focus: [10, 11, 12],
        seconds: 11,
      },
      {
        text: "Sometimes you have to know where a level ends. Then you make a list for each level. While you walk through one, you collect the next, and you stop when that's empty.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

let level = [node(8, node(3, node(1), node(6)), node(10))]
while (level.length > 0) {
  console.log(level.map(({ value }) => value).join(" "))
  const next = []
  for (const { left, right } of level) {
    if (left) next.push(left)
    if (right) next.push(right)
  }
  level = next
}`,
        focus: [7, 8, 10, 12, 13, 15],
        seconds: 12,
      },
      {
        text: "If you count the rounds, you know how deep you are. This prints `0: 8`, `1: 3 10` and `2: 1 6`.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

let level = [node(8, node(3, node(1), node(6)), node(10))]
let depth = 0
while (level.length > 0) {
  const values = level.map(({ value }) => value)
  console.log(depth + ": " + values.join(" "))
  const next = []
  for (const { left, right } of level) {
    if (left) next.push(left)
    if (right) next.push(right)
  }
  level = next
  depth++
}`,
        focus: [8, 10, 11, 18],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "seen-from-the-right",
    title: "Seen from the right",
    assignment:
      "Imagine that you stand to the right of a tree, and look at it. On every level, you only see the node that's furthest to the right. Write `fromTheRight`, which returns the values you see, from top to bottom.\n\n```\n    8\n   / \\\n  3   10\n / \\\n1   6\n```\n\nHere you see 8, 10 and 6. The 6 isn't on the right side of the tree, but nothing stands in front of it.\n\nAn empty tree gives an empty list.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function fromTheRight(root: Tree): number[] {
  throw new Error("todo")
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(fromTheRight(root))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function fromTheRight(root: Tree): number[] {
  const seen: number[] = []
  let level = root ? [root] : []
  while (level.length > 0) {
    seen.push(level[level.length - 1].value)
    const next = []
    for (const { left, right } of level) {
      if (left) next.push(left)
      if (right) next.push(right)
    }
    level = next
  }
  return seen
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(fromTheRight(root))
`,
    checks: {
      tests: [
        {
          label: "Sees one node on every level",
          code: `const root = node(8, node(3, node(1), node(6)), node(10))
assert.deepEqual(fromTheRight(root), [8, 10, 6])`,
        },
        {
          label: "Sees the left side where nothing is in front",
          code: `const root = node(1, node(2, node(4, node(7)), node(5)), node(3))
assert.deepEqual(fromTheRight(root), [1, 3, 5, 7])
assert.deepEqual(fromTheRight(node(1, node(2))), [1, 2])`,
        },
        {
          label: "Works if the right side is the deepest",
          code: `const root = node(1, node(2), node(3, node(4), node(5, node(6))))
assert.deepEqual(fromTheRight(root), [1, 3, 5, 6])`,
        },
        {
          label: "Works for an empty tree",
          code: `assert.deepEqual(fromTheRight(null), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-tree-you-can-search",
    title: "A tree you can search",
    steps: [
      {
        text: "This is a binary search tree. Everything on the left of a node is smaller, and everything on the right is bigger. Not only the children, but all the nodes on that side.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(root.value)`,
        focus: [7],
        seconds: 11,
      },
      {
        text: "So one comparison tells you which side to go to, and you can forget the other side. It's binary search, but with nodes instead of indexes. We find 6 after looking at 8 and 3.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function has(tree: Tree, value: number) {
  while (tree && tree.value !== value) {
    tree = value < tree.value ? tree.left : tree.right
  }
  return tree !== null
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(has(root, 6))`,
        focus: [7, 8, 9, 10, 11, 12, 15],
        seconds: 12,
      },
      {
        text: "7 is less than 8, more than 3, and more than 6. There's nothing to the right of 6, so 7 isn't in the tree.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function has(tree: Tree, value: number) {
  while (tree && tree.value !== value) {
    tree = value < tree.value ? tree.left : tree.right
  }
  return tree !== null
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(has(root, 7))`,
        focus: [15],
        seconds: 9,
      },
      {
        text: "That empty place is exactly where 7 belongs. So `add` walks down in the same way, and puts a new node where it finds nothing. On the way back, every node keeps its link.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function has(tree: Tree, value: number) {
  while (tree && tree.value !== value) {
    tree = value < tree.value ? tree.left : tree.right
  }
  return tree !== null
}

function add(tree: Tree, value: number): Tree {
  if (!tree) return node(value)
  if (value < tree.value) tree.left = add(tree.left, value)
  if (value > tree.value) tree.right = add(tree.right, value)
  return tree
}

const root = node(8, node(3, node(1), node(6)), node(10))
add(root, 7)
console.log(has(root, 7))`,
        focus: [14, 15, 16, 17, 18, 19, 22, 23],
        seconds: 13,
      },
      {
        text: "Searching and adding go down one level at a time, so they cost as much as the tree is high. If the values are nicely spread, that's about log n. With a sorted array, adding is O(n), because the rest has to move.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function has(tree: Tree, value: number) {
  while (tree && tree.value !== value) {
    tree = value < tree.value ? tree.left : tree.right
  }
  return tree !== null
}

function add(tree: Tree, value: number): Tree {
  if (!tree) return node(value)
  if (value < tree.value) tree.left = add(tree.left, value)
  if (value > tree.value) tree.right = add(tree.right, value)
  return tree
}

const root = node(8, node(3, node(1), node(6)), node(10))
add(root, 7)
console.log(has(root, 7))`,
        focus: [9, 16, 17],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "is-it-a-search-tree",
    title: "Is it a search tree?",
    assignment:
      "Write `isSearchTree`. It says whether you can use binary search in a tree. So for every node, **everything** on the left is smaller, and everything on the right is bigger.\n\nThis is not a search tree:\n\n```\n    8\n   / \\\n  3   10\n   \\\n    9\n```\n\n9 is fine below 3, but it's also on the left of 8.\n\n- The same value twice is not allowed.\n- An empty tree is a search tree.\n- The values can be any number, also below zero.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function isSearchTree(root: Tree): boolean {
  throw new Error("todo")
}

console.log(isSearchTree(node(8, node(3, node(1), node(6)), node(10))))
console.log(isSearchTree(node(8, node(3, null, node(9)), node(10))))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function isSearchTree(root: Tree): boolean {
  function fits(tree: Tree, low: number, high: number): boolean {
    if (!tree) return true
    if (tree.value <= low || tree.value >= high) return false
    return (
      fits(tree.left, low, tree.value) && fits(tree.right, tree.value, high)
    )
  }

  return fits(root, -Infinity, Infinity)
}

console.log(isSearchTree(node(8, node(3, node(1), node(6)), node(10))))
console.log(isSearchTree(node(8, node(3, null, node(9)), node(10))))
`,
    checks: {
      tests: [
        {
          label: "Says yes to a search tree",
          code: `assert.equal(isSearchTree(node(8, node(3, node(1), node(6)), node(10))), true)
assert.equal(isSearchTree(node(-5, node(-9), node(0, node(-1)))), true)`,
        },
        {
          label: "Says no if a child is on the wrong side",
          code: `assert.equal(isSearchTree(node(8, node(9))), false)
assert.equal(isSearchTree(node(8, node(3), node(10, null, node(4)))), false)`,
        },
        {
          label: "Compares with nodes higher up",
          code: `assert.equal(isSearchTree(node(8, node(3, null, node(9)), node(10))), false)
assert.equal(isSearchTree(node(8, node(3), node(12, node(10, node(7))))), false)`,
        },
        {
          label: "Says no to the same value twice",
          code: `assert.equal(isSearchTree(node(8, node(8))), false)
assert.equal(isSearchTree(node(8, null, node(8))), false)`,
        },
        {
          label: "Works for one node, and for none",
          code: `assert.equal(isSearchTree(node(0)), true)
assert.equal(isSearchTree(null), true)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "between-two-prices",
    title: "Between two prices",
    assignment:
      "A shop keeps its prices in a search tree. Write `between`, which returns all the prices from `low` up to and including `high`, from low to high.\n\nIn the example, the prices from 3 to 8 are 3, 6 and 8. `low` and `high` don't have to be in the tree themselves.\n\nA shop can have 100,000 prices, and a customer is only interested in a few. So don't visit parts of the tree where there can't be a match. The last check counts how often you read a `value`.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function between(root: Tree, low: number, high: number): number[] {
  throw new Error("todo")
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(between(root, 3, 8))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function between(root: Tree, low: number, high: number): number[] {
  const found: number[] = []

  function search(tree: Tree) {
    if (!tree) return
    const { value } = tree
    if (value > low) search(tree.left)
    if (value >= low && value <= high) found.push(value)
    if (value < high) search(tree.right)
  }

  search(root)
  return found
}

const root = node(8, node(3, node(1), node(6)), node(10))
console.log(between(root, 3, 8))
`,
    checks: {
      tests: [
        {
          label: "Finds the prices, from low to high",
          code: `const root = node(8, node(3, node(1), node(6)), node(12, node(10), node(15)))
assert.deepEqual(between(root, 3, 10), [3, 6, 8, 10])
assert.deepEqual(between(root, 0, 99), [1, 3, 6, 8, 10, 12, 15])`,
        },
        {
          label: "Works if low and high aren't in the tree",
          code: `const root = node(8, node(3, node(1), node(6)), node(12, node(10), node(15)))
assert.deepEqual(between(root, 5, 11), [6, 8, 10])
assert.deepEqual(between(root, 4, 6), [6])`,
        },
        {
          label: "Returns an empty list if nothing matches",
          code: `assert.deepEqual(between(node(8, node(3)), 4, 7), [])
assert.deepEqual(between(null, 1, 9), [])`,
        },
        {
          label: "Skips what can't match",
          code: `let reads = 0
function build(from: number, to: number): Tree {
  if (from > to) return null
  const middle = Math.floor((from + to) / 2)
  return {
    get value() {
      reads++
      return middle
    },
    left: build(from, middle - 1),
    right: build(middle + 1, to),
  }
}
assert.deepEqual(between(build(1, 100_000), 500, 503), [500, 501, 502, 503])
assert(reads < 2000, "You read a value " + reads + " times, for 4 prices.")`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "taking-a-value-out",
    title: "Taking a value out",
    steps: [
      {
        text: "To take a value out of a search tree, you first have to find it. A leaf is easy: we return `null`, so its parent points to nothing. Now 1 is gone.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function drop(tree: Tree, value: number): Tree {
  if (!tree) return null
  if (value < tree.value) tree.left = drop(tree.left, value)
  if (value > tree.value) tree.right = drop(tree.right, value)
  if (value !== tree.value) return tree
  return null
}

const root = node(8, node(3, node(1)), node(12, node(9)))
drop(root, 1)
console.log(root)`,
        focus: [7, 9, 10, 12],
        seconds: 11,
      },
      {
        text: "3 has one child. If one side is empty, the other side can take its place, so 1 moves up. This also works for a leaf: then both sides are empty, and `null` moves up.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function drop(tree: Tree, value: number): Tree {
  if (!tree) return null
  if (value < tree.value) tree.left = drop(tree.left, value)
  if (value > tree.value) tree.right = drop(tree.right, value)
  if (value !== tree.value) return tree
  if (!tree.left) return tree.right
  if (!tree.right) return tree.left
  return tree
}

const root = node(8, node(3, node(1)), node(12, node(9)))
drop(root, 3)
console.log(root)`,
        focus: [12, 13, 14, 18],
        seconds: 12,
      },
      {
        text: "8 has two children, and they can't both take its place. We need a value that fits between the two sides: the next one after 8. For that, go right once, and then left as far as you can.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function drop(tree: Tree, value: number): Tree {
  if (!tree) return null
  if (value < tree.value) tree.left = drop(tree.left, value)
  if (value > tree.value) tree.right = drop(tree.right, value)
  if (value !== tree.value) return tree
  if (!tree.left) return tree.right
  if (!tree.right) return tree.left
  let next = tree.right
  while (next.left) next = next.left
  console.log("next:", next.value)
  return tree
}

const root = node(8, node(3, node(1)), node(12, node(9)))
drop(root, 8)
console.log(root)`,
        focus: [14, 15, 16, 17, 21],
        seconds: 13,
      },
      {
        text: "That's 9. It's bigger than everything on the left, and smaller than everything else on the right. So it can take the place of 8.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function drop(tree: Tree, value: number): Tree {
  if (!tree) return null
  if (value < tree.value) tree.left = drop(tree.left, value)
  if (value > tree.value) tree.right = drop(tree.right, value)
  if (value !== tree.value) return tree
  if (!tree.left) return tree.right
  if (!tree.right) return tree.left
  let next = tree.right
  while (next.left) next = next.left
  tree.value = next.value
  return tree
}

const root = node(8, node(3, node(1)), node(12, node(9)))
drop(root, 8)
console.log(root)`,
        focus: [16],
        seconds: 11,
      },
      {
        text: "But now 9 is in the tree twice, so we take it out on the right. That's always one of the easy cases, because we went left until there was nothing more on the left.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function drop(tree: Tree, value: number): Tree {
  if (!tree) return null
  if (value < tree.value) tree.left = drop(tree.left, value)
  if (value > tree.value) tree.right = drop(tree.right, value)
  if (value !== tree.value) return tree
  if (!tree.left) return tree.right
  if (!tree.right) return tree.left
  let next = tree.right
  while (next.left) next = next.left
  tree.value = next.value
  tree.right = drop(tree.right, next.value)
  return tree
}

const root = node(8, node(3, node(1)), node(12, node(9)))
drop(root, 8)
console.log(root)`,
        focus: [17],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "only-the-middle",
    title: "Only the middle",
    assignment:
      "Write `keep`. It takes every value below `low` or above `high` out of a search tree, and returns the root of what's left. That can be a different root than before, or `null`.\n\nThe nodes that stay have to keep their places: if 6 was somewhere below 3, and both stay, it's still below 3, and on the same side.\n\n```\n      8                      3\n     / \\                      \\\n    3   10    keep 2 to 7      6\n   / \\        becomes         /\n  1   6                      4\n     /\n    4\n```\n\nYou can change the tree or make a new one, both are fine.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function keep(root: Tree, low: number, high: number): Tree {
  throw new Error("todo")
}

const root = node(8, node(3, node(1), node(6, node(4))), node(10))
console.log(keep(root, 2, 7))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function keep(root: Tree, low: number, high: number): Tree {
  if (!root) return null
  // Everything on the left of a value that's too low, is too low as well.
  if (root.value < low) return keep(root.right, low, high)
  if (root.value > high) return keep(root.left, low, high)
  root.left = keep(root.left, low, high)
  root.right = keep(root.right, low, high)
  return root
}

const root = node(8, node(3, node(1), node(6, node(4))), node(10))
console.log(keep(root, 2, 7))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `const root = node(8, node(3, node(1), node(6, node(4))), node(10))
assert.deepEqual(keep(root, 2, 7), node(3, null, node(6, node(4))))`,
        },
        {
          label: "Keeps good values below a bad one",
          code: `const root = node(20, node(5, node(2), node(12, node(9), node(15))), node(30))
const expected = node(20, node(12, node(9), node(15)), node(30))
assert.deepEqual(keep(root, 9, 30), expected)`,
        },
        {
          label: "Keeps low and high themselves",
          code: `const root = node(5, node(3), node(7))
assert.deepEqual(keep(root, 3, 7), node(5, node(3), node(7)))`,
        },
        {
          label: "Returns null if nothing is left",
          code: `assert.equal(keep(node(5, node(3), node(7)), 10, 20), null)
assert.equal(keep(node(5, node(1), node(9)), 6, 8), null)
assert.equal(keep(null, 1, 2), null)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "tall-or-wide",
    title: "Tall or wide",
    steps: [
      {
        text: "The shape of a search tree depends on the order in which you add the values. In sorted order, each one goes to the right of the one before. You get a linked list: 7 levels for 7 values.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function add(tree: Tree, value: number): Tree {
  if (!tree) return node(value)
  if (value < tree.value) tree.left = add(tree.left, value)
  if (value > tree.value) tree.right = add(tree.right, value)
  return tree
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

let root: Tree = null
for (const value of [1, 2, 3, 4, 5, 6, 7]) root = add(root, value)
console.log(height(root))`,
        focus: [19, 20, 21],
        seconds: 13,
      },
      {
        text: "These are the same values in another order. Now every level is full, and 3 levels are enough.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function add(tree: Tree, value: number): Tree {
  if (!tree) return node(value)
  if (value < tree.value) tree.left = add(tree.left, value)
  if (value > tree.value) tree.right = add(tree.right, value)
  return tree
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

let root: Tree = null
for (const value of [4, 2, 6, 1, 3, 5, 7]) root = add(root, value)
console.log(height(root))`,
        focus: [20],
        seconds: 9,
      },
      {
        text: "Searching costs one step per level. For a million values, 20 levels can be enough. But if they come in sorted, there are a million. Then your tree is as slow as a list.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function add(tree: Tree, value: number): Tree {
  if (!tree) return node(value)
  if (value < tree.value) tree.left = add(tree.left, value)
  if (value > tree.value) tree.right = add(tree.right, value)
  return tree
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

let root: Tree = null
for (const value of [4, 2, 6, 1, 3, 5, 7]) root = add(root, value)
console.log(height(root))
console.log(Math.ceil(Math.log2(1_000_000)))`,
        focus: [22],
        seconds: 11,
      },
      {
        text: "A rotation makes a tree less tall, without breaking the order. The right child goes up, and the old top goes down to its left. 1 was smaller than 2, so on the left is where it belongs.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function rotateLeft(tree: Tree): Tree {
  const top = tree?.right
  if (!tree || !top) return tree
  tree.right = null
  top.left = tree
  return top
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const root = node(1, null, node(2, null, node(3)))
console.log(height(root), height(rotateLeft(root)))`,
        focus: [7, 8, 11, 12],
        seconds: 14,
      },
      {
        text: "But what if the node that goes up already has something on its left? Here that's 2. It's bigger than 1 and smaller than 3, so it moves over to the right of 1.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function rotateLeft(tree: Tree): Tree {
  const top = tree?.right
  if (!tree || !top) return tree
  tree.right = top.left
  top.left = tree
  return top
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const root = node(1, null, node(3, node(2), node(4)))
console.log(rotateLeft(root))`,
        focus: [10, 20, 21],
        seconds: 13,
      },
      {
        text: "AVL trees and red-black trees do this by themselves. After every change, they rotate where one side has become too deep. So they always stay around log n levels, whatever the order.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function rotateLeft(tree: Tree): Tree {
  const top = tree?.right
  if (!tree || !top) return tree
  tree.right = top.left
  top.left = tree
  return top
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const root = node(1, null, node(3, node(2), node(4)))
console.log(rotateLeft(root))`,
        focus: [8, 10, 11],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "plant-it-well",
    title: "Plant it well",
    assignment:
      "You get a sorted list of numbers, without doubles. Write `plant`, which turns it into a search tree that's as low as possible.\n\nFor `[1, 2, 3, 4, 5, 6, 7]`, that's a tree with 3 levels. For 4 values you also need 3 levels, and then there are several good trees. It doesn't matter which one you make.\n\n- An empty list gives an empty tree.\n- The list can have 100,000 values.",
    starter: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function plant(sorted: number[]): Tree {
  throw new Error("todo")
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const tree = plant([1, 2, 3, 4, 5, 6, 7])
console.log(tree)
console.log("Levels:", height(tree))
`,
    solution: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function plant(sorted: number[]): Tree {
  function build(from: number, to: number): Tree {
    if (from > to) return null
    const middle = Math.floor((from + to) / 2)
    return node(sorted[middle], build(from, middle - 1), build(middle + 1, to))
  }

  return build(0, sorted.length - 1)
}

function height(tree: Tree): number {
  if (!tree) return 0
  return Math.max(height(tree.left), height(tree.right)) + 1
}

const tree = plant([1, 2, 3, 4, 5, 6, 7])
console.log(tree)
console.log("Levels:", height(tree))
`,
    checks: {
      tests: [
        {
          label: "Makes a full tree of 7 values",
          code: `const expected = node(4, node(2, node(1), node(3)), node(6, node(5), node(7)))
assert.deepEqual(plant([1, 2, 3, 4, 5, 6, 7]), expected)`,
        },
        {
          label: "Keeps all the values in order",
          code: `const values = (tree: Tree): number[] =>
  tree ? [...values(tree.left), tree.value, ...values(tree.right)] : []
assert.deepEqual(values(plant([-4, 0, 3, 8])), [-4, 0, 3, 8])
assert.deepEqual(values(plant([2, 5, 6, 7, 9, 12])), [2, 5, 6, 7, 9, 12])`,
        },
        {
          label: "Is as low as possible",
          code: `const levels = [1, 2, 3, 4, 8, 15, 16].map((length) =>
  height(plant(Array.from({ length }, (_, index) => index)))
)
assert.deepEqual(levels, [1, 2, 2, 3, 4, 4, 5])`,
        },
        {
          label: "Works for an empty list",
          code: `assert.equal(plant([]), null)`,
        },
        {
          label: "Works for 100,000 values",
          code: `const tree = plant(Array.from({ length: 100_000 }, (_, index) => index))
assert.equal(height(tree), 17)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-closest-manager",
    title: "The closest manager",
    assignment:
      "In this company, everyone manages at most two people. Write `closestManager`. It returns the name of the lowest person who has both `a` and `b` in their team.\n\n```\n        Ada\n       /   \\\n   Linus    Grace\n   /   \\\n Ken   Barbara\n```\n\n- For Ken and Barbara, that's Linus. For Ken and Grace, it's Ada.\n- You belong to your own team. So for Linus and Ken, it's Linus.\n- `a` and `b` can be the same person. Then the answer is that person.\n- If one of them doesn't work here, return `null`.\n\nAll names are different, but they're in no special order. So this isn't a search tree.",
    starter: `type Team = { name: string; left: Team; right: Team } | null

function person(name: string, left?: Team, right?: Team) {
  return { name, left: left ?? null, right: right ?? null }
}

function closestManager(root: Team, a: string, b: string): string | null {
  throw new Error("todo")
}

const linus = person("Linus", person("Ken"), person("Barbara"))
const ada = person("Ada", linus, person("Grace"))
console.log(closestManager(ada, "Ken", "Barbara"))
`,
    solution: `type Team = { name: string; left: Team; right: Team } | null

function person(name: string, left?: Team, right?: Team) {
  return { name, left: left ?? null, right: right ?? null }
}

function closestManager(root: Team, a: string, b: string): string | null {
  let closest: string | null = null

  // Returns how many of the two are in this team.
  function count(team: Team): number {
    if (!team) return 0
    let found = count(team.left) + count(team.right)
    if (team.name === a) found++
    if (team.name === b) found++
    // Lower teams come first, so the first one with both is the closest.
    if (found === 2 && closest === null) closest = team.name
    return found
  }

  count(root)
  return closest
}

const linus = person("Linus", person("Ken"), person("Barbara"))
const ada = person("Ada", linus, person("Grace"))
console.log(closestManager(ada, "Ken", "Barbara"))
`,
    checks: {
      tests: [
        {
          label: "Finds the closest manager",
          code: `assert.equal(closestManager(ada, "Ken", "Barbara"), "Linus")
assert.equal(closestManager(ada, "Barbara", "Grace"), "Ada")`,
        },
        {
          label: "Works if one manages the other",
          code: `assert.equal(closestManager(ada, "Linus", "Ken"), "Linus")
assert.equal(closestManager(ada, "Barbara", "Ada"), "Ada")`,
        },
        {
          label: "Works for the same person twice",
          code: `assert.equal(closestManager(ada, "Ken", "Ken"), "Ken")`,
        },
        {
          label: "Works further down in the company",
          code: `const low = person("D", person("E", null, person("F")), person("G"))
const root = person("A", person("B"), person("C", null, low))
assert.equal(closestManager(root, "F", "G"), "D")
assert.equal(closestManager(root, "F", "B"), "A")`,
        },
        {
          label: "Returns null if someone doesn't work here",
          code: `assert.equal(closestManager(ada, "Ken", "Margaret"), null)
assert.equal(closestManager(ada, "Margaret", "Margaret"), null)
assert.equal(closestManager(null, "Ken", "Ada"), null)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "from-tree-to-text",
    title: "From tree to text",
    steps: [
      {
        text: "In memory, a tree is full of links. To save it or send it, you need plain text. We start in pre-order: first the node itself, then its left side, then its right side.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function write(tree: Tree): string {
  if (!tree) return ""
  return tree.value + " " + write(tree.left) + write(tree.right)
}

console.log(write(node(1, node(2))))`,
        focus: [7, 8, 9],
        seconds: 11,
      },
      {
        text: "But now two different trees give the same text. Is the 2 on the left or on the right? You can't get that back.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function write(tree: Tree): string {
  if (!tree) return ""
  return tree.value + " " + write(tree.left) + write(tree.right)
}

console.log(write(node(1, node(2))))
console.log(write(node(1, null, node(2))))`,
        focus: [13],
        seconds: 9,
      },
      {
        text: "So we also write down where there's nothing, with a dash. Now every shape has its own text: `1 2 - - -` and `1 - 2 - -`.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

function write(tree: Tree): string {
  if (!tree) return "- "
  return tree.value + " " + write(tree.left) + write(tree.right)
}

console.log(write(node(1, node(2))))
console.log(write(node(1, null, node(2))))`,
        focus: [8],
        seconds: 10,
      },
      {
        text: "To read it back, we take one word at a time. A dash is an empty tree. A number is a node, and after it come its left and its right side, in that order. So we just read two more trees.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

let at = 0

function read(words: string[]): Tree {
  const word = words[at++]
  if (word === "-") return null
  return node(Number(word), read(words), read(words))
}

console.log(read("1 2 - - -".split(" ")))`,
        focus: [7, 9, 10, 11, 12],
        seconds: 13,
      },
      {
        text: "How does it know where the left side ends? It doesn't have to. Each call reads exactly one whole tree, and leaves `at` on the word after it. That's where the right side starts.",
        code: `type Tree = { value: number; left: Tree; right: Tree } | null

function node(value: number, left?: Tree, right?: Tree) {
  return { value, left: left ?? null, right: right ?? null }
}

let at = 0

function read(words: string[]): Tree {
  const word = words[at++]
  if (word === "-") return null
  return node(Number(word), read(words), read(words))
}

console.log(read("1 - 2 - -".split(" ")))`,
        focus: [7, 10, 12, 15],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "save-and-load",
    title: "Save and load",
    assignment:
      "The last one. Write `save`, which turns a team into a text, and `load`, which turns that text back into the same team. How the text looks is up to you.\n\n- A name can be any text: with spaces, commas, quotes or dashes, or even empty.\n- The team can be empty.\n- Keep it short. For every person, you can use at most 12 characters more than their name. So `JSON.stringify(root)` is too long, because it repeats `name`, `left` and `right` for everyone.\n- A team can be 50,000 levels deep. That's too deep for recursion, and for `JSON.stringify(root)` too. Think of another way to go through a tree.\n\n`load` only gets texts that `save` made.",
    starter: `type Team = { name: string; left: Team; right: Team } | null

function person(name: string, left?: Team, right?: Team) {
  return { name, left: left ?? null, right: right ?? null }
}

function save(root: Team): string {
  throw new Error("todo")
}

function load(text: string): Team {
  throw new Error("todo")
}

const linus = person("Linus", null, person("Ken"))
const text = save(person("Ada", linus, person("Grace")))
console.log(text)
console.log(load(text))
`,
    solution: `type Team = { name: string; left: Team; right: Team } | null

function person(name: string, left?: Team, right?: Team) {
  return { name, left: left ?? null, right: right ?? null }
}

function save(root: Team): string {
  const names: (string | null)[] = []
  const queue = [root]
  for (const team of queue) {
    names.push(team ? team.name : null)
    if (team) queue.push(team.left, team.right)
  }
  return JSON.stringify(names)
}

function load(text: string): Team {
  const names: (string | null)[] = JSON.parse(text)
  const make = (name: string | null) => (name === null ? null : person(name))

  const root = make(names[0])
  const queue = [root]
  // Everyone's left and right are next in the list, in the same order.
  let at = 1
  for (const team of queue) {
    if (!team) continue
    team.left = make(names[at++])
    team.right = make(names[at++])
    queue.push(team.left, team.right)
  }
  return root
}

const linus = person("Linus", null, person("Ken"))
const text = save(person("Ada", linus, person("Grace")))
console.log(text)
console.log(load(text))
`,
    checks: {
      tests: [
        {
          label: "Gives the same team back",
          code: `const linus = person("Linus", null, person("Ken", person("Barbara")))
const root = person("Ada", linus, person("Grace", person("Margaret")))
const text = save(root)
assert.equal(typeof text, "string")
assert.deepEqual(load(text), root)`,
        },
        {
          label: "Keeps left and right apart",
          code: `assert.deepEqual(load(save(person("A", person("B")))), person("A", person("B")))
const right = person("A", null, person("B"))
assert.deepEqual(load(save(right)), right)
assert.equal(load(save(null)), null)`,
        },
        {
          label: "Works with any name",
          code: `const strange = person("", person("null"), person("[1, 2]\\n"))
const root = person('Ada "the first", Countess', strange, person("- # \\\\ -"))
assert.deepEqual(load(save(root)), root)`,
        },
        {
          label: "Keeps the text short",
          code: `let root = person("Ada")
for (let index = 0; index < 100; index++) {
  root = person("Ada", root, person("Bob"))
}
const extra = save(root).length - 201 * 3
assert(extra <= 201 * 12, "You used " + extra + " extra characters for 201 people.")`,
        },
        {
          label: "Works for a very deep team",
          code: `let root = person("last")
for (let index = 0; index < 50_000; index++) {
  root = index % 2 ? person("p" + index, root) : person("p" + index, null, root)
}
let copy = load(save(root))
let same = true
for (let team: Team = root; team; team = team.left ?? team.right) {
  same &&= copy?.name === team.name && !copy.left === !team.left
  copy = copy?.left ?? copy?.right ?? null
}
assert(same && copy === null, "The team that came back is different.")`,
        },
      ],
    },
  },
]
