import { producao } from "../../data/content"
import { SectionHeading } from "../ui/SectionHeading"
import { useScrollReveal } from "../../hooks/useScrollReveal"

const IMAGE_URL =
  "https://images.unsplash.com/photo-1758553026412-bc1da0ebd366?auto=format&fit=crop&w=1200&q=70"

export function ProducaoAudiovisual() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="producao" className="py-24 sm:py-32">
      <div ref={ref} className="container-vz grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src={IMAGE_URL}
              alt="Mesa de produção audiovisual com câmera, lentes e monitores exibindo miniaturas de vídeo"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-mist-dark">
            Foto:{" "}
            <a
              href={producao.imageCredit.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted hover:text-mist"
            >
              {producao.imageCredit.photographer} / {producao.imageCredit.source}
            </a>
          </p>
        </div>

        <div>
          <SectionHeading title={producao.heading} description={producao.intro} />

          <div className="mt-8 space-y-6">
            {producao.offerings.map((offering) => (
              <div
                key={offering.title}
                data-reveal
                className="border-l-2 border-signal/40 pl-5"
              >
                <p className="font-semibold text-paper">{offering.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-mist sm:text-base">
                  {offering.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
