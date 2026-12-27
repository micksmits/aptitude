import { basics } from "@/lib/roadmaps/blood/basics"
import { closures } from "@/lib/roadmaps/blood/closures"
import { collections } from "@/lib/roadmaps/blood/collections"
import { contractsAndTesting } from "@/lib/roadmaps/blood/contracts-and-testing"
import { failures } from "@/lib/roadmaps/blood/failures"
import { functionsAndControlFlow } from "@/lib/roadmaps/blood/functions-and-control-flow"
import { ownership } from "@/lib/roadmaps/blood/ownership"
import { patternMatching } from "@/lib/roadmaps/blood/pattern-matching"
import { resourcesAndCleanup } from "@/lib/roadmaps/blood/resources-and-cleanup"
import { services } from "@/lib/roadmaps/blood/services"
import { structsAndEnums } from "@/lib/roadmaps/blood/structs-and-enums"
import { traitsAndGenerics } from "@/lib/roadmaps/blood/traits-and-generics"
import type { Topic } from "@/lib/roadmaps/types"

export const blood: Topic[] = [
  {
    slug: "basics",
    title: "Basics",
    summary: "Programs, variables, types, and printing",
    items: basics,
  },
  {
    slug: "functions-and-control-flow",
    title: "Functions and control flow",
    summary: "Functions, conditions, loops, and expressions",
    items: functionsAndControlFlow,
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
    summary: "Taking values apart with match and is",
    items: patternMatching,
  },
  {
    slug: "ownership",
    title: "Ownership",
    summary: "Borrowing, changing, and moving, without lifetimes",
    items: ownership,
  },
  {
    slug: "collections",
    title: "Collections",
    summary: "Vec, Map, Set, and text",
    items: collections,
  },
  {
    slug: "failures",
    title: "Failures",
    summary: "fails, fail, try, catch, and the question marks",
    items: failures,
  },
  {
    slug: "traits-and-generics",
    title: "Traits and generics",
    summary: "Code that works with many types",
    items: traitsAndGenerics,
  },
  {
    slug: "closures",
    title: "Closures",
    summary: "Passing behavior to a function",
    items: closures,
  },
  {
    slug: "services",
    title: "Services",
    summary: "What a function needs, and who provides it",
    items: services,
  },
  {
    slug: "resources-and-cleanup",
    title: "Resources and cleanup",
    summary: "Linear types, defer, and errdefer",
    items: resourcesAndCleanup,
  },
  {
    slug: "contracts-and-testing",
    title: "Contracts and testing",
    summary: "requires, ensures, limited types, and tests",
    items: contractsAndTesting,
  },
]
