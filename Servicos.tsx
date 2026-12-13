import { MonitorSmartphone, Video } from "lucide-react"
import { servicePillars } from "../../data/content"
import { SectionHeading } from "../ui/SectionHeading"
import { useScrollReveal } from "../../hooks/useScrollReveal"

const icons = [MonitorSmartphone, Video]

export function Servicos() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div ref={ref} className="container-vz">
        <SectionHeading title="O que a VizproTV faz" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {servicePillars.map((pillar, i) => {
            const Icon = icons[i]
            const isFirst = i === 0
            return (
              <a
                key={pillar.id}
                href={pillar.href}
                data-reveal
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-8 transition-colors duration-200 sm:p-10 ${
                  isFirst
                    ? "border-signal/25 bg-navy-soft/60 hover:border-signal/50"
                    : "border-white/10 bg-transparent hover:border-white/25"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 ${
                    isFirst ? "bg-signal/20" : "bg-navy-light/40"
                  } opacity-60 group-hover:opacity-90`}
                />

                <div className="relative">
                  <Icon className="h-9 w-9 text-signal" aria-hidden />
                  <h3 className="mt-6 font-display text-2xl font-semibold text-paper">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-balance text-base leading-relaxed text-mist">
                    {pillar.description}
                  </p>
                </div>

                <span className="relative mt-8 inline-block text-sm font-semibold text-signal">
                  Ver em detalhes
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
