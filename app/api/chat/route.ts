import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  RetryError,
  safeValidateUIMessages,
  streamText,
  toUIMessageStream,
} from "ai"

import { isLocalRequest } from "@/lib/local-request"
import { findSession } from "@/lib/roadmaps"
import { getInstructions } from "@/lib/tutor/instructions"
import { createTools, labSchema, type TutorMessage } from "@/lib/tutor/tools"

const MODEL = process.env.TUTOR_MODEL ?? "anthropic/claude-opus-5.6"

/**
 * With a key of your own, the gateway sends requests straight to that provider,
 * which bills them there. That way, the API credits of a Claude or ChatGPT
 * subscription pay for the tutor. Without one, the gateway's balance does.
 */
function getGatewayOptions() {
  const [provider] = MODEL.split("/")
  const apiKey = {
    anthropic: process.env.ANTHROPIC_API_KEY,
    openai: process.env.OPENAI_API_KEY,
  }[provider]
  return {
    caching: "auto" as const,
    ...(apiKey && { only: [provider], byok: { [provider]: [{ apiKey }] } }),
  }
}

/** Errors are plain text, because the chat shows them as they are. */
function fail(message: string, status: number) {
  return new Response(message, { status })
}

function describeError(error: unknown) {
  console.error(error)
  const cause = RetryError.isInstance(error) ? error.lastError : error
  switch ((cause as { statusCode?: number } | null)?.statusCode) {
    case 401:
      return "The AI Gateway key doesn't work."
    case 402:
      return "The AI Gateway credit has run out."
    case 429:
      return "Too many requests to the AI Gateway. Try again in a moment."
    default:
      return "The tutor couldn't answer."
  }
}

export async function POST(request: Request) {
  if (!isLocalRequest(request)) {
    return fail("The tutor can only be used from this computer.", 403)
  }
  if (!process.env.AI_GATEWAY_API_KEY) {
    return fail("AI_GATEWAY_API_KEY is missing in .env.local.", 500)
  }

  const body = await request.json().catch(() => null)
  const session = findSession(body?.id)
  const lab = labSchema.safeParse(body?.lab)
  if (!session || !lab.success) return fail("Invalid request.", 400)

  const tools = createTools(session, lab.data, request.signal)
  const messages = await safeValidateUIMessages<TutorMessage>({
    messages: body.messages,
    tools,
  })
  if (!messages.success) {
    return fail("This chat can't be continued. Start a new session.", 400)
  }

  const result = streamText({
    model: MODEL,
    instructions: await getInstructions(session),
    // A stopped answer can end halfway through a tool call.
    messages: await convertToModelMessages(messages.data, {
      tools,
      ignoreIncompleteToolCalls: true,
    }),
    tools,
    // A challenge already has a title.
    activeTools: session.challenge
      ? ["readCode", "runCode", "testCode"]
      : undefined,
    stopWhen: isStepCount(12),
    abortSignal: request.signal,
    providerOptions: { gateway: getGatewayOptions() },
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream<typeof tools, TutorMessage>({
      stream: result.stream,
      originalMessages: messages.data,
      onError: describeError,
      // Tool errors, such as a compiler that isn't installed, are useful.
      redactToolErrors: false,
    }),
  })
}
