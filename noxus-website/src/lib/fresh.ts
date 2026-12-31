// A "Right now" block that is months old is a small lie. Past six weeks it says when it was
// true instead.

const LIMIT_DAYS = 42

export const isStale = (iso: string, today = Date.now()) =>
  (today - new Date(iso).getTime()) / 86_400_000 > LIMIT_DAYS

export const nowLabel = (iso: string, today = Date.now()) =>
  isStale(iso, today)
    ? `In ${new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}`
    : 'Right now'
