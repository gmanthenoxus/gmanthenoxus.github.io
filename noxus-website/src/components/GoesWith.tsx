import { goesWith } from '../data/links'
import { ThingList } from './ThingList'

// The end of every app, report and post: what else answers the same question, and the
// passion it came from. No page stops dead.

export function GoesWith({ href }: { href: string }) {
  const things = goesWith(href)
  if (things.length === 0) return null
  return (
    <section className="section" aria-labelledby="goes-h">
      <div className="section-head">
        <h2 id="goes-h">Goes with</h2>
      </div>
      <ThingList things={things} />
    </section>
  )
}
