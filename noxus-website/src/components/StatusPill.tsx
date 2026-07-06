import { Hammer, PauseCircle, CheckCircle2 } from 'lucide-react'
import type { Status } from '../data/projects'
import './StatusPill.css'

// Single source of status vocabulary for the whole site (ARCHITECTURE).
// Icon + label always together: never icon alone (design system icon rule).
const config: Record<Status, { label: string; Icon: typeof Hammer }> = {
  building: { label: 'building', Icon: Hammer },
  stalled: { label: 'stalled', Icon: PauseCircle },
  shipped: { label: 'shipped', Icon: CheckCircle2 },
}

export function StatusPill({ status }: { status: Status }) {
  const { label, Icon } = config[status]
  return (
    <span className={`status-pill status-pill--${status}`}>
      <Icon size={14} strokeWidth={2.25} aria-hidden="true" />
      {label}
    </span>
  )
}
