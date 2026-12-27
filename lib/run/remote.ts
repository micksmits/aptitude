import "server-only"

import { request } from "node:http"

import type { Run } from "@/lib/run/execute"
import { RunError } from "@/lib/run/languages"
import type { Language } from "@/lib/tracks"

/**
 * In the container, code runs in a second one that has no network. The only
 * way in is this socket. See runner/server.ts.
 */
const socketPath = process.env.RUNNER_SOCKET

export const hasRunner = socketPath !== undefined

function ask(path: string, body: unknown, signal?: AbortSignal) {
  return new Promise<string>((resolve, reject) => {
    const call = request({ socketPath, path, method: "POST" }, (response) => {
      let text = ""
      response.setEncoding("utf8")
      response.on("data", (chunk) => (text += chunk))
      response.on("error", reject)
      response.on("end", () =>
        response.statusCode === 200
          ? resolve(text)
          : reject(
              response.statusCode === 409
                ? new RunError(text)
                : new Error(`The runner failed: ${text}`)
            )
      )
    })
    call.on("error", (error) =>
      reject(
        signal?.aborted
          ? error
          : new RunError("The container that runs code isn't available.")
      )
    )
    signal?.addEventListener("abort", () => call.destroy())
    if (signal?.aborted) call.destroy()
    call.end(JSON.stringify(body))
  })
}

export async function executeRemotely(
  language: Language,
  code: string,
  signal: AbortSignal,
  tests?: string[]
): Promise<Run> {
  try {
    return JSON.parse(await ask("/run", { language, code, tests }, signal))
  } catch (error) {
    if (!signal.aborted) throw error
    return {
      status: "stopped",
      output: "",
      message: "Stopped.",
      durationMs: 0,
    }
  }
}

export function readGuideRemotely(topic: string) {
  return ask("/guide", { topic })
}
