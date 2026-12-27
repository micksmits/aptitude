import { z } from "zod"

import { isLocalRequest } from "@/lib/local-request"
import { saveSession } from "@/lib/progress"
import { findSession } from "@/lib/roadmaps"
import type { TutorMessage } from "@/lib/tutor/tools"

const bodySchema = z.object({
  id: z.string(),
  code: z.string().max(100_000).optional(),
  // Checked when the chat continues, in /api/chat.
  messages: z.array(z.custom<TutorMessage>()).optional(),
  done: z.literal(true).optional(),
})

export async function POST(request: Request) {
  if (!isLocalRequest(request)) {
    return new Response("Only available on this computer.", { status: 403 })
  }
  const body = bodySchema.safeParse(await request.json().catch(() => null))
  const session = findSession(body.data?.id)
  // Only passing the checks finishes a challenge. See /api/run.
  if (!body.data || !session || (body.data.done && !session.lesson)) {
    return new Response("Invalid request.", { status: 400 })
  }
  const { id, ...change } = body.data
  saveSession(id, change)
  return new Response(null, { status: 204 })
}
