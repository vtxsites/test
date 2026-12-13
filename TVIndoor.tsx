import { CheckCircle2, Dumbbell, Pill, Sandwich, Scissors, Smartphone } from "lucide-react"
import { tvIndoor } from "../../data/content"
import { SectionHeading } from "../ui/SectionHeading"
import { useScrollReveal } from "../../hooks/useScrollReveal"

const sectorIcons: Record<string, typeof Dumbbell> = {
  Academias: Dumbbell,
  Farmácia: Pill,
  Lanchonetes: Sandwich,
  Barbearia: Scissors,
}

export function TVIndoor() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="tv-indoor" className="border-t border-white/5 bg-navy/40 py-24 sm:py-32">
      <div ref={ref} className="container-vz">
        <SectionHeading title={tvIndoor.heading} description={tvIndoor.intro} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-10">
            {/* Diferencial em destaque */}
            <div
              data-reveal
              className="rounded-3xl border border-signal/30 bg-navy-soft/70 p-8 sm:p-10"
            >
              <Smartphone className="h-8 w-8 text-signal" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-semibold text-paper sm:text-2xl">
                {tvIndoor.differentialHeading}
              </h3>
              <p className="mt-3 text-balance leading-relaxed text-mist">
                {tvIndoor.differentialText}
              </p>
            </div>

            {/* Como funciona — aqui a numeração é legítima: é uma sequência real */}
            <div data-reveal>
              <h3 className="font-display text-lg font-semibold text-paper">Como funciona</h3>
              <ol className="mt-5 space-y-5">
                {tvIndoor.howItWorks.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-signal/40 font-display text-sm font-semibold text-signal">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-paper">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-mist">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-10">
            {/* Setores atendidos hoje */}
            <div data-reveal>
              <h3 className="font-display text-lg font-semibold text-paper">
                {tvIndoor.sectorsHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{tvIndoor.sectorsText}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                {tvIndoor.sectors.map((sector) => {
                  const Icon = sectorIcons[sector]
                  return (
                    <span
                      key={sector}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink/40 px-4 py-2 text-sm text-paper"
                    >
                      {Icon && <Icon className="h-4 w-4 text-signal" aria-hidden />}
                      {sector}
                    </span>
                  )
                })}
              </div>
            </div>

            {/* Benefícios */}
            <div data-reveal>
              <h3 className="font-display text-lg font-semibold text-paper">
                Benefícios para quem anuncia
              </h3>
              <ul className="mt-5 space-y-4">
                {tvIndoor.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
                    <span className="text-sm leading-relaxed text-mist sm:text-base">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
