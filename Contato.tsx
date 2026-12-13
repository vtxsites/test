import { Mail, MessageCircle } from "lucide-react"
import { brand, contato } from "../../data/content"
import { Button } from "../ui/Button"
import { InstagramIcon } from "../ui/icons/InstagramIcon"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function Contato() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="contato" className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(57,198,255,0.14),_transparent_65%)]"
      />

      <div ref={ref} className="container-vz text-center">
        <h2 data-reveal className="text-balance font-display text-3xl font-semibold text-paper sm:text-4xl lg:text-5xl">
          {contato.heading}
        </h2>
        <p data-reveal className="mx-auto mt-5 max-w-lg text-balance text-base text-mist sm:text-lg">
          {contato.description}
        </p>

        <div data-reveal className="mt-10 flex justify-center">
          <Button
            href={brand.whatsappLink}
            external
            icon={<MessageCircle className="h-5 w-5" aria-hidden />}
            className="px-8 py-4 text-base"
          >
            Falar no WhatsApp
          </Button>
        </div>

        <div data-reveal className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-mist">
          <a
            href={brand.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-paper"
          >
            <InstagramIcon className="h-4 w-4" aria-hidden />
            {brand.instagramHandle}
          </a>
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-paper"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {brand.email}
          </a>
        </div>
      </div>
    </section>
  )
}
