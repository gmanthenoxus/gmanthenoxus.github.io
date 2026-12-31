// The reveal picture for a "how many in 100" answer: two rows of 100 blocks, one block
// per show, the ones that came back filled in.

import './Seasons.css'

export function HundredShows({ rows }: { rows: { label: string; filled: number; highlight?: boolean }[] }) {
  return (
    <div className="hundred">
      {rows.map((r) => (
        <div key={r.label} className={`hundred__row ${r.highlight ? 'is-hi' : ''}`} role="img" aria-label={`${r.label}: ${r.filled} in 100 came back`}>
          <b>
            {r.label}: {r.filled} in 100
          </b>
          <div className="hundred__grid" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} className={i < r.filled ? 'is-on' : ''} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
