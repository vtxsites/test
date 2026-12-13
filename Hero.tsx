import { ArrowRight, MessageCircle } from "lucide-react"
import { hero } from "../../data/content"
import { Button } from "../ui/Button"
import { ScreenMockup } from "../ui/ScreenMockup"
import { SplitText } from "../ui/SplitText"
import { useParallax } from "../../hooks/useParallax"

export function Hero() {
  const parallaxRef = useParallax<HTMLDivElement>(28)

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      {/* Glow de fundo decorativo, ecoando o logo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[32rem] w-[48rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(57,198,255,0.16),_transparent_65%)]"
      />

      <div className="container-vz grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 text-sm font-medium text-signal">{hero.eyebrow}</p>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] text-paper sm:text-5xl lg:text-6xl">
            <SplitText as="span" text={hero.headlineLines[0]} className="block" />
            <SplitText as="span" text={hero.headlineLines[1]} className="block" delay={0.18} />
          </h1>

          <p className="mt-6 max-w-lg text-balance text-base text-mist sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href={hero.ctaPrimary.href}
              external
              icon={<MessageCircle className="h-4 w-4" aria-hidden />}
            >
              {hero.ctaPrimary.label}
            </Button>
            <Button
              href={hero.ctaSecondary.href}
              variant="secondary"
              icon={<ArrowRight className="h-4 w-4" aria-hidden />}
            >
              {hero.ctaSecondary.label}
            </Button>
          </div>
        </div>

        <div ref={parallaxRef} className="relative">
          <ScreenMockup />
        </div>
      </div>
    </section>
  )
}
