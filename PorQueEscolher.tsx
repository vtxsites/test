import { Layers, MapPin, MessageCircle, Smartphone } from "lucide-react"
import { whyChoose } from "../../data/content"
import { SectionHeading } from "../ui/SectionHeading"
import { useScrollReveal } from "../../hooks/useScrollReveal"

const iconMap = {
  smartphone: Smartphone,
  layers: Layers,
  "message-circle": MessageCircle,
  "map-pin": MapPin,
} as const

export function PorQueEscolher() {
  const ref = useScrollReveal<HTMLDivElement>()
  const [featured, ...rest] = whyChoose.reasons
  const FeaturedIcon = iconMap[featured.icon as keyof typeof iconMap]

  return (
    <section className="border-t border-white/5 bg-navy/40 py-24 sm:py-32">
      <div ref={ref} className="container-vz">
        <SectionHeading title={whyChoose.heading} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div
            data-reveal
            className="rounded-3xl border border-signal/30 bg-navy-soft/70 p-8 sm:p-10"
          >
            <FeaturedIcon className="h-9 w-9 text-signal" aria-hidden />
            <h3 className="mt-6 font-display text-xl font-semibold text-paper sm:text-2xl">
              {featured.title}
            </h3>
            <p className="mt-3 text-balance leading-relaxed text-mist">{featured.text}</p>
          </div>

          <div className="divide-y divide-white/10">
            {rest.map((reason) => {
              const Icon = iconMap[reason.icon as keyof typeof iconMap]
              return (
                <div key={reason.title} data-reveal className="flex gap-5 py-6 first:pt-0 last:pb-0">
                  <Icon className="h-6 w-6 shrink-0 text-signal" aria-hidden />
                  <div>
                    <p className="font-semibold text-paper">{reason.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-mist sm:text-base">
                      {reason.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
