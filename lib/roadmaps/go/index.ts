import { basics } from "@/lib/roadmaps/go/basics"
import { closuresAndIterators } from "@/lib/roadmaps/go/closures-and-iterators"
import { concurrencyPatterns } from "@/lib/roadmaps/go/concurrency-patterns"
import { errors } from "@/lib/roadmaps/go/errors"
import { functionsAndControlFlow } from "@/lib/roadmaps/go/functions-and-control-flow"
import { generics } from "@/lib/roadmaps/go/generics"
import { goroutinesAndChannels } from "@/lib/roadmaps/go/goroutines-and-channels"
import { interfaces } from "@/lib/roadmaps/go/interfaces"
import { pointersAndMemory } from "@/lib/roadmaps/go/pointers-and-memory"
import { slicesAndMaps } from "@/lib/roadmaps/go/slices-and-maps"
import { structsAndMethods } from "@/lib/roadmaps/go/structs-and-methods"
import { textAndTheStandardLibrary } from "@/lib/roadmaps/go/text-and-the-standard-library"
import type { Topic } from "@/lib/roadmaps/types"

export const go: Topic[] = [
  {
    slug: "basics",
    title: "Basics",
    summary: "Programs, variables, types, and printing",
    items: basics,
  },
  {
    slug: "functions-and-control-flow",
    title: "Functions and control flow",
    summary: "Functions with several results, if, for, and switch",
    items: functionsAndControlFlow,
  },
  {
    slug: "slices-and-maps",
    title: "Slices and maps",
    summary: "Lists that share memory, and looking things up",
    items: slicesAndMaps,
  },
  {
    slug: "structs-and-methods",
    title: "Structs and methods",
    summary: "Making your own types, and giving them behavior",
    items: structsAndMethods,
  },
  {
    slug: "pointers-and-memory",
    title: "Pointers and memory",
    summary: "Copies, pointers, and the garbage collector",
    items: pointersAndMemory,
  },
  {
    slug: "interfaces",
    title: "Interfaces",
    summary: "Code that works with anything that fits",
    items: interfaces,
  },
  {
    slug: "errors",
    title: "Errors",
    summary: "Errors as values, wrapping them, defer, and panic",
    items: errors,
  },
  {
    slug: "text-and-the-standard-library",
    title: "Text and the standard library",
    summary: "Strings, runes, sorting, reading, and JSON",
    items: textAndTheStandardLibrary,
  },
  {
    slug: "generics",
    title: "Generics",
    summary: "One function or type for many types",
    items: generics,
  },
  {
    slug: "closures-and-iterators",
    title: "Closures and iterators",
    summary: "Functions as values, and your own range loops",
    items: closuresAndIterators,
  },
  {
    slug: "goroutines-and-channels",
    title: "Goroutines and channels",
    summary: "Doing things at the same time, and passing values around",
    items: goroutinesAndChannels,
  },
  {
    slug: "concurrency-patterns",
    title: "Concurrency patterns",
    summary: "Mutexes, select, context, and worker pools",
    items: concurrencyPatterns,
  },
]
