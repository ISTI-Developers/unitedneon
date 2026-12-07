"use client"

import { useSyncExternalStore } from "react"

// true while the window matches the media query, e.g. useMediaQuery("(max-width: 767px)")
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia(query).matches,
    () => false // on the server
  )
}
