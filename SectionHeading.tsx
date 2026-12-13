import type { ReactNode } from "react"

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  children?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && <p className="mb-3 text-sm font-medium text-signal">{eyebrow}</p>}
      <h2 className="text-balance text-3xl font-semibold text-paper sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-balance text-base text-mist sm:text-lg">{description}</p>
      )}
      {children}
    </div>
  )
}
