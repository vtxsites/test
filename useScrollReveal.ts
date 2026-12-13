import { useEffect, useRef } from "react"
import { ensureGsapRegistered, gsap, ScrollTrigger } from "../lib/gsap"

interface ScrollRevealOptions {
  /** Seletor dos filhos a animar. Por padrão, qualquer [data-reveal]. */
  selector?: string
  /** Deslocamento vertical inicial, em px. */
  y?: number
  /** Intervalo do stagger, em segundos. */
  stagger?: number
  /** Posição de início do ScrollTrigger. */
  start?: string
}

/**
 * Revelação coreografada por seção: os elementos marcados com [data-reveal]
 * (ou pelo seletor informado) entram com fade + leve subida, em cascata,
 * uma única vez, quando a seção cruza a viewport. Respeita
 * prefers-reduced-motion mostrando o conteúdo direto, sem animação.
 */
export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const ref = useRef<T | null>(null)
  const { selector, y = 28, stagger = 0.12, start = "top 80%" } = options

  useEffect(() => {
    ensureGsapRegistered()
    const root = ref.current
    if (!root) return

    const targets = selector
      ? Array.from(root.querySelectorAll<HTMLElement>(selector))
      : Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))

    if (!targets.length) return

    const mm = gsap.matchMedia()

    mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
      const { reduceMotion } = context.conditions as { reduceMotion: boolean }

      if (reduceMotion) {
        gsap.set(targets, { autoAlpha: 1, y: 0 })
        return
      }

      gsap.set(targets, { autoAlpha: 0, y })

      const trigger = ScrollTrigger.create({
        trigger: root,
        start,
        once: true,
        onEnter: () => {
          gsap.to(targets, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger,
          })
        },
      })

      return () => trigger.kill()
    })

    return () => mm.revert()
  }, [selector, y, stagger, start])

  return ref
}
