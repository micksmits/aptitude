/**
 * Compiles and runs code for the app, in a container without network. It only
 * listens on a socket that the app's container shares.
 */
import { chmod, rm } from "node:fs/promises"
import { createServer } from "node:http"

import { z } from "zod"

import { execute } from "@/lib/run/execute"
import { readBloodGuide, RunError } from "@/lib/run/languages"
import { languages, type Language } from "@/lib/tracks"

const runSchema = z.object({
  language: z.enum(Object.keys(languages) as [Language, ...Language[]]),
  code: z.string(),
  tests: z.array(z.string()).optional(),
})
const guideSchema = z.object({ topic: z.string().regex(/^[a-z]+$/) })

// Each language has one folder, so its runs wait for each other.
const queue = new Map<Language, Promise<unknown>>()

function enqueue(
  { language, code, tests }: z.infer<typeof runSchema>,
  signal: AbortSignal
) {
  const previous = queue.get(language) ?? Promise.resolve()
  const run = previous.then(() => execute(language, code, signal, tests))
  queue.set(
    language,
    run.catch(() => {})
  )
  return run
}

const server = createServer(async (request, response) => {
  const controller = new AbortController()
  response.on("close", () => controller.abort())
  try {
    let body = ""
    request.setEncoding("utf8")
    for await (const chunk of request) body += chunk
    if (request.url === "/run") {
      const run = await enqueue(
        runSchema.parse(JSON.parse(body)),
        controller.signal
      )
      response.end(JSON.stringify(run))
    } else if (request.url === "/guide") {
      const { topic } = guideSchema.parse(JSON.parse(body))
      response.end(await readBloodGuide(topic))
    } else {
      response.writeHead(404).end()
    }
  } catch (error) {
    if (!(error instanceof RunError)) console.error(error)
    response
      .writeHead(error instanceof RunError ? 409 : 500)
      .end(error instanceof Error ? error.message : "Unknown error")
  }
})

const socketPath = process.env.RUNNER_SOCKET
if (!socketPath) throw new Error("RUNNER_SOCKET is missing.")
await rm(socketPath, { force: true })
server.listen(socketPath, async () => {
  // The folder decides who can reach it. See the Dockerfile.
  await chmod(socketPath, 0o666)
  console.log("Ready to run code")

  // The first run of a compiler is slow, so that happens before you need it.
  const { signal } = new AbortController()
  for (const language of Object.keys(languages) as Language[]) {
    const code = languages[language].starter
    for (const tests of [undefined, [""]]) {
      const { status, durationMs, output } = await enqueue(
        { language, code, tests },
        signal
      )
      console.log(`${language}: ${status} in ${durationMs} ms`)
      if (status !== "success") console.log(output)
    }
  }
})

process.on("SIGTERM", () => process.exit(0))
