import type { ReactNode } from "react"

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: "primary" | "secondary"
  icon?: ReactNode
  external?: boolean
  className?: string
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-sm sm:text-base transition-[transform,box-shadow,color,border-color] duration-150 ease-out active:scale-[0.96] select-none"

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-signal text-ink shadow-[0_0_0_1px_rgba(57,198,255,0.35),0_10px_30px_-10px_rgba(57,198,255,0.65)] hover:shadow-[0_0_0_1px_rgba(57,198,255,0.55),0_14px_36px_-8px_rgba(57,198,255,0.85)] hover:-translate-y-0.5",
  secondary:
    "border border-white/15 text-paper hover:border-signal/60 hover:text-signal hover:-translate-y-0.5",
}

/** Botão com resposta instantânea ao toque (feedback no pointer-down via :active). */
export function Button({
  href,
  children,
  variant = "primary",
  icon,
  external,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <span>{children}</span>
      {icon}
    </a>
  )
}
