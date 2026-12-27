import { isLocalRequest } from "@/lib/local-request"
import { RunError } from "@/lib/run/languages"
import { saveSession } from "@/lib/progress"
import { findSession } from "@/lib/roadmaps"
import { runChallenge, runCode } from "@/lib/run/run-code"
import { hasPassed } from "@/lib/run/types"

const MAX_CODE_LENGTH = 100_000

export async function POST(request: Request) {
  if (!isLocalRequest(request)) {
    return Response.json(
      { error: "Code can only be run from this computer." },
      { status: 403 }
    )
  }

  const body = await request.json().catch(() => null)
  const session = findSession(body?.id)
  if (
    !session ||
    typeof body.code !== "string" ||
    body.code.length > MAX_CODE_LENGTH
  ) {
    return Response.json({ error: "Invalid request." }, { status: 400 })
  }

  try {
    const { track, challenge } = session
    if (!challenge) {
      return Response.json(
        await runCode(track.language, body.code, request.signal)
      )
    }
    const result = await runChallenge(
      track.language,
      body.code,
      challenge.checks,
      request.signal
    )
    if (hasPassed(result)) {
      saveSession(body.id, { code: body.code, done: true })
    }
    return Response.json(result)
  } catch (error) {
    if (error instanceof RunError) {
      return Response.json({ error: error.message }, { status: 409 })
    }
    console.error(error)
    return Response.json(
      { error: "Something went wrong while running your code." },
      { status: 500 }
    )
  }
}
