# Aptitude: spec

A personal Codecademy: an AI tutor, a code editor and a sandbox in one app.

**Learner:** one developer who knows basic PHP, JS and TS.
**Goal:** learn the fundamentals of Rust, Go and Blood, plus data structures and algorithms.

## Core concepts

- **Roadmap:** ordered topics for one track: Rust, Go, Blood, or data structures and algorithms (DSA).
- **Lab:** where a topic opens. A topic is made of lessons and challenges, and each has its own interface.
- **Lesson:** explains something with an animation, in one or more steps. Not interactive.
- **Challenge:** the editor, output and tutor chat.
- **Session:** one lesson or problem in the lab, with its own chat, code and run history.
- **Assessment:** a test that gets harder as it goes, then places the learner on a roadmap.

## UI

Keep it super simple: three pages, no navbar.

- **Home:** the roadmaps with progress, as tall cards in a single row that scrolls sideways. Clicking one opens it.
- **Roadmap:** the opened card moves to the left and stays there with the progress. The list of topics slides in next to it. Each is one row that starts collapsed, with how many parts are done. Clicking it shows its lessons and challenges with their status. Those can't be picked: a topic has one button, which starts at the first one, or continues at the first that isn't done. That button floods the page with the liquid of the track (`components/liquid/flood.ts`), with the name of the topic in it when you start one, and drains once the next page is there.
- **Roadmap card:** has the name of the track and how much of the whole roadmap is done, where every topic counts the same. It fills with a liquid as you progress: lava for Rust, elvish light for Go, blood for Blood and liquid metal for DSA. The liquid is a simulation (`components/liquid/`). While developing, `/roadmap/rust?fill=60` previews a level.
- **Challenge:** a 50/50 split. Editor on the left with output below it, chat on the right. The only button is a run/stop icon in the editor header.
- **Lesson:** a large code block in the middle of the page with the explanation above it. The code changes with each step. Buttons to go back, forward and restart; the border of the forward button fills up until the next step starts by itself. Autoplay can be turned off, and the browser remembers that. Between a lesson and a challenge, the code shrinks into the editor and grows back out of it.
- **Lab header:** a back button to the roadmap and the session title. The tutor names the session once the topic is clear, and updates the title when the subject changes, not on every message.

The tutor gives hints before answers when it poses a problem.

## Phase 1: the frame

- Editor with syntax highlighting for Rust, Go and Blood
- Run code in a sandbox and show output, compiler errors and test results
- Streaming tutor chat that can see the current code and the latest run
- Start or resume a session from a roadmap item
- Home, roadmap and lab pages

**Sandbox requirements:** code runs isolated, never in the app process. No network, and limits on time, memory and output.

**How it works now:** The icon in the editor header, or ⌘↵ in the editor, runs the code. Using it again stops it. `/api/run` compiles and runs it, and only accepts requests from the app on this machine. Programs get 10 seconds, 512 MB and 64 KB of output. Memory is checked several times a second. Blood is pinned. DSA uses TypeScript, without type checking.

- **While developing,** code runs on the Mac itself under `sandbox-exec`, with the installed versions of Rust, Go and Node.
- **In the container,** it runs in a second container (`runner/server.ts`) that has no network, no keys and no saved progress. The app reaches it through a socket. Every language has one user for its compiler and one for the programs.

**Deploying:** `bun run deploy` builds the app and runs it in Colima at https://aptitude.localhost, next to `bullmq.localhost` and `prox.localhost`. It starts again by itself after a restart. The versions of the languages are in the `Dockerfile`.

**The tutor:** `/api/chat` streams answers from Claude Opus 5.6 through the Vercel AI Gateway, with the key in `.env.local`. Set `TUTOR_MODEL` there to use another model. With `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` there too, requests to that provider use your own key, so the API credits of a subscription pay for them. If that key fails, the gateway falls back to its own balance. Its tools read the code in the editor and the last run, run that code, test programs of its own, and set the session title. It can't change the editor. For Blood, it gets the guide of the installed compiler.

**Storage:** every lesson and challenge has its own session, with its code, chat and whether it's done. They are in a SQLite file on this Mac: `~/Library/Application Support/Aptitude/aptitude.db`, or the path in `APTITUDE_DB`. The container has its own, in the volume `aptitude_data`, so what you do while developing doesn't change it. The icon in the lab header deletes the chat.

**Before hosting this for others:** add a login, and give every run its own container or VM. Now runs share one, which is good enough for your own code.

## Phase 2: roadmaps

**How it works now:** the content is written by hand in `lib/roadmaps/`. How to write a topic is in `docs/content.md`. The assignment of a challenge is at the top of its chat. Running the code also runs the checks, and the challenge is done when they all pass. A lesson is done at its last step. After either, a button leads to the next one. Run `bun run check:content` after changing content: it runs every lesson step, starting code and solution. Give it a topic to check only that one, such as `go/errors`.

- Challenges in a topic get harder and harder: from fixing one line, to writing a function, to a last one that needs everything from the topic. They only use what came before, or explain it. How long a topic should be is still open; Basics is the one to figure it out with. In Basics, challenges give the learner a function to fill in, because writing functions comes in the next topic.
- One roadmap per language, plus one for data structures and algorithms. All four are written.
- Topics have prerequisites, and a status: not started, in progress or done
- Shared topics are taught by comparison. Memory management, for example, is garbage collection in Go, and ownership without a garbage collector in Rust and Blood.
- Explanations build on PHP, JS and TS where that helps

## Phase 3: assessment

- Questions get harder as answers hold up, and the tutor is unavailable
- An agent reviews correctness, idiom and reasoning, not only test results
- The result is a place on the roadmap, with strengths, gaps and next topics

## Risks

- **Blood is early pre-alpha** and breaks compatibility between releases. Pin a compiler version, and give the tutor that version's `blood guide` and skill files, because a model's own knowledge of Blood will be unreliable.
- **Generated challenges can be wrong.** Run a reference solution against the tests before showing the challenge.

## Open questions

1. How are past sessions reopened, without buttons?
2. Will this stay local, or be hosted later? It is local for now. Hosting changes the sandbox, storage and login.

## Not in scope for now

Multiple users, payments, social features, mobile editing.
