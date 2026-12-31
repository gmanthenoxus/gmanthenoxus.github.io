// Icons. Lucide is the one library for UI affordances; the passion marks are the
// only custom icons and they follow Lucide's 24px grid and stroke so they sit correctly
// beside library icons. Stroke is 2.2 to match the heavy display face (DESIGN-TOKENS.md).
//
// No emoji, anywhere, ever. That is inherited from ME.md and the global icon rule.

import { ArrowRight, ChevronDown, ExternalLink, type LucideIcon } from 'lucide-react'
import type { LaneSlug } from '../data/lanes'

const STROKE = 2.2

interface MarkProps {
  size?: number
}

const wrap = (children: React.ReactNode, size: number) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={STROKE}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
)

// The seven passion marks, plus the clock for Real life.
const marks: Record<LaneSlug, (size: number) => React.ReactElement> = {
  sports: (s) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8" />
      </>,
      s,
    ),
  anime: (s) =>
    wrap(
      <>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M4 9h16M9 20v-6h6v6" />
      </>,
      s,
    ),
  games: (s) =>
    wrap(
      <>
        <rect x="2" y="7" width="20" height="11" rx="4" />
        <path d="M7 11v3M5.5 12.5h3M16 12h.01M18.5 14h.01" />
      </>,
      s,
    ),
  music: (s) =>
    wrap(
      <>
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </>,
      s,
    ),
  tech: (s) => wrap(<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" />, s),
  fitness: (s) => wrap(<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />, s),
  sneakers: (s) =>
    wrap(
      <>
        <path d="M2 17h20v-2c0-1-1-1.6-2.5-2L14 11l-2-3H4a2 2 0 0 0-2 2z" />
        <path d="M8 11v3M11 12.5v2" />
      </>,
      s,
    ),
  life: (s) =>
    wrap(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>,
      s,
    ),
}

export function LaneMark({ lane, size = 26 }: MarkProps & { lane: LaneSlug }) {
  return marks[lane](size)
}

// Library icons, re-exported so call sites never import lucide directly and the
// stroke width stays consistent in one place.
export function UiIcon({ icon: I, size = 18 }: { icon: LucideIcon; size?: number }) {
  return <I size={size} strokeWidth={STROKE} aria-hidden="true" />
}

export { ArrowRight, ChevronDown, ExternalLink }
