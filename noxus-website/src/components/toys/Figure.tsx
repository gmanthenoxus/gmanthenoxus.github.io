import { FIGURES, speedLines } from '../../cards/figures'
import type { Role } from '../../lib/sheet'

const LINES = speedLines(200, 200, 230, 1200)

/** One of the six characters as a shadow: the outline and nothing else. */
export function Figure({ role }: { role: Role }) {
  return (
    <svg className="figure" viewBox="0 0 400 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d={LINES} className="figure__lines" />
      <g key={role} className="figure__who">
        {FIGURES[role].map((s) => (
          <path key={s.d} d={s.d} />
        ))}
      </g>
    </svg>
  )
}
