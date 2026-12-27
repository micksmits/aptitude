# Writing a topic

How to write the lessons and challenges in `lib/roadmaps/`. The best examples are `rust/basics.ts` and `rust/ownership.ts`. Read those first, and match their tone and size.

## The learner

One developer who knows basic PHP, JavaScript and TypeScript. They are new to the language, and to words like stack, heap and pointer. They go through a track in order, so a topic can build on the ones before it, but not on later ones. If you need something that comes later, explain it in a sentence in the assignment.

## A topic

- 12 to 18 parts: about 5 to 8 lessons and 7 to 11 challenges. A lesson is followed by one or two challenges that use it.
- Every challenge is a bit harder than the one before. Start with fixing a line or finding a mistake, then filling in or writing a function, then problems where you have to think about the approach. The last one needs almost everything from the topic, and takes a good learner real thinking.
- Vary the problems and the stories: small, concrete, everyday things. Don't repeat a problem from another topic in the same track.
- Teach what is special about this language or structure. Skip what any developer knows.
- Name the real terms, and explain them when they first appear.

## Style

- Plain, short sentences. Explain why, not only what. Compare with JavaScript, TypeScript or PHP where that really helps.
- No jokes that need explaining, no praise, no exclamation marks in explanations, no em dashes, no semicolons in sentences.
- Titles have 1 to 5 words, in sentence case.
- Never claim something about the code that you didn't check. Look at what it prints.

## Lessons

- 4 to 7 steps. Each has one idea, in 1 to 3 short sentences (`text`, at most about 220 characters), with code between backticks.
- `code` is the whole program at that point, at most about 20 lines and 62 characters wide. Steps build on each other with small changes, because the page animates the difference. Don't replace the whole program halfway.
- `focus` has the line numbers (from 1) that the text is about. Never an empty line.
- `seconds` is reading time: usually 6 to 12.
- `fails: true` is for code that shouldn't compile. The text then says that it doesn't compile, and why. All other code must run without errors, so no panics.

## Challenges

- `assignment` is Markdown. Say what to make, with an example of input and result, and the edge cases that the checks test. Nothing in the checks may come as a surprise. Give a hint about a function they need but can't know. Don't give the approach away.
- `starter` compiles where possible, with the function to write left open, and a `main` that shows how it's used, so running it prints something useful. If finding a compile error is the exercise, it doesn't compile.
- `solution` is idiomatic, simple code that only uses what the learner has seen, plus what the assignment explains.
- `checks.tests` call the learner's functions: 3 to 5 checks, with a label that says what works ("Keeps the order"). Cover the edge cases, and make sure that an obvious wrong solution fails. Use `checks.output` only if there is no function to call.
- Code that already passes at the start is not allowed.
- Use a deterministic check for anything with threads or time. No sleeps of more than a few milliseconds, no random values.

## Per language

- **Rust:** `starter` uses `todo!()`. Checks are bodies of `#[test]` functions that can use everything in the learner's file (`assert_eq!(got, expected)`).
- **Go:** use tabs. `starter` uses `panic("todo")` or returns a zero value. Unused variables and imports don't compile, so give the imports that the solution needs only if the starter uses them too, or say which package to import. Checks are bodies of `func Test(t *testing.T)`. They can use `expectEqual(t, got, want)` (compares deeply, so types have to match exactly), `expect(t, ok, "Message if not")`, and common packages such as `strings`, `slices`, `errors`, `sync` and `time` without importing them.
- **Blood:** one file with `namespace lab`. Blood is new, so what you remember is probably wrong: read `blood guide` (`list` shows the topics) and test everything. Checks are bodies of `test` blocks, which can use `assert got == expected` and `?`.
- **DSA:** TypeScript, run by Node without checking the types. Only syntax that can be erased, so no `enum` or parameter properties. `starter` uses `throw new Error("todo")`. Checks are bodies of async functions, and can use `assert.equal(got, expected)`, `assert.deepEqual` and `assert(ok, "Message if not")`, all strict. If speed is the point, check it with an input so large that the slow way takes far too long, or count the steps, with a generous limit.

## In the files

- Everything is a TypeScript template literal or string, so escape a backslash (`\\n`), a backtick, and `${`.
- A `slug` never changes after it's published, because progress is saved under it.
- Run `bunx prettier --write` on the file, and `bun run check:content <track>/<topic>`. Add `--print` to see what every step prints and how the starting code fails, and compare that with your texts.
