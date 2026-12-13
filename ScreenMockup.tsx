import { MonitorPlay } from "lucide-react"
import { BorderBeam } from "./BorderBeam"

interface ScreenMockupProps {
  className?: string
}

/**
 * Representação da tela vertical instalada nos parceiros da VizproTV —
 * o momento de assinatura visual do site. É um mockup genérico (não uma
 * foto de instalação real), para não sugerir um cliente específico.
 */
export function ScreenMockup({ className = "" }: ScreenMockupProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[280px] ${className}`}>
      <BorderBeam radius="2.25rem" className="shadow-2xl shadow-black/40">
        <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.1rem] bg-navy p-3">
          {/* Feixe de luz, ecoando o ícone do logo */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-2/3 w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_rgba(57,198,255,0.35),_transparent_65%)]"
          />

          <div className="relative flex h-full flex-col justify-between rounded-[1.6rem] border border-white/5 bg-navy-soft/80 p-4">
            <div className="flex items-center gap-2 text-signal">
              <MonitorPlay className="h-4 w-4" aria-hidden />
              <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-mist">
                No ar agora
              </span>
            </div>

            <div className="space-y-3">
              <div className="h-20 rounded-xl bg-gradient-to-br from-signal/25 to-navy-light/40" />
              <div className="h-3 w-4/5 rounded-full bg-white/15" />
              <div className="h-3 w-3/5 rounded-full bg-white/10" />
            </div>

            <div className="rounded-xl border border-signal/30 bg-ink/40 px-3 py-2 text-center">
              <span className="text-xs font-semibold text-paper">Sua marca aqui</span>
            </div>
          </div>
        </div>
      </BorderBeam>
    </div>
  )
}
