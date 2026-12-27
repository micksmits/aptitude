import { basics } from "@/lib/roadmaps/rust/basics"
import { borrowing } from "@/lib/roadmaps/rust/borrowing"
import { collections } from "@/lib/roadmaps/rust/collections"
import { concurrency } from "@/lib/roadmaps/rust/concurrency"
import { errorHandling } from "@/lib/roadmaps/rust/error-handling"
import { functionsAndControlFlow } from "@/lib/roadmaps/rust/functions-and-control-flow"
import { iteratorsAndClosures } from "@/lib/roadmaps/rust/iterators-and-closures"
import { lifetimes } from "@/lib/roadmaps/rust/lifetimes"
import { ownership } from "@/lib/roadmaps/rust/ownership"
import { patternMatching } from "@/lib/roadmaps/rust/pattern-matching"
import { smartPointers } from "@/lib/roadmaps/rust/smart-pointers"
import { structsAndEnums } from "@/lib/roadmaps/rust/structs-and-enums"
import { traitsAndGenerics } from "@/lib/roadmaps/rust/traits-and-generics"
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
    items: functionsAndControlFlow,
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
    items: borrowing,
  },
  {
    slug: "structs-and-enums",
    title: "Structs and enums",
    summary: "Making your own types",
    items: structsAndEnums,
  },
  {
    slug: "pattern-matching",
    title: "Pattern matching",
    summary: "Taking values apart with match and if let",
    items: patternMatching,
  },
  {
    slug: "error-handling",
    title: "Error handling",
    summary: "Option, Result, and the question mark",
    items: errorHandling,
  },
  {
    slug: "collections",
    title: "Collections",
    summary: "Lists, maps, and texts",
    items: collections,
  },
  {
    slug: "traits-and-generics",
    title: "Traits and generics",
    summary: "Code that works with many types",
    items: traitsAndGenerics,
  },
  {
    slug: "iterators-and-closures",
    title: "Iterators and closures",
    summary: "Working through data step by step",
    items: iteratorsAndClosures,
  },
  {
    slug: "lifetimes",
    title: "Lifetimes",
    summary: "How long a borrow stays valid",
    items: lifetimes,
  },
  {
    slug: "smart-pointers",
    title: "Smart pointers",
    summary: "Box, Rc, and RefCell",
    items: smartPointers,
  },
  {
    slug: "concurrency",
    title: "Concurrency",
    summary: "Threads, channels, and shared data",
    items: concurrency,
  },
]
