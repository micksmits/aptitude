import type { Item } from "@/lib/roadmaps/types"

export const graphs: Item[] = [
  {
    kind: "lesson",
    slug: "towns-and-roads",
    title: "Towns and roads",
    steps: [
      {
        text: "A tree has a top, and one way to everything. A graph doesn't have those rules. It's just things, called nodes, and the links between them, called edges. Here, the towns are nodes and the roads are edges.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

console.log(roads.length)`,
        focus: [1, 2, 3, 4, 5],
        seconds: 11,
      },
      {
        text: "What you usually want to know is: where can I go from here? With a list of roads, you have to look at all of them for every answer.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

const fromOslo = roads.filter(([from]) => from === "Oslo")
console.log(fromOslo.map(([, to]) => to))`,
        focus: [7, 8],
        seconds: 10,
      },
      {
        text: "So we turn it around: for every town, we keep a list of its neighbors. This is called an adjacency list. First, every town gets an empty list.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

const graph = new Map<string, string[]>()
for (const town of roads.flat()) graph.set(town, [])
console.log(graph)`,
        focus: [7, 8, 9],
        seconds: 13,
      },
      {
        text: "Then we go through the roads once, and add each one to the right list. From now on, the neighbors of a town are one lookup away.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

const graph = new Map<string, string[]>()
for (const town of roads.flat()) graph.set(town, [])
for (const [from, to] of roads) {
  graph.get(from)?.push(to)
}
console.log(graph)`,
        focus: [9, 10, 11],
        seconds: 9,
      },
      {
        text: "But you can drive a road both ways, and Bergen doesn't know about Oslo yet. So each road goes into two lists. A graph like this is called undirected.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

const graph = new Map<string, string[]>()
for (const town of roads.flat()) graph.set(town, [])
for (const [from, to] of roads) {
  graph.get(from)?.push(to)
  graph.get(to)?.push(from)
}
console.log(graph)`,
        focus: [11],
        seconds: 12,
      },
      {
        text: "Some links only go one way: you can follow someone who doesn't follow you. Then you add only one of them, and it's a directed graph. Always ask yourself which kind you have.",
        code: `const roads = [
  ["Oslo", "Bergen"],
  ["Oslo", "Moss"],
  ["Bergen", "Voss"],
]

const graph = new Map<string, string[]>()
for (const town of roads.flat()) graph.set(town, [])
for (const [from, to] of roads) {
  graph.get(from)?.push(to)
  graph.get(to)?.push(from)
}
console.log(graph)`,
        focus: [10, 11],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-broken-map",
    title: "The broken map",
    assignment:
      "If the nodes are numbers from 0, you don't need a `Map`. An array of arrays is enough: `graph[2]` has the neighbors of town 2.\n\n`neighbors` should build that array. It gets the number of towns, and a list of roads that you can drive both ways. For 4 towns, with roads between 0 and 1 and between 1 and 2, it should return:\n\n```\n[[1], [0, 2], [1], []]\n```\n\nThe neighbors are in the order of the roads. A town without roads has an empty list.\n\nThere are two mistakes in it. Run it, and look at the town without roads first.",
    starter: `function neighbors(towns: number, roads: [number, number][]) {
  const graph: number[][] = new Array(towns).fill([])
  for (const [a, b] of roads) {
    graph[a].push(b)
  }
  return graph
}

console.log(neighbors(4, [[0, 1], [1, 2]]))
`,
    solution: `function neighbors(towns: number, roads: [number, number][]) {
  const graph: number[][] = Array.from({ length: towns }, () => [])
  for (const [a, b] of roads) {
    graph[a].push(b)
    graph[b].push(a)
  }
  return graph
}

console.log(neighbors(4, [[0, 1], [1, 2]]))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.deepEqual(neighbors(4, [[0, 1], [1, 2]]), [[1], [0, 2], [1], []])`,
        },
        {
          label: "Adds a road to both towns",
          code: `assert.deepEqual(neighbors(3, [[2, 0]]), [[2], [], [0]])`,
        },
        {
          label: "Keeps the order of the roads",
          code: `assert.deepEqual(neighbors(4, [[3, 1], [1, 0], [2, 1]]), [[1], [3, 0, 2], [1], [1]])`,
        },
        {
          label: "Works without roads",
          code: `assert.deepEqual(neighbors(2, []), [[], []])
assert.deepEqual(neighbors(0, []), [])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "going-everywhere-once",
    title: "Going everywhere once",
    steps: [
      {
        text: "These are the pages of a website, with the pages they link to. `visit` goes to a page, and then to everything it links to. That's depth-first, like in a tree. But there are two ways to `about`, so it's printed twice.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: [],
}

function visit(page: string) {
  console.log(page)
  for (const next of links[page]) visit(next)
}

visit("home")`,
        focus: [7, 8, 9],
        seconds: 12,
      },
      {
        text: "So we remember where we've been, in a `Set`. If we've already seen a page, we stop right away. Now every page is printed once.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: [],
}

const seen = new Set<string>()

function visit(page: string) {
  if (seen.has(page)) return
  seen.add(page)
  console.log(page)
  for (const next of links[page]) visit(next)
}

visit("home")`,
        focus: [7, 10, 11, 12],
        seconds: 11,
      },
      {
        text: "Often, there's also a way back. Now `about` links to `home` again. Without `seen`, this would never end. In a tree that couldn't happen. In a graph, you always need it.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: ["home"],
}

const seen = new Set<string>()

function visit(page: string) {
  if (seen.has(page)) return
  seen.add(page)
  console.log(page)
  for (const next of links[page]) visit(next)
}

visit("home")`,
        focus: [4, 10],
        seconds: 11,
      },
      {
        text: "Whatever isn't in `seen` at the end, can't be reached. Nothing links to `secret`, so this prints false.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: ["home"],
  secret: ["home"],
}

const seen = new Set<string>()

function visit(page: string) {
  if (seen.has(page)) return
  seen.add(page)
  console.log(page)
  for (const next of links[page]) visit(next)
}

visit("home")
console.log(seen.has("secret"))`,
        focus: [5, 18],
        seconds: 10,
      },
      {
        text: "In a graph with 100,000 nodes in a row, recursion goes too deep and the program crashes. With a stack of your own, that's no problem. You take one off, and put its neighbors on.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: ["home"],
  secret: ["home"],
}

const seen = new Set<string>()

function visit(start: string) {
  const stack = [start]
  for (let page = stack.pop(); page; page = stack.pop()) {
    if (seen.has(page)) continue
    seen.add(page)
    console.log(page)
    stack.push(...links[page])
  }
}

visit("home")
console.log(seen.has("secret"))`,
        focus: [10, 11, 12, 13, 14, 15, 16, 17],
        seconds: 14,
      },
      {
        text: "Every node has one turn, and every edge is looked at once. So this is O(nodes + edges). Now `about` came before `news`, because the last one on the stack goes first.",
        code: `const links: Record<string, string[]> = {
  home: ["news", "about"],
  news: ["about"],
  about: ["home"],
  secret: ["home"],
}

const seen = new Set<string>()

function visit(start: string) {
  const stack = [start]
  for (let page = stack.pop(); page; page = stack.pop()) {
    if (seen.has(page)) continue
    seen.add(page)
    console.log(page)
    stack.push(...links[page])
  }
}

visit("home")
console.log(seen.has("secret"))`,
        focus: [12, 16],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "locked-rooms",
    title: "Locked rooms",
    assignment:
      "In a hotel, every room is locked, except room 0. In each room there are keys of other rooms. `rooms[2]` has the numbers of the keys in room 2.\n\nWrite `canOpenAll`. It says whether you can get into every room.\n\n- `[[1], [2], []]`: yes. In room 0 is the key of room 1, and there's the key of room 2.\n- `[[1], [0], [1]]`: no. Nobody has the key of room 2.\n\nA key can be of a room that's already open, or of the room it's in. There's always at least one room, and there can be 100,000, with only the key of the next room in each. That's too deep for recursion.",
    starter: `function canOpenAll(rooms: number[][]): boolean {
  throw new Error("todo")
}

console.log(canOpenAll([[1], [2], []]))
console.log(canOpenAll([[1], [0], [1]]))
`,
    solution: `function canOpenAll(rooms: number[][]): boolean {
  const open = new Set([0])
  const stack = [0]
  while (stack.length > 0) {
    const room = stack.pop() ?? 0
    for (const key of rooms[room]) {
      if (open.has(key)) continue
      open.add(key)
      stack.push(key)
    }
  }
  return open.size === rooms.length
}

console.log(canOpenAll([[1], [2], []]))
console.log(canOpenAll([[1], [0], [1]]))
`,
    checks: {
      tests: [
        {
          label: "Says yes if you can get everywhere",
          code: `assert.equal(canOpenAll([[1], [2], []]), true)
assert.equal(canOpenAll([[3, 1], [], [0], [2]]), true)
assert.equal(canOpenAll([[]]), true)`,
        },
        {
          label: "Says no if a room stays locked",
          code: `assert.equal(canOpenAll([[1], [0], [1]]), false)
assert.equal(canOpenAll([[], [0]]), false)`,
        },
        {
          label: "Says no if the only key is behind its own door",
          code: `assert.equal(canOpenAll([[1], [], [2]]), false)
assert.equal(canOpenAll([[1], [0], [3], [2]]), false)`,
        },
        {
          label: "Works for 100,000 rooms in a row",
          code: `const row = Array.from({ length: 100_000 }, (_, room) => [room + 1])
row[99_999] = [0]
assert.equal(canOpenAll(row), true)
row[50_000] = [3]
assert.equal(canOpenAll(row), false)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "separate-parts",
    title: "Separate parts",
    steps: [
      {
        text: "A graph doesn't have to be in one piece. Here, `visit` collects everyone you can reach from a start. The list grows while we go through it, just like the queue you used for a tree.",
        code: `const friends = [[1], [0, 2], [1], [4], [3], []]
const seen = new Set<number>()

function visit(start: number) {
  seen.add(start)
  const group = [start]
  for (const person of group) {
    for (const next of friends[person]) {
      if (seen.has(next)) continue
      seen.add(next)
      group.push(next)
    }
  }
  return group
}

console.log(visit(0))`,
        focus: [4, 6, 7, 11],
        seconds: 13,
      },
      {
        text: "From 0 we find 1 and 2. But there are six people. Whatever we do from here, we'll never get to 3, 4 and 5.",
        code: `const friends = [[1], [0, 2], [1], [4], [3], []]
const seen = new Set<number>()

function visit(start: number) {
  seen.add(start)
  const group = [start]
  for (const person of group) {
    for (const next of friends[person]) {
      if (seen.has(next)) continue
      seen.add(next)
      group.push(next)
    }
  }
  return group
}

console.log(visit(0))
console.log(seen.size, "of", friends.length)`,
        focus: [18],
        seconds: 9,
      },
      {
        text: "So we try to start at every person. If someone was already seen, they're in a group that we have. If not, we've found a new group. These are called connected components.",
        code: `const friends = [[1], [0, 2], [1], [4], [3], []]
const seen = new Set<number>()

function visit(start: number) {
  seen.add(start)
  const group = [start]
  for (const person of group) {
    for (const next of friends[person]) {
      if (seen.has(next)) continue
      seen.add(next)
      group.push(next)
    }
  }
  return group
}

for (let person = 0; person < friends.length; person++) {
  if (!seen.has(person)) console.log(visit(person))
}`,
        focus: [17, 18, 19],
        seconds: 12,
      },
      {
        text: "Person 5 has no friends here, and is still a group: a group of one.",
        code: `const friends = [[1], [0, 2], [1], [4], [3], []]
const seen = new Set<number>()

function visit(start: number) {
  seen.add(start)
  const group = [start]
  for (const person of group) {
    for (const next of friends[person]) {
      if (seen.has(next)) continue
      seen.add(next)
      group.push(next)
    }
  }
  return group
}

for (let person = 0; person < friends.length; person++) {
  if (!seen.has(person)) console.log(visit(person))
}`,
        focus: [1],
        seconds: 9,
      },
      {
        text: "There's a loop in a loop in a loop here, but it's not slow. `seen` makes sure that everyone is in a group only once. So together it's still O(nodes + edges).",
        code: `const friends = [[1], [0, 2], [1], [4], [3], []]
const seen = new Set<number>()

function visit(start: number) {
  seen.add(start)
  const group = [start]
  for (const person of group) {
    for (const next of friends[person]) {
      if (seen.has(next)) continue
      seen.add(next)
      group.push(next)
    }
  }
  return group
}

for (let person = 0; person < friends.length; person++) {
  if (!seen.has(person)) console.log(visit(person))
}`,
        focus: [9, 18],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-class-party",
    title: "The class party",
    assignment:
      'At a party, everyone stands with their friends, and with the friends of their friends, and so on. Write `groupSizes`. It returns how many people are in each group, from large to small.\n\n```ts\nconst people = ["Ada", "Linus", "Grace", "Ken"]\ngroupSizes(people, [["Ada", "Ken"], ["Ken", "Linus"]])\n```\n\nThis returns `[3, 1]`. Grace stands alone.\n\n- Friendship goes both ways.\n- The same friendship can be in the list twice.\n- All names are different. There can be 100,000 people, also in one long chain of friends.',
    starter: `function groupSizes(people: string[], pairs: [string, string][]): number[] {
  throw new Error("todo")
}

const people = ["Ada", "Linus", "Grace", "Ken"]
console.log(groupSizes(people, [["Ada", "Ken"], ["Ken", "Linus"]]))
`,
    solution: `function groupSizes(people: string[], pairs: [string, string][]): number[] {
  const friends = new Map<string, string[]>()
  for (const person of people) friends.set(person, [])
  for (const [a, b] of pairs) {
    friends.get(a)?.push(b)
    friends.get(b)?.push(a)
  }

  const seen = new Set<string>()
  const sizes: number[] = []
  for (const start of people) {
    if (seen.has(start)) continue
    seen.add(start)
    const group = [start]
    for (const person of group) {
      for (const friend of friends.get(person) ?? []) {
        if (seen.has(friend)) continue
        seen.add(friend)
        group.push(friend)
      }
    }
    sizes.push(group.length)
  }
  return sizes.sort((a, b) => b - a)
}

const people = ["Ada", "Linus", "Grace", "Ken"]
console.log(groupSizes(people, [["Ada", "Ken"], ["Ken", "Linus"]]))
`,
    checks: {
      tests: [
        {
          label: "Counts friends of friends",
          code: `assert.deepEqual(groupSizes(people, [["Ada", "Ken"], ["Ken", "Linus"]]), [3, 1])`,
        },
        {
          label: "Sorts the groups from large to small",
          code: `const letters = [..."abcdefghijklmnop"]
const pairs: [string, string][] = [["a", "b"]]
for (let index = 3; index < 14; index++) {
  pairs.push([letters[index], letters[index + 1]])
}
assert.deepEqual(groupSizes(letters, pairs), [12, 2, 1, 1])`,
        },
        {
          label: "Counts everyone once",
          code: `const pairs: [string, string][] = [
  ["a", "b"],
  ["b", "a"],
  ["b", "c"],
  ["c", "a"],
]
assert.deepEqual(groupSizes(["a", "b", "c"], pairs), [3])`,
        },
        {
          label: "Works without friends, and without people",
          code: `assert.deepEqual(groupSizes(["a", "b"], []), [1, 1])
assert.deepEqual(groupSizes([], []), [])`,
        },
        {
          label: "Works for a chain of 100,000 friends",
          code: `const names = Array.from({ length: 100_000 }, (_, index) => "p" + index)
const pairs = names.slice(1).map((name, index): [string, string] => [name, names[index]])
assert.deepEqual(groupSizes(names, pairs), [100_000])`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "a-map-is-a-graph",
    title: "A map is a graph",
    steps: [
      {
        text: "On this map, `~` is water. A map like this is also a graph: every square is a node, with edges to the squares next to it. You don't have to build it, because you can calculate the neighbors.",
        code: `const map = ["~..", "~~.", "..~"]

const [row, col] = [1, 1]
console.log(map[row][col])`,
        focus: [1, 3, 4],
        seconds: 11,
      },
      {
        text: "Every square has four neighbors: right, down, left and up. We write those down as steps, and add them to the place where we are.",
        code: `const map = ["~..", "~~.", "..~"]
const steps = [[0, 1], [1, 0], [0, -1], [-1, 0]]

const [row, col] = [1, 1]
for (const [down, right] of steps) {
  const [r, c] = [row + down, col + right]
  console.log(r, c)
}`,
        focus: [2, 5, 6, 7, 8],
        seconds: 11,
      },
      {
        text: "At the edge of the map, some neighbors don't exist. Then `map[r]?.[c]` is `undefined`. That's not water either, so one comparison is enough. From 0,0 there's only one neighbor with water.",
        code: `const map = ["~..", "~~.", "..~"]
const steps = [[0, 1], [1, 0], [0, -1], [-1, 0]]

const [row, col] = [0, 0]
for (const [down, right] of steps) {
  const [r, c] = [row + down, col + right]
  if (map[r]?.[c] !== "~") continue
  console.log(r, c)
}`,
        focus: [4, 7, 8],
        seconds: 13,
      },
      {
        text: "Now we go on from every square we find. A `Set` can't recognize an array like `[0, 1]`, because each one is a new object. So we make a text of it, like `0,1`.",
        code: `const map = ["~..", "~~.", "..~"]
const steps = [[0, 1], [1, 0], [0, -1], [-1, 0]]

const pond = [[0, 0]]
const seen = new Set(["0,0"])
for (const [row, col] of pond) {
  for (const [down, right] of steps) {
    const [r, c] = [row + down, col + right]
    const key = r + "," + c
    if (map[r]?.[c] !== "~" || seen.has(key)) continue
    seen.add(key)
    pond.push([r, c])
  }
}
console.log(pond.length)`,
        focus: [4, 5, 6, 9, 10, 11, 12],
        seconds: 14,
      },
      {
        text: "The pond has 3 squares. The water at the bottom right only touches it at a corner, and we don't have a step for that. So it's another pond.",
        code: `const map = ["~..", "~~.", "..~"]
const steps = [[0, 1], [1, 0], [0, -1], [-1, 0]]

const pond = [[0, 0]]
const seen = new Set(["0,0"])
for (const [row, col] of pond) {
  for (const [down, right] of steps) {
    const [r, c] = [row + down, col + right]
    const key = r + "," + c
    if (map[r]?.[c] !== "~" || seen.has(key)) continue
    seen.add(key)
    pond.push([r, c])
  }
}
console.log(pond.length)`,
        focus: [2, 15],
        seconds: 11,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-largest-pond",
    title: "The largest pond",
    assignment:
      "Write `largestPond`. It gets a map, in which `~` is water and `.` is land. It returns how many squares the largest pond has.\n\n```\n~~..\n.~.~\n...~\n```\n\nHere that's 3. The other pond has 2 squares.\n\n- Water belongs together if it's next to each other, above or below. A corner isn't enough.\n- Without water, the answer is 0.\n- All rows have the same length. The map can be 500 by 500, and all water. That's too deep for recursion.",
    starter: `function largestPond(map: string[]): number {
  throw new Error("todo")
}

console.log(largestPond(["~~..", ".~.~", "...~"]))
`,
    solution: `function largestPond(map: string[]): number {
  const steps = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const seen = new Set<string>()

  function measure(row: number, col: number) {
    const pond = [[row, col]]
    seen.add(row + "," + col)
    for (const [row, col] of pond) {
      for (const [down, right] of steps) {
        const [r, c] = [row + down, col + right]
        const key = r + "," + c
        if (map[r]?.[c] !== "~" || seen.has(key)) continue
        seen.add(key)
        pond.push([r, c])
      }
    }
    return pond.length
  }

  let largest = 0
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] !== "~" || seen.has(row + "," + col)) continue
      largest = Math.max(largest, measure(row, col))
    }
  }
  return largest
}

console.log(largestPond(["~~..", ".~.~", "...~"]))
`,
    checks: {
      tests: [
        {
          label: "Finds the largest pond",
          code: `assert.equal(largestPond(["~~..", ".~.~", "...~"]), 3)
assert.equal(largestPond(["~.~~", "..~~", "~..~"]), 5)`,
        },
        {
          label: "Doesn't count corners",
          code: `assert.equal(largestPond(["~.~", ".~.", "~.~"]), 1)`,
        },
        {
          label: "Follows every bend",
          code: `assert.equal(largestPond(["~~~~~", "....~", "~~~.~", "~...~", "~~~~~"]), 17)`,
        },
        {
          label: "Works without water",
          code: `assert.equal(largestPond(["...", "..."]), 0)
assert.equal(largestPond([]), 0)`,
        },
        {
          label: "Works for a lake of 500 by 500",
          code: `assert.equal(largestPond(new Array(500).fill("~".repeat(500))), 250_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "the-fewest-steps",
    title: "The fewest steps",
    steps: [
      {
        text: "How many stops is it from home to the zoo? We keep the number of steps for every place. Home is 0. The queue has the places that we still have to go on from.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
console.log(steps)`,
        focus: [9, 10],
        seconds: 11,
      },
      {
        text: "Every new place is one step further than the place we came from. `steps` is also our `seen`: a place that's in it already has its answer.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  const count = steps.get(place) ?? 0
  for (const next of lines[place]) {
    if (steps.has(next)) continue
    steps.set(next, count + 1)
    queue.push(next)
  }
}
console.log(steps)`,
        focus: [11, 12, 13, 14, 15, 16, 17, 18],
        seconds: 11,
      },
      {
        text: "Why is that the fewest? The queue first has everything at 1 step, then everything at 2, and so on. So the first time you see a place, there can't be a shorter way.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  const count = steps.get(place) ?? 0
  for (const next of lines[place]) {
    if (steps.has(next)) continue
    steps.set(next, count + 1)
    queue.push(next)
  }
}
console.log(steps)`,
        focus: [11, 16],
        seconds: 13,
      },
      {
        text: "Depth-first doesn't promise that. It could go to the zoo by way of the park, the lake and the school. That's 4 steps instead of 2. So for the fewest steps, always use a queue: breadth-first search.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  const count = steps.get(place) ?? 0
  for (const next of lines[place]) {
    if (steps.has(next)) continue
    steps.set(next, count + 1)
    queue.push(next)
  }
}
console.log(steps.get("zoo"))`,
        focus: [19],
        seconds: 13,
      },
      {
        text: "Set the number when you put a place in the queue, not when it has its turn. Otherwise the park and the school would both add the lake, and you do the work twice.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  const count = steps.get(place) ?? 0
  for (const next of lines[place]) {
    if (steps.has(next)) continue
    steps.set(next, count + 1)
    queue.push(next)
  }
}
console.log(steps.get("zoo"))`,
        focus: [15],
        seconds: 12,
      },
      {
        text: "A place that isn't in `steps` at the end can't be reached. For the airport, we return -1.",
        code: `const lines: Record<string, string[]> = {
  home: ["park", "school"],
  park: ["home", "lake"],
  school: ["home", "lake", "zoo"],
  lake: ["park", "school"],
  zoo: ["school"],
}

const steps = new Map([["home", 0]])
const queue = ["home"]
for (const place of queue) {
  const count = steps.get(place) ?? 0
  for (const next of lines[place]) {
    if (steps.has(next)) continue
    steps.set(next, count + 1)
    queue.push(next)
  }
}
console.log(steps.get("airport") ?? -1)`,
        focus: [19],
        seconds: 9,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "out-of-the-maze",
    title: "Out of the maze",
    assignment:
      "Write `fewestSteps`. It gets a maze, and returns the fewest steps from `S` to `E`. You can go right, down, left and up, but not through a wall, `#`.\n\n```\nS.#E\n.#..\n....\n```\n\nHere it's 7 steps.\n\n- If you can't get to the exit, return -1.\n- There's always exactly one `S` and one `E`.\n- The maze can be 400 by 400.",
    starter: `function fewestSteps(maze: string[]): number {
  throw new Error("todo")
}

console.log(fewestSteps(["S.#E", ".#..", "...."]))
`,
    solution: `function fewestSteps(maze: string[]): number {
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const startRow = maze.findIndex((line) => line.includes("S"))
  const startCol = maze[startRow].indexOf("S")

  const queue = [[startRow, startCol, 0]]
  const seen = new Set([startRow + "," + startCol])
  for (const [row, col, steps] of queue) {
    if (maze[row][col] === "E") return steps
    for (const [down, right] of moves) {
      const [r, c] = [row + down, col + right]
      const key = r + "," + c
      const square = maze[r]?.[c]
      if (!square || square === "#" || seen.has(key)) continue
      seen.add(key)
      queue.push([r, c, steps + 1])
    }
  }
  return -1
}

console.log(fewestSteps(["S.#E", ".#..", "...."]))
`,
    checks: {
      tests: [
        {
          label: "Finds the way out",
          code: `assert.equal(fewestSteps(["S.#E", ".#..", "...."]), 7)
assert.equal(fewestSteps(["SE"]), 1)`,
        },
        {
          label: "Takes the shortest of several ways",
          code: `assert.equal(fewestSteps([".....", ".###.", "S...E", ".###.", "....."]), 4)
assert.equal(fewestSteps(["E....", ".###.", ".#S..", ".###.", "....."]), 8)`,
        },
        {
          label: "Returns -1 if there is no way",
          code: `assert.equal(fewestSteps(["S#E"]), -1)
assert.equal(fewestSteps(["S.#", ".#.", "#.E"]), -1)`,
        },
        {
          label: "Works for a maze of 400 by 400",
          code: `const maze = new Array(400).fill(".".repeat(400))
maze[0] = "S" + ".".repeat(399)
maze[399] = ".".repeat(399) + "E"
assert.equal(fewestSteps(maze), 798)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "the-nearest-tap",
    title: "The nearest tap",
    assignment:
      "You have to water a garden. `T` is a tap, `.` is a flower bed, and `#` is a hedge that you can't walk through. Write `distances`. For every square, it returns how many steps it is to the nearest tap.\n\n```\nT..        0  1  2\n.#.   →    1 -1  3\n...        2  3  4\n```\n\n- You can go right, down, left and up.\n- A tap itself is 0.\n- A hedge is -1, and so is a bed from which you can't get to any tap.\n- There can be many taps, or none. The garden can be 400 by 400, so searching again for every square takes too long.",
    starter: `function distances(garden: string[]): number[][] {
  throw new Error("todo")
}

console.log(distances(["T..", ".#.", "..."]))
`,
    solution: `function distances(garden: string[]): number[][] {
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const steps = garden.map((line) => [...line].map(() => -1))

  // Start at all the taps at the same time.
  const queue: [number, number][] = []
  garden.forEach((line, row) => {
    for (let col = 0; col < line.length; col++) {
      if (line[col] !== "T") continue
      steps[row][col] = 0
      queue.push([row, col])
    }
  })

  for (const [row, col] of queue) {
    for (const [down, right] of moves) {
      const [r, c] = [row + down, col + right]
      if (garden[r]?.[c] !== "." || steps[r][c] !== -1) continue
      steps[r][c] = steps[row][col] + 1
      queue.push([r, c])
    }
  }
  return steps
}

console.log(distances(["T..", ".#.", "..."]))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.deepEqual(distances(["T..", ".#.", "..."]), [
  [0, 1, 2],
  [1, -1, 3],
  [2, 3, 4],
])`,
        },
        {
          label: "Picks the nearest of several taps",
          code: `assert.deepEqual(distances(["T.....T"]), [[0, 1, 2, 3, 2, 1, 0]])
assert.deepEqual(distances(["T...", "....", "..T."]), [
  [0, 1, 2, 3],
  [1, 2, 1, 2],
  [2, 1, 0, 1],
])`,
        },
        {
          label: "Gives -1 if you can't get to a tap",
          code: `assert.deepEqual(distances(["T.#."]), [[0, 1, -1, -1]])
assert.deepEqual(distances(["..", ".#"]), [
  [-1, -1],
  [-1, -1],
])`,
        },
        {
          label: "Is fast for a garden of 400 by 400",
          code: `const garden = new Array(400).fill(".".repeat(400))
garden[0] = "TT" + ".".repeat(398)
const steps = distances(garden)
assert.equal(steps[399][399], 797)
assert.equal(steps[0][399], 398)
assert.equal(steps[399][0], 399)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "going-in-circles",
    title: "Going in circles",
    steps: [
      {
        text: "Files that import each other in a circle can give trouble. Can we find that with `seen`? This says true, but there is no circle. `menu` and `user` both import `icon`, and that's fine.",
        code: `const imports: Record<string, string[]> = {
  app: ["menu", "user"],
  menu: ["icon"],
  user: ["icon"],
  icon: [],
}

const seen = new Set<string>()

function hasLoop(file: string): boolean {
  if (seen.has(file)) return true
  seen.add(file)
  return imports[file].some((next) => hasLoop(next))
}

console.log(hasLoop("app"))`,
        focus: [10, 11, 12, 13],
        seconds: 13,
      },
      {
        text: "So we need to know more. A file is `busy` while we're still looking at what it imports, and `done` after that. When `user` gets to `icon`, that's already done. So there's nothing wrong.",
        code: `const imports: Record<string, string[]> = {
  app: ["menu", "user"],
  menu: ["icon"],
  user: ["icon"],
  icon: [],
}

const state = new Map<string, "busy" | "done">()

function hasLoop(file: string): boolean {
  if (state.get(file) === "busy") return true
  if (state.get(file) === "done") return false
  state.set(file, "busy")
  const found = imports[file].some((next) => hasLoop(next))
  state.set(file, "done")
  return found
}

console.log(hasLoop("app"))`,
        focus: [8, 11, 12, 13, 14, 15, 16],
        seconds: 13,
      },
      {
        text: "The busy files are exactly the way from the start to where you are now. If you come across one of those, you've walked back into your own path. That's a circle, which is called a cycle.",
        code: `const imports: Record<string, string[]> = {
  app: ["menu", "user"],
  menu: ["icon"],
  user: ["icon"],
  icon: [],
}

const state = new Map<string, "busy" | "done">()

function hasLoop(file: string): boolean {
  if (state.get(file) === "busy") return true
  if (state.get(file) === "done") return false
  state.set(file, "busy")
  const found = imports[file].some((next) => hasLoop(next))
  state.set(file, "done")
  return found
}

console.log(hasLoop("app"))`,
        focus: [11],
        seconds: 11,
      },
      {
        text: "Now `icon` imports `app`. When we get there, `app` is still busy, so this prints true.",
        code: `const imports: Record<string, string[]> = {
  app: ["menu", "user"],
  menu: ["icon"],
  user: ["icon"],
  icon: ["app"],
}

const state = new Map<string, "busy" | "done">()

function hasLoop(file: string): boolean {
  if (state.get(file) === "busy") return true
  if (state.get(file) === "done") return false
  state.set(file, "busy")
  const found = imports[file].some((next) => hasLoop(next))
  state.set(file, "done")
  return found
}

console.log(hasLoop("app"))`,
        focus: [5, 11],
        seconds: 9,
      },
      {
        text: "This is for links that go one way. If they go both ways, you'd walk right back to where you came from, and that's not a cycle. So there you skip that one, and any other node you've seen means a cycle.",
        code: `const imports: Record<string, string[]> = {
  app: ["menu", "user"],
  menu: ["icon"],
  user: ["icon"],
  icon: ["app"],
}

const state = new Map<string, "busy" | "done">()

function hasLoop(file: string): boolean {
  if (state.get(file) === "busy") return true
  if (state.get(file) === "done") return false
  state.set(file, "busy")
  const found = imports[file].some((next) => hasLoop(next))
  state.set(file, "done")
  return found
}

console.log(hasLoop("app"))`,
        focus: [14],
        seconds: 13,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "who-imports-who",
    title: "Who imports who?",
    assignment:
      '"There\'s a circle in your imports" is not very helpful. Which files are in it? Write `findLoop`, which returns them, in the order in which they import each other.\n\n```ts\nfindLoop({\n  app: ["menu"],\n  menu: ["button"],\n  button: ["icon", "menu"],\n  icon: [],\n})\n```\n\nThis returns `["menu", "button"]`: `menu` imports `button`, and `button` imports `menu` again. `app` isn\'t in the circle, so it\'s not in the answer.\n\n- You can start with any file of the circle, so `["button", "menu"]` is good too.\n- Every file is in the answer only once. The last one imports the first one.\n- A file can also import itself.\n- If there\'s no circle, return `null`. If there are more, return one of them.\n- There isn\'t always one file that leads to all the others.\n- There can be very many ways to get to a file. So don\'t go through what it imports again for each of them.',
    starter: `function findLoop(imports: Record<string, string[]>): string[] | null {
  throw new Error("todo")
}

const imports = {
  app: ["menu"],
  menu: ["button"],
  button: ["icon", "menu"],
  icon: [],
}
console.log(findLoop(imports))
`,
    solution: `function findLoop(imports: Record<string, string[]>): string[] | null {
  const path: string[] = []
  const done = new Set<string>()

  function search(file: string): string[] | null {
    if (done.has(file)) return null
    const start = path.indexOf(file)
    if (start >= 0) return path.slice(start)

    path.push(file)
    for (const next of imports[file]) {
      const loop = search(next)
      if (loop) return loop
    }
    path.pop()
    done.add(file)
    return null
  }

  for (const file of Object.keys(imports)) {
    const loop = search(file)
    if (loop) return loop
  }
  return null
}

const imports = {
  app: ["menu"],
  menu: ["button"],
  button: ["icon", "menu"],
  icon: [],
}
console.log(findLoop(imports))
`,
    checks: {
      tests: [
        {
          label: "Returns only the files in the circle",
          code: `const loop = findLoop(imports)
assert.deepEqual(loop?.toSorted(), ["button", "menu"])`,
        },
        {
          label: "Puts them in the right order",
          code: `const files: Record<string, string[]> = {
  a: ["x", "b"],
  b: ["x", "d"],
  c: ["b", "x"],
  d: ["x", "e"],
  e: ["c"],
  x: [],
}
const loop = findLoop(files) ?? []
assert.deepEqual(loop.toSorted(), ["b", "c", "d", "e"])
loop.forEach((file, index) => {
  const next = loop[(index + 1) % loop.length]
  assert(files[file].includes(next), file + " doesn't import " + next)
})`,
        },
        {
          label: "Finds a circle that the first file doesn't lead to",
          code: `assert.deepEqual(findLoop({ a: [], b: ["a"], c: ["c", "a"] }), ["c"])`,
        },
        {
          label: "Returns null if there is none",
          code: `assert.equal(findLoop({ a: ["b", "c"], b: ["d"], c: ["d"], d: [] }), null)
assert.equal(findLoop({}), null)`,
        },
        {
          label: "Is fast if there are many ways to a file",
          code: `const files: Record<string, string[]> = { end: [] }
for (let index = 0; index < 60; index++) {
  const next = index === 59 ? "end" : "top" + (index + 1)
  files["top" + index] = ["left" + index, "right" + index]
  files["left" + index] = [next]
  files["right" + index] = [next]
}
assert.equal(findLoop(files), null)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "first-things-first",
    title: "First things first",
    steps: [
      {
        text: "You're making a pizza. An arrow means: this has to be done before that. You can't bake before you've made the dough and heated the oven. In which order can you do everything?",
        code: `const next: Record<string, string[]> = {
  dough: ["bake"],
  oven: ["bake"],
  bake: ["eat"],
  eat: [],
}

console.log(Object.keys(next).length, "tasks")`,
        focus: [1, 2, 3, 4, 5, 6],
        seconds: 11,
      },
      {
        text: "For every task, we count how many others it's still waiting for. Those are the arrows that point to it. `bake` waits for 2, and `eat` for 1.",
        code: `const next: Record<string, string[]> = {
  dough: ["bake"],
  oven: ["bake"],
  bake: ["eat"],
  eat: [],
}

const waits: Record<string, number> = {}
for (const task in next) waits[task] = 0
for (const task of Object.values(next).flat()) waits[task]++
console.log(waits)`,
        focus: [8, 9, 10, 11],
        seconds: 11,
      },
      {
        text: "A task that waits for nothing can be done right away. That's where we start: with the dough and the oven.",
        code: `const next: Record<string, string[]> = {
  dough: ["bake"],
  oven: ["bake"],
  bake: ["eat"],
  eat: [],
}

const waits: Record<string, number> = {}
for (const task in next) waits[task] = 0
for (const task of Object.values(next).flat()) waits[task]++
const order = Object.keys(next).filter((task) => !waits[task])
console.log(order)`,
        focus: [11, 12],
        seconds: 9,
      },
      {
        text: "When a task is done, everything after it waits for one less. If that gets to 0, the task is ready too, so we add it. This order is called a topological sort.",
        code: `const next: Record<string, string[]> = {
  dough: ["bake"],
  oven: ["bake"],
  bake: ["eat"],
  eat: [],
}

const waits: Record<string, number> = {}
for (const task in next) waits[task] = 0
for (const task of Object.values(next).flat()) waits[task]++
const order = Object.keys(next).filter((task) => !waits[task])
for (const task of order) {
  for (const after of next[task]) {
    waits[after]--
    if (waits[after] === 0) order.push(after)
  }
}
console.log(order)`,
        focus: [12, 13, 14, 15, 16, 17],
        seconds: 13,
      },
      {
        text: "What if you can only make dough after you've eaten? Then the dough, baking and eating wait for each other forever. Only the oven is left in the order. So if a task is missing, there's a cycle.",
        code: `const next: Record<string, string[]> = {
  dough: ["bake"],
  oven: ["bake"],
  bake: ["eat"],
  eat: ["dough"],
}

const waits: Record<string, number> = {}
for (const task in next) waits[task] = 0
for (const task of Object.values(next).flat()) waits[task]++
const order = Object.keys(next).filter((task) => !waits[task])
for (const task of order) {
  for (const after of next[task]) {
    waits[after]--
    if (waits[after] === 0) order.push(after)
  }
}
console.log(order)`,
        focus: [5, 18],
        seconds: 14,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "as-soon-as-possible",
    title: "As soon as possible",
    assignment:
      "You want to finish your studies as fast as you can. Write `semesters`. It gets the number of courses, numbered from 0, and a list of rules. The rule `[3, 1]` means that you can only do course 3 in a semester **after** the one with course 1.\n\nYou can do as many courses in one semester as you like. Return how many semesters you need.\n\n```ts\nsemesters(4, [[1, 0], [2, 1], [3, 0]])\n```\n\nThis returns 3: first course 0, then 1 and 3, then 2.\n\n- If it's impossible, because courses wait for each other, return -1.\n- Without courses you need 0 semesters.\n- There can be 100,000 courses.",
    starter: `function semesters(courses: number, rules: [number, number][]): number {
  throw new Error("todo")
}

console.log(semesters(4, [[1, 0], [2, 1], [3, 0]]))
`,
    solution: `function semesters(courses: number, rules: [number, number][]): number {
  const next: number[][] = Array.from({ length: courses }, () => [])
  const waits: number[] = new Array(courses).fill(0)
  for (const [course, first] of rules) {
    next[first].push(course)
    waits[course]++
  }

  let ready: number[] = []
  waits.forEach((count, course) => {
    if (count === 0) ready.push(course)
  })

  let done = 0
  let count = 0
  while (ready.length > 0) {
    count++
    done += ready.length
    const later: number[] = []
    for (const course of ready) {
      for (const after of next[course]) {
        waits[after]--
        if (waits[after] === 0) later.push(after)
      }
    }
    ready = later
  }
  return done === courses ? count : -1
}

console.log(semesters(4, [[1, 0], [2, 1], [3, 0]]))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.equal(semesters(4, [[1, 0], [2, 1], [3, 0]]), 3)`,
        },
        {
          label: "Does as much as possible at the same time",
          code: `assert.equal(semesters(5, []), 1)
assert.equal(semesters(5, [[0, 4], [1, 4], [2, 4]]), 2)`,
        },
        {
          label: "Waits for the slowest course before it",
          code: `assert.equal(semesters(5, [[4, 0], [4, 3], [3, 2], [2, 1]]), 4)
assert.equal(semesters(4, [[3, 0], [1, 0], [2, 1], [3, 2]]), 4)`,
        },
        {
          label: "Returns -1 if it's impossible",
          code: `assert.equal(semesters(2, [[0, 1], [1, 0]]), -1)
assert.equal(semesters(4, [[1, 0], [2, 1], [3, 2], [2, 3]]), -1)
assert.equal(semesters(1, [[0, 0]]), -1)
assert.equal(semesters(0, []), 0)`,
        },
        {
          label: "Works for 100,000 courses in a row",
          code: `const rules = Array.from({ length: 99_999 }, (_, course): [number, number] => [course, course + 1])
assert.equal(semesters(100_000, rules), 100_000)`,
        },
      ],
    },
  },
  {
    kind: "lesson",
    slug: "two-colors",
    title: "Two colors",
    steps: [
      {
        text: "Can you give every node one of two colors, so that neighbors never have the same one? Give the first node color 0. Then you don't have a choice anymore: its neighbors have to be 1.",
        code: `const graph = [[1, 3], [0, 2], [1, 3], [2, 0]]

const colors = [0]
const queue = [0]
for (const next of graph[0]) {
  colors[next] = 1
  queue.push(next)
}
console.log(colors[1], colors[3])`,
        focus: [3, 4, 5, 6, 7],
        seconds: 11,
      },
      {
        text: "And their neighbors have to be 0 again. So we go through the whole graph, and every new node gets the opposite of the one we came from. These four nodes work out fine.",
        code: `const graph = [[1, 3], [0, 2], [1, 3], [2, 0]]

const colors = [0]
const queue = [0]
for (const node of queue) {
  for (const next of graph[node]) {
    if (colors[next] !== undefined) continue
    colors[next] = 1 - colors[node]
    queue.push(next)
  }
}
console.log(colors)`,
        focus: [5, 6, 7, 8, 9, 10, 12],
        seconds: 10,
      },
      {
        text: "If a neighbor already has a color, it has to be the other one. If it's the same, it goes wrong. We never had a choice, so then there's no way to do it at all.",
        code: `const graph = [[1, 3], [0, 2], [1, 3], [2, 0]]

const colors = [0]
const queue = [0]
let possible = true
for (const node of queue) {
  for (const next of graph[node]) {
    if (colors[next] === colors[node]) possible = false
    if (colors[next] !== undefined) continue
    colors[next] = 1 - colors[node]
    queue.push(next)
  }
}
console.log(possible)`,
        focus: [5, 8, 14],
        seconds: 11,
      },
      {
        text: "With three nodes that are all neighbors, it's impossible. The same goes for every circle with an odd number of nodes: 0, 1, 0, and then the last one is next to a 0 and a 1.",
        code: `const graph = [[1, 2], [0, 2], [0, 1]]

const colors = [0]
const queue = [0]
let possible = true
for (const node of queue) {
  for (const next of graph[node]) {
    if (colors[next] === colors[node]) possible = false
    if (colors[next] !== undefined) continue
    colors[next] = 1 - colors[node]
    queue.push(next)
  }
}
console.log(possible)`,
        focus: [1],
        seconds: 10,
      },
      {
        text: "If it does work, the graph is called bipartite. You use this to split things in two, like teams. If the graph has separate parts, start again in each part that has no color yet.",
        code: `const graph = [[1, 2], [0, 2], [0, 1]]

const colors = [0]
const queue = [0]
let possible = true
for (const node of queue) {
  for (const next of graph[node]) {
    if (colors[next] === colors[node]) possible = false
    if (colors[next] !== undefined) continue
    colors[next] = 1 - colors[node]
    queue.push(next)
  }
}
console.log(possible)`,
        focus: [10],
        seconds: 12,
      },
    ],
  },
  {
    kind: "challenge",
    slug: "the-small-bus",
    title: "The small bus",
    assignment:
      "A school goes on a trip with a large and a small bus. Some children always fight, so they can't be on the same bus. The small one costs money per child, so there should be as few as possible in it. Write `smallBus`.\n\nIt gets the number of children, numbered from 0, and the pairs that fight. It returns the lowest number of children that you can put in the small bus, or -1 if it's impossible.\n\n```ts\nsmallBus(6, [[0, 1], [0, 2], [3, 4]])\n```\n\nThis returns 2: child 0 in the small bus, and 3 or 4. The others go in the large one.\n\n- There's enough room in both buses.\n- There can be 100,000 children.",
    starter: `function smallBus(children: number, fights: [number, number][]): number {
  throw new Error("todo")
}

console.log(smallBus(6, [[0, 1], [0, 2], [3, 4]]))
`,
    solution: `function smallBus(children: number, fights: [number, number][]): number {
  const graph: number[][] = Array.from({ length: children }, () => [])
  for (const [a, b] of fights) {
    graph[a].push(b)
    graph[b].push(a)
  }

  const colors: (0 | 1 | undefined)[] = new Array(children).fill(undefined)
  let small = 0
  for (let start = 0; start < children; start++) {
    if (colors[start] !== undefined) continue
    colors[start] = 0
    const queue = [start]
    const counts = [1, 0]
    for (const child of queue) {
      for (const other of graph[child]) {
        if (colors[other] === colors[child]) return -1
        if (colors[other] !== undefined) continue
        const color = colors[child] === 0 ? 1 : 0
        colors[other] = color
        counts[color]++
        queue.push(other)
      }
    }
    // Every separate part can be turned around on its own.
    small += Math.min(...counts)
  }
  return small
}

console.log(smallBus(6, [[0, 1], [0, 2], [3, 4]]))
`,
    checks: {
      tests: [
        {
          label: "Works for the example",
          code: `assert.equal(smallBus(6, [[0, 1], [0, 2], [3, 4]]), 2)`,
        },
        {
          label: "Chooses the best side for each separate part",
          code: `assert.equal(smallBus(8, [[0, 1], [0, 2], [0, 3], [4, 7], [5, 7], [6, 7]]), 2)
assert.equal(smallBus(5, [[0, 1], [1, 2], [2, 3], [3, 4]]), 2)`,
        },
        {
          label: "Leaves the small bus empty without fights",
          code: `assert.equal(smallBus(4, []), 0)
assert.equal(smallBus(0, []), 0)`,
        },
        {
          label: "Returns -1 if it's impossible",
          code: `assert.equal(smallBus(3, [[0, 1], [1, 2], [2, 0]]), -1)
assert.equal(smallBus(7, [[0, 1], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2]]), -1)`,
        },
        {
          label: "Works for 100,000 children in a row",
          code: `const fights = Array.from({ length: 99_999 }, (_, child): [number, number] => [child, child + 1])
assert.equal(smallBus(100_000, fights), 50_000)`,
        },
      ],
    },
  },
  {
    kind: "challenge",
    slug: "keys-and-doors",
    title: "Keys and doors",
    assignment:
      "The last one. This maze has doors, and keys that open them. Write `escape`, which returns the fewest steps from `S` to `E`, or -1 if you can't get there.\n\n- `#` is a wall, and `.` is free.\n- A small letter from `a` to `d` is a key. You pick it up when you step on it, and you keep it.\n- A capital letter from `A` to `D` is a door. You can only step on it if you have the key with the same letter. A key opens every door with that letter.\n- You can go right, down, left and up, and you can go back over squares where you've already been.\n\n```\na.S.A.E\n```\n\nHere it's 8 steps: 2 to the left for the key, and then 6 to the right.\n\nThere's always one `S` and one `E`. The maze can be 40 by 40, with all four kinds of keys in it. There can be more than one key with the same letter.\n\nBeing at the same square again is sometimes useful, and sometimes it isn't. Think about when.",
    starter: `function escape(maze: string[]): number {
  throw new Error("todo")
}

console.log(escape(["a.S.A.E"]))
`,
    solution: `function escape(maze: string[]): number {
  type Place = { row: number; col: number; keys: string; steps: number }
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  const startRow = maze.findIndex((line) => line.includes("S"))
  const startCol = maze[startRow].indexOf("S")

  const queue: Place[] = [{ row: startRow, col: startCol, keys: "", steps: 0 }]
  // The same square with other keys is another place to be.
  const seen = new Set([startRow + "," + startCol + ","])
  for (const { row, col, keys, steps } of queue) {
    if (maze[row][col] === "E") return steps
    for (const [down, right] of moves) {
      const [r, c] = [row + down, col + right]
      const square = maze[r]?.[c]
      if (!square || square === "#") continue
      const isDoor = "ABCD".includes(square)
      if (isDoor && !keys.includes(square.toLowerCase())) continue

      const isNewKey = "abcd".includes(square) && !keys.includes(square)
      // Sorted, so the order in which you found them doesn't matter.
      const own = isNewKey ? [...keys, square].sort().join("") : keys
      const key = r + "," + c + "," + own
      if (seen.has(key)) continue
      seen.add(key)
      queue.push({ row: r, col: c, keys: own, steps: steps + 1 })
    }
  }
  return -1
}

console.log(escape(["a.S.A.E"]))
`,
    checks: {
      tests: [
        {
          label: "Gets a key and comes back",
          code: `assert.equal(escape(["a.S.A.E"]), 8)
assert.equal(escape(["S#b", ".#.", "a.A", "#B#", "#E#"]), 11)`,
        },
        {
          label: "Doesn't get a key that it doesn't need",
          code: `assert.equal(escape(["a..S..E", "....A.."]), 3)
assert.equal(escape(["S.A.E", ".###.", "....."]), 8)
assert.equal(escape(["aS#..", ".A..E"]), 6)`,
        },
        {
          label: "Needs a key for a key",
          code: `assert.equal(escape(["bA.S.a", "#####.", "E.B..."]), 19)
assert.equal(escape(["a.S.A.E.", "######A.", "b.....#."]), 8)`,
        },
        {
          label: "Returns -1 if there is no way",
          code: `assert.equal(escape(["S.A.E"]), -1)
assert.equal(escape(["SA.a.E"]), -1)
assert.equal(escape(["bS#E"]), -1)`,
        },
        {
          label: "Works for a maze of 40 by 40",
          code: `const maze = new Array(40).fill(".".repeat(40))
maze[0] = "S" + ".".repeat(38) + "a"
maze[37] = "b" + ".".repeat(38) + "c"
maze[38] = "#".repeat(39) + "A"
maze[39] = "E" + "BCD" + ".".repeat(34) + "d."
assert.equal(escape(maze), 191)`,
        },
      ],
    },
  },
]
