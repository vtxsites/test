import { Clapperboard } from "lucide-react"
import { portfolioPlaceholder } from "../../data/content"
import { SectionHeading } from "../ui/SectionHeading"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function Portfolio() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="portfolio" className="border-t border-white/5 py-24 sm:py-32">
      <div ref={ref} className="container-vz">
        <SectionHeading
          title={portfolioPlaceholder.heading}
          description={portfolioPlaceholder.intro}
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {portfolioPlaceholder.items.map((item) => (
            <div
              key={item.id}
              data-reveal
              className="flex aspect-[9/16] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-navy/30 text-center"
            >
              <Clapperboard className="h-7 w-7 text-mist-dark" aria-hidden />
              <span className="text-xs font-medium text-mist-dark">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
