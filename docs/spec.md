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
- **Roadmap:** the opened card moves to the left and stays there with the progress. The list of items with their status slides in next to it. Clicking one opens it in the lab, resuming if it was already started.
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

**How it works now:** The icon in the editor header, or ⌘↵ in the editor, runs the code. Using it again stops it. `/api/run` compiles and runs it on this Mac under `sandbox-exec`, so it only accepts requests from the app on this machine. Programs get 10 seconds, 512 MB and 64 KB of output. macOS has no hard memory limit, so memory is checked several times a second. Blood is pinned; Rust, Go and Node use the installed versions. DSA uses TypeScript, without type checking.

**The tutor:** `/api/chat` streams answers from Claude Opus 5.6 through the Vercel AI Gateway, with the key in `.env.local`. Set `TUTOR_MODEL` there to use another model. Its tools read the code in the editor and the last run, run that code, test programs of its own, and set the session title. It can't change the editor. For Blood, it gets the guide of the installed compiler.

**Storage:** code and chat are saved in the browser, one session per track for now. The icon in the lab header deletes the chat and starts a new session.

**Before hosting this:** replace `sandbox-exec` with containers or VMs, with one image and pinned toolchain per language. It is only good enough for running your own code.

## Phase 2: roadmaps

- One roadmap per language, plus one for data structures and algorithms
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
