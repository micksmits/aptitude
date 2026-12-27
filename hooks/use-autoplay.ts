import * as React from "react"

const storageKey = "lesson-autoplay"
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function setAutoplay(autoplay: boolean) {
  localStorage.setItem(storageKey, autoplay ? "on" : "off")
  for (const listener of listeners) listener()
}

/** Whether lessons continue by themselves. Remembered in the browser. */
export function useAutoplay() {
  const autoplay = React.useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(storageKey) !== "off",
    () => true
  )
  return [autoplay, setAutoplay] as const
}
