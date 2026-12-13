import { useEffect, useRef, type ElementType } from "react"
import { ensureGsapRegistered, gsap } from "../../lib/gsap"

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  as?: "h1" | "h2" | "span" | "div"
}

/**
 * Revela um texto palavra a palavra, em cascata, assim que monta na tela.
 * Recriação própria (GSAP + spans) do efeito "Split Text" da React Bits —
 * sem depender do pacote externo, que exigiria acesso à rede do reactbits.dev.
 */
export function SplitText({ text, className = "", delay = 0, as = "span" }: SplitTextProps) {
  const ref = useRef<HTMLElement | null>(null)
  const words = text.split(" ")

  useEffect(() => {
    ensureGsapRegistered()
    const root = ref.current
    if (!root) return

    const spans = root.querySelectorAll<HTMLElement>("[data-word]")
    if (!spans.length) return

    const mm = gsap.matchMedia()

    mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
      const { reduceMotion } = context.conditions as { reduceMotion: boolean }

      if (reduceMotion) {
        gsap.set(spans, { autoAlpha: 1, y: 0 })
        return
      }

      gsap.set(spans, { autoAlpha: 0, y: "0.65em" })
      gsap.to(spans, {
        autoAlpha: 1,
        y: "0em",
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.06,
        delay,
      })
    })

    return () => mm.revert()
  }, [text, delay])

  const Tag = as as ElementType

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
          <span data-word className="inline-block">
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  )
}
