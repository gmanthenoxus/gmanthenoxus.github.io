import { CalendarClock } from 'lucide-react'

// Every dated thing on the site renders through this one component, so a date
// can never appear without its visible "last updated" framing (SCOPE feature 3).
export function Stamp({ date }: { date: string }) {
  const formatted = new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <span className="stamp">
      <CalendarClock size={14} strokeWidth={2} aria-hidden="true" />
      Last updated {formatted}
    </span>
  )
}
