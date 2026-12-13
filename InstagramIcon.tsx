import type { SVGProps } from "react"

/**
 * lucide-react não inclui ícones de marca (Instagram, WhatsApp etc.).
 * Este ícone é desenhado no mesmo estilo visual (stroke de 2px,
 * viewBox 24x24) para ficar consistente com os demais ícones do site.
 */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}
