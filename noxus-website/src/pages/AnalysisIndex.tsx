import { analyses } from '../data/analyses'
import { Stamp, Tagline } from '../ui/primitives'
import { Spot } from '../ui/Spot'

// Index of analysis pieces. Not in the nav yet (SITE-PLAN: Analysis joins the nav once
// three pieces exist); reachable from Writing and from each piece.

export function AnalysisIndex() {
  return (
    <div className="wrap">
      <section className="section" style={{ borderTop: 0 }}>
        <Tagline>Analysis</Tagline>
        <h1 style={{ marginTop: 16 }}>Things that affect me, in numbers</h1>
        <div style={{ display: 'grid', gap: 'var(--gap)', marginTop: 28 }}>
          {analyses.map((a) => (
            <a key={a.slug} href={`#/analysis/${a.slug}`} className="raised card with-spot" data-lane={a.lane}>
              <Spot name={a.slug} lane={a.lane} />
              <div>
              <h3>{a.title}</h3>
              <p style={{ marginTop: 8 }}>{a.dek}</p>
              <p style={{ marginTop: 10 }}>
                <Stamp date={a.date} />
              </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
