// Shared primitives. Grouped in one file on purpose: Titan is a single physical rule
// (3px ink border, hard offset shadow, no blur) and splitting that rule across nine
// files is how it drifts. Anything with real internal behaviour gets its own file.

import type { ReactNode } from 'react'
import type { Status } from '../data/projects'

/* ---- Badge ---------------------------------------------------------- */
/* Three states only: shipped, building, stalled. Adding a fourth means changing
   the status vocabulary in DESIGN-TOKENS.md first, which is a decision, not a tweak. */

const badgeLabel: Record<Status, string> = {
  shipped: 'Shipped',
  building: 'Building',
  stalled: 'Stalled',
}

export function Badge({ status }: { status: Status }) {
  return <span className={`badge badge--${status}`}>{badgeLabel[status]}</span>
}

/* ---- Stamp ---------------------------------------------------------- */
/* A visible date, never optional. If a thing has a status it has a stamp, because a
   status with no date is a claim with no expiry. en-GB long form, public location is UK. */

export function Stamp({ date }: { date: string }) {
  const d = new Date(date)
  const text = Number.isNaN(d.getTime())
    ? date
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <time className="mono" dateTime={date} style={{ opacity: 0.82 }}>
      {text}
    </time>
  )
}

/* ---- Tagline --------------------------------------------------------- */

export function Tagline({ children, lane }: { children: ReactNode; lane?: string }) {
  // A lane-coloured tagline takes ink text, which is correct for every lane that is
  // allowed to carry one. Music and sneakers never use this variant.
  const style = lane ? { background: `var(--${lane})`, color: 'var(--ink)' } : undefined
  return (
    <span className="tagline" style={style}>
      {children}
    </span>
  )
}

/* ---- MetaChip -------------------------------------------------------- */
/* Holds one true number. Renders nothing at all when there is no true number,
   rather than showing a zero or a placeholder. */

export function MetaChip({ value, label }: { value: string; label: string }) {
  if (!value) return null
  return (
    <div className="raised card" style={{ padding: '13px 17px' }}>
      <b
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: '25px',
          display: 'block',
          lineHeight: 1,
        }}
      >
        {value}
      </b>
      <span className="mono" style={{ opacity: 0.82, fontSize: '9.5px' }}>
        {label}
      </span>
    </div>
  )
}

/* ---- Card ------------------------------------------------------------ */

export function Card({
  children,
  lane,
  className = '',
}: {
  children: ReactNode
  lane?: string
  className?: string
}) {
  // data-lane sets --lane and --on-lane together (tokens.css), so a lane's fill and its
  // required text colour can never be separated by accident.
  return (
    <div
      className={`raised card ${lane ? 'card--lane' : ''} ${className}`}
      data-lane={lane}
    >
      {children}
    </div>
  )
}

/* ---- Slab ------------------------------------------------------------ */
/* Maximum one per screen. Used for the featured build and the footer only. */

export function Slab({ children }: { children: ReactNode }) {
  return <div className="slab">{children}</div>
}

/* ---- EmptyState ------------------------------------------------------ */
/* Honest absence. This component existing at all is a design decision: a lane with
   nothing built says so, rather than being quietly hidden from the wall. */

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>
}
