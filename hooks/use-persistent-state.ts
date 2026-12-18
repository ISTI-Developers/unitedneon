"use client"

import { useEffect, useState } from "react"

// useState that is also saved in the browser, so going back to the page finds it as it was.
//   "session" = kept while the tab is open (the search)  |  "local" = kept until cleared (the cart)
// It starts with `initial` and loads the saved value right after the first render (no hydration mismatch),
// `ready` turns true once that is done, so show nothing / a skeleton until then.
export function usePersistentState<T>(key: string, initial: T, area: "session" | "local" = "session") {
  const [value, setValue] = useState<T>(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const store = area === "local" ? window.localStorage : window.sessionStorage
      const raw = store.getItem(key)
      if (raw) {
        const saved = JSON.parse(raw)
        // objects: merge, so a field added later still gets its default
        setValue(
          saved && typeof saved === "object" && !Array.isArray(saved) ? { ...initial, ...saved } : saved
        )
      }
    } catch {
      // storage blocked / bad data: just start fresh
    }
    setReady(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, area])

  useEffect(() => {
    if (!ready) return
    try {
      const store = area === "local" ? window.localStorage : window.sessionStorage
      store.setItem(key, JSON.stringify(value))
    } catch {
      // ignore
    }
  }, [key, area, value, ready])

  return [value, setValue, ready] as const
}
