import { isLocalRequest } from "@/lib/local-request"
import { RunError } from "@/lib/run/languages"
import { runCode } from "@/lib/run/run-code"
import { tracks } from "@/lib/tracks"

const MAX_CODE_LENGTH = 100_000

export async function POST(request: Request) {
  if (!isLocalRequest(request)) {
    return Response.json(
      { error: "Code can only be run from this computer." },
      { status: 403 }
    )
  }

  const body = await request.json().catch(() => null)
  const track = tracks.find(({ slug }) => slug === body?.track)
  if (
    !track ||
    typeof body.code !== "string" ||
    body.code.length > MAX_CODE_LENGTH
  ) {
    return Response.json({ error: "Invalid request." }, { status: 400 })
  }

  try {
    return Response.json(
      await runCode(track.language, body.code, request.signal)
    )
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
