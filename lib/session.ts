import type { TutorMessage } from "@/lib/tutor/tools"

export type SavedSession = {
  code?: string
  messages?: TutorMessage[]
  done: boolean
}

type Change = Partial<SavedSession>

/**
 * Everything that changed since the app was opened. The back button of the
 * browser can show a page with older data, and this makes up for that.
 */
const changes = new Map<string, Change>()
/** What still has to be sent to the server. */
const unsaved = new Map<string, Change>()
let timer: ReturnType<typeof setTimeout> | undefined

function merge(map: Map<string, Change>, id: string, change: Change) {
  map.set(id, { ...map.get(id), ...change })
}

async function flush() {
  clearTimeout(timer)
  const batch = [...unsaved]
  unsaved.clear()
  await Promise.all(
    batch.map(async ([id, change]) => {
      const body = JSON.stringify({ id, ...change })
      try {
        const response = await fetch("/api/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          // Finishes even if the page closes. Browsers allow 64 KB for this.
          keepalive: body.length < 20_000,
        })
        if (!response.ok) throw new Error(await response.text())
      } catch (error) {
        console.error("Couldn't save your work", error)
        // Goes along with the next save, unless something newer replaced it.
        unsaved.set(id, { ...change, ...unsaved.get(id) })
      }
    })
  )
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => void flush())
}

export function getLatest(id: string, saved: SavedSession): SavedSession {
  return { ...saved, ...changes.get(id) }
}

/** For changes the server already knows about. */
export function remember(id: string, change: Change) {
  merge(changes, id, change)
}

/** Saves after a short pause, so typing doesn't send every letter. */
export function save(id: string, change: Change) {
  remember(id, change)
  merge(unsaved, id, change)
  clearTimeout(timer)
  timer = setTimeout(flush, 400)
}

/** Saves right away. */
export function saveNow(id: string, change: Change) {
  save(id, change)
  return flush()
}
