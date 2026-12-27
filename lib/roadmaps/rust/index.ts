import { basics } from "@/lib/roadmaps/rust/basics"
import { ownership } from "@/lib/roadmaps/rust/ownership"
import type { Topic } from "@/lib/roadmaps/types"

export const rust: Topic[] = [
  {
    slug: "basics",
    title: "Basics",
    summary: "Variables, types, and printing",
    items: basics,
  },
  {
    slug: "functions-and-control-flow",
    title: "Functions and control flow",
    summary: "Functions, conditions, loops, and expressions",
    items: [],
  },
  {
    slug: "ownership",
    title: "Ownership",
    summary: "Who a value belongs to, and when it moves",
    items: ownership,
  },
  {
    slug: "borrowing",
    title: "Borrowing",
    summary: "Using a value without taking it",
    items: [],
  },
  {
    slug: "structs-and-enums",
    title: "Structs and enums",
    summary: "Making your own types",
    items: [],
  },
  {
    slug: "pattern-matching",
    title: "Pattern matching",
    summary: "Taking values apart with match and if let",
    items: [],
  },
  {
    slug: "error-handling",
    title: "Error handling",
    summary: "Option, Result, and the question mark",
    items: [],
  },
  {
    slug: "collections",
    title: "Collections",
    summary: "Lists, maps, and texts",
    items: [],
  },
  {
    slug: "traits-and-generics",
    title: "Traits and generics",
    summary: "Code that works with many types",
    items: [],
  },
  {
    slug: "iterators-and-closures",
    title: "Iterators and closures",
    summary: "Working through data step by step",
    items: [],
  },
  {
    slug: "lifetimes",
    title: "Lifetimes",
    summary: "How long a borrow stays valid",
    items: [],
  },
  {
    slug: "smart-pointers",
    title: "Smart pointers",
    summary: "Box, Rc, and RefCell",
    items: [],
  },
  {
    slug: "concurrency",
    title: "Concurrency",
    summary: "Threads, channels, and shared data",
    items: [],
  },
]
