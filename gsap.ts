import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let registered = false

/** Registra os plugins do GSAP uma única vez em toda a aplicação. */
export function ensureGsapRegistered() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
}

export { gsap, ScrollTrigger }
