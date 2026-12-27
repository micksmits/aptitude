import "server-only"

import { execFile } from "node:child_process"
import { access, realpath } from "node:fs/promises"
import { homedir } from "node:os"
import path from "node:path"
import { promisify } from "node:util"

import {
  getRustTests,
  parseRustTests,
  rustTestSuffix,
  type TestResult,
} from "@/lib/run/rust-tests"
import type { Language } from "@/lib/tracks"

const exec = promisify(execFile)

/** Shown to the learner as is, unlike other errors. */
export class RunError extends Error {}

type Step = {
  command: [string, ...string[]]
  toolchain: string
  env?: Record<string, string>
}

type Runner = {
  /** Files next to the learner's own. */
  files?: Record<string, string>
  /** Goes behind the learner's code. */
  suffix?: string
  compile?: Step
  run: Step
  /** Removes compiler output that isn't about the learner's code. */
  clean?: (output: string) => string
  parseTests?: (output: string, count: number) => TestResult[]
}

type Options = {
  work: string
  cache: string
  /** Runs these tests, instead of the program itself. */
  tests?: string[]
}

async function ask(name: string, command: string, args: string[]) {
  try {
    return (await exec(command, args)).stdout.trim()
  } catch {
    throw new RunError(`${name} isn't installed, or it doesn't work.`)
  }
}

/** Where to find Apple's linker. Asking xcrun inside the sandbox fails. */
async function linker() {
  const [clang, sdk] = await Promise.all([
    ask("The Xcode command line tools", "/usr/bin/xcrun", ["-f", "clang"]),
    ask("The Xcode command line tools", "/usr/bin/xcrun", ["--show-sdk-path"]),
  ])
  return {
    clang,
    env: { SDKROOT: sdk, PATH: `${path.dirname(clang)}:/usr/bin:/bin` },
  }
}

// Outside the project: Blood refuses a cache inside a Git checkout.
export const sandbox = path.join(homedir(), "Library/Caches/aptitude")

const BLOOD_VERSION = "0.0.25"
const bloodRoot = path.join(sandbox, `toolchains/blood-${BLOOD_VERSION}`)
export const bloodPath = path.join(bloodRoot, "blood")

export const runners: Record<Language, (options: Options) => Promise<Runner>> =
  {
    async rust({ work, tests }) {
      const [sysroot, { clang, env }] = await Promise.all([
        ask("Rust", "rustc", ["--print", "sysroot"]),
        linker(),
      ])
      return {
        ...(tests && {
          files: { "tests.rs": getRustTests(tests) },
          suffix: rustTestSuffix,
          parseTests: parseRustTests,
        }),
        compile: {
          command: [
            path.join(sysroot, "bin/rustc"),
            ...["--edition", "2024"],
            ...["-C", "debuginfo=0"],
            ...["-C", `linker=${clang}`],
            ...(tests ? ["--test"] : []),
            ...["-o", "main", "main.rs"],
          ],
          toolchain: sysroot,
          env,
        },
        run: { command: [path.join(work, "main")], toolchain: work },
      }
    },

    async go({ work, cache }) {
      const root = await realpath(
        /* turbopackIgnore: true */ await ask("Go", "go", ["env", "GOROOT"])
      )
      return {
        compile: {
          command: [
            path.join(root, "bin/go"),
            "build",
            "-o",
            "main",
            "main.go",
          ],
          toolchain: root,
          env: {
            GOCACHE: cache,
            GOPROXY: "off",
            GOTOOLCHAIN: "local",
            GOTELEMETRY: "off",
            CGO_ENABLED: "0",
          },
        },
        run: { command: [path.join(work, "main")], toolchain: work },
        clean: (output) => output.replace(/^# command-line-arguments\n/, ""),
      }
    },

    async blood({ work, cache }) {
      await access(/* turbopackIgnore: true */ bloodPath).catch(() => {
        throw new RunError("Blood isn't installed. Run: bun run setup:blood")
      })
      const { env } = await linker()
      return {
        files: {
          "package.blood":
            'Package {\n    name: "lab"\n    version: "0.1.0"\n    entry: "lab.main"\n}\n',
        },
        compile: {
          command: [
            bloodPath,
            ...["build", "--dev", "--no-color"],
            ...["lab.main", "-o", "main"],
          ],
          toolchain: bloodRoot,
          env: { ...env, BLOOD_CACHE_DIR: cache },
        },
        run: { command: [path.join(work, "main")], toolchain: work },
      }
    },

    async typescript() {
      // Node runs TypeScript by ignoring the types, so it doesn't check them.
      const node = await realpath(/* turbopackIgnore: true */ process.execPath)
      return {
        // Without this, Node searches the parent folders, which it can't read.
        files: { "package.json": '{ "type": "module" }\n' },
        run: {
          command: [node, "--max-old-space-size=384", "main.ts"],
          // Homebrew's Node loads libraries from other Homebrew folders.
          toolchain: node.startsWith("/opt/homebrew/")
            ? "/opt/homebrew"
            : path.dirname(path.dirname(node)),
        },
        // Node's own part of a stack trace, and its version.
        clean: (output) =>
          output
            .replace(/^ +at .*\(?node:.*\n/gm, "")
            .replace(/\n+Node\.js v[\d.]+\n$/, "\n"),
      }
    },
  }
