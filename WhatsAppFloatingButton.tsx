import { MessageCircle } from "lucide-react"
import { brand } from "../../data/content"

export function WhatsAppFloatingButton() {
  return (
    <a
      href={brand.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a VizproTV no WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-signal text-ink shadow-[0_8px_24px_-6px_rgba(57,198,255,0.7)] transition-transform duration-150 ease-out active:scale-90 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-signal/50 motion-reduce:hidden" />
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  )
}
