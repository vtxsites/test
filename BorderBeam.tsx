import type { ReactNode } from "react"

interface BorderBeamProps {
  children: ReactNode
  className?: string
  radius?: string
}

/**
 * Moldura com brilho de borda giratório, ecoando o feixe de luz do
 * logo da VizproTV. Implementação própria em CSS (ver .border-beam em
 * index.css) — sem dependência de pacotes externos.
 */
export function BorderBeam({ children, className = "", radius = "1.75rem" }: BorderBeamProps) {
  return (
    <div className={`border-beam ${className}`} style={{ borderRadius: radius }}>
      <div
        className="border-beam__inner"
        style={{ borderRadius: `calc(${radius} - 1.5px)` }}
      >
        {children}
      </div>
    </div>
  )
}
