import { useState } from "react"
import { Menu, MessageCircle, X } from "lucide-react"
import { brand, navLinks } from "../data/content"
import logo from "../assets/images/logo-96.webp"
import { Button } from "./ui/Button"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <div className="container-vz flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logo}
            alt="VizproTV"
            width={40}
            height={40}
            className="h-9 w-9 rounded-full sm:h-10 sm:w-10"
          />
          <span className="font-display text-lg font-semibold text-paper sm:text-xl">
            {brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-mist transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={brand.whatsappLink} external icon={<MessageCircle className="h-4 w-4" aria-hidden />}>
            Falar no WhatsApp
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-paper lg:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-ink/95 px-6 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-mist transition-colors hover:bg-white/5 hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            href={brand.whatsappLink}
            external
            className="mt-4 w-full"
            icon={<MessageCircle className="h-4 w-4" aria-hidden />}
          >
            Falar no WhatsApp
          </Button>
        </div>
      )}
    </header>
  )
}
