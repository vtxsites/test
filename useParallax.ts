import { useEffect, useRef } from "react"
import { ensureGsapRegistered, gsap } from "../lib/gsap"

/**
 * Parallax discreto: desloca o elemento verticalmente conforme o scroll,
 * em escala sutil. Usado só em elementos decorativos (feixe de luz,
 * mockup de tela), nunca em texto. Desativado com prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(strength = 36) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    ensureGsapRegistered()
    const el = ref.current
    if (!el) return

    const mm = gsap.matchMedia()

    mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
      const { reduceMotion } = context.conditions as { reduceMotion: boolean }
      if (reduceMotion) return

      const tween = gsap.to(el, {
        y: strength,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => mm.revert()
  }, [strength])

  return ref
}
