import { useEffect, useState } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function getInitial() {
  if (typeof window === "undefined") return false
  return window.matchMedia(QUERY).matches
}

/** Reflete em tempo real a preferência de movimento reduzido do usuário. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(getInitial)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  return reduced
}
