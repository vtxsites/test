import { Mail, MessageCircle } from "lucide-react"
import { brand, navLinks } from "../data/content"
import logo from "../assets/images/logo-96.webp"
import { InstagramIcon } from "./ui/icons/InstagramIcon"

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-14">
      <div className="container-vz flex flex-col gap-10 sm:flex-row sm:justify-between">
        <div className="max-w-xs">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="VizproTV" width={36} height={36} className="h-9 w-9 rounded-full" />
            <span className="font-display text-lg font-semibold text-paper">{brand.name}</span>
          </a>
          <p className="mt-3 text-sm text-mist">{brand.tagline}</p>
        </div>

        <nav className="flex flex-col gap-2 sm:items-end">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={brand.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {brand.whatsappDisplay}
          </a>
          <a
            href={brand.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper"
          >
            <InstagramIcon className="h-4 w-4" aria-hidden />
            {brand.instagramHandle}
          </a>
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {brand.email}
          </a>
        </div>
      </div>

      <div className="container-vz mt-10 border-t border-white/5 pt-6">
        <p className="text-xs text-mist-dark">
          © {currentYear} {brand.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
