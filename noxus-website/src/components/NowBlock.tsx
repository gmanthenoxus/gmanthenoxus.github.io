import { now } from '../data/projects'
import { Stamp } from './Stamp'

// The /now convention: what I'm focused on right now, distinct from an About
// blurb, always carrying a visible last-updated date (SCOPE feature 2).
export function NowBlock() {
  return (
    <section className="section" aria-labelledby="now-title">
      <p className="section-label">Now</p>
      <h2 id="now-title">What I'm focused on right now</h2>
      {now.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <Stamp date={now.lastUpdated} />
    </section>
  )
}
