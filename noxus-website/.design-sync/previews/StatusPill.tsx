import { StatusPill } from 'noxus-website'

// The full status vocabulary, one cell each: icon + label always travel
// together (the design system's icon rule).
export const Building = () => <StatusPill status="building" />
export const Stalled = () => <StatusPill status="stalled" />
export const Shipped = () => <StatusPill status="shipped" />
