import { arraysAndStrings } from "@/lib/roadmaps/dsa/arrays-and-strings"
import { backtracking } from "@/lib/roadmaps/dsa/backtracking"
import { bigO } from "@/lib/roadmaps/dsa/big-o"
import { binarySearch } from "@/lib/roadmaps/dsa/binary-search"
import { dynamicProgramming } from "@/lib/roadmaps/dsa/dynamic-programming"
import { graphs } from "@/lib/roadmaps/dsa/graphs"
import { greedyAndIntervals } from "@/lib/roadmaps/dsa/greedy-and-intervals"
import { hashMaps } from "@/lib/roadmaps/dsa/hash-maps"
import { heaps } from "@/lib/roadmaps/dsa/heaps"
import { linkedLists } from "@/lib/roadmaps/dsa/linked-lists"
import { recursion } from "@/lib/roadmaps/dsa/recursion"
import { shortestPathsAndUnionFind } from "@/lib/roadmaps/dsa/shortest-paths-and-union-find"
import { sorting } from "@/lib/roadmaps/dsa/sorting"
import { stacksAndQueues } from "@/lib/roadmaps/dsa/stacks-and-queues"
import { trees } from "@/lib/roadmaps/dsa/trees"
import { tries } from "@/lib/roadmaps/dsa/tries"
import type { Topic } from "@/lib/roadmaps/types"

export const dsa: Topic[] = [
  {
    slug: "big-o",
    title: "Big O",
    summary: "How the work grows when the input does",
    items: bigO,
  },
  {
    slug: "arrays-and-strings",
    title: "Arrays and strings",
    summary: "Two pointers, sliding windows, and prefix sums",
    items: arraysAndStrings,
  },
  {
    slug: "hash-maps",
    title: "Hash maps",
    summary: "Finding things right away, and how that works inside",
    items: hashMaps,
  },
  {
    slug: "linked-lists",
    title: "Linked lists",
    summary: "Values that point to the next one",
    items: linkedLists,
  },
  {
    slug: "stacks-and-queues",
    title: "Stacks and queues",
    summary: "Last in first out, and first in first out",
    items: stacksAndQueues,
  },
  {
    slug: "recursion",
    title: "Recursion",
    summary: "Functions that solve a smaller version of the problem",
    items: recursion,
  },
  {
    slug: "sorting",
    title: "Sorting",
    summary: "From simple to fast, and when to use what",
    items: sorting,
  },
  {
    slug: "binary-search",
    title: "Binary search",
    summary: "Halving what is left until you find it",
    items: binarySearch,
  },
  {
    slug: "trees",
    title: "Trees",
    summary: "Walking through, searching, and balancing",
    items: trees,
  },
  {
    slug: "heaps",
    title: "Heaps",
    summary: "Always having the smallest one ready",
    items: heaps,
  },
  {
    slug: "graphs",
    title: "Graphs",
    summary: "Networks, searching them, and putting them in order",
    items: graphs,
  },
  {
    slug: "shortest-paths-and-union-find",
    title: "Shortest paths and union-find",
    summary: "Weighted networks, and what belongs together",
    items: shortestPathsAndUnionFind,
  },
  {
    slug: "backtracking",
    title: "Backtracking",
    summary: "Trying everything, and turning back in time",
    items: backtracking,
  },
  {
    slug: "greedy-and-intervals",
    title: "Greedy and intervals",
    summary: "When the best choice now is the best choice overall",
    items: greedyAndIntervals,
  },
  {
    slug: "dynamic-programming",
    title: "Dynamic programming",
    summary: "Solving each smaller problem only once",
    items: dynamicProgramming,
  },
  {
    slug: "tries",
    title: "Tries",
    summary: "Searching words letter by letter",
    items: tries,
  },
]
