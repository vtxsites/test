import { sobre } from "../../data/content"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function Sobre() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="sobre" className="border-t border-white/5 py-24 sm:py-32">
      <div ref={ref} className="container-vz grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <h2
          data-reveal
          className="text-balance font-display text-3xl font-semibold text-paper sm:text-4xl lg:sticky lg:top-28 lg:self-start"
        >
          {sobre.heading}
        </h2>

        <div className="space-y-6">
          {sobre.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              data-reveal
              className="text-balance text-base leading-relaxed text-mist sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
