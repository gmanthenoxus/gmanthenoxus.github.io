// One square per hour of the week. Grey is what the job already does, pink is what it
// would have to add to reach the UK's typical full-time week.

import { useState } from 'react'
import type { GapRow } from '../../data/analyses'
import { gbp } from '../../lib/takehome'
import './HourClock.css'

export function HoursWall({ rows }: { rows: GapRow[] }) {
  const [job, setJob] = useState(() => Math.max(0, rows.findIndex((r) => r.highlight)))
  const row = rows[job]
  const now = Math.round(row.weeklyHours)
  const extra = Math.max(0, Math.round(row.extraHoursToMedian))
  const total = extra > 0 ? `${row.weeklyHours} hours, plus ${row.extraHoursToMedian} more` : `${row.weeklyHours} hours. Already there`

  return (
    <figure className="hours" style={{ margin: 0 }}>
      <div className="hours__jobs" role="group" aria-label="Pick a job">
        {rows.map((r, i) => (
          <button key={r.job} type="button" aria-pressed={i === job} onClick={() => setJob(i)}>
            {r.job}
          </button>
        ))}
      </div>
      <p className="hours__total" aria-live="polite">
        {total}
      </p>
      <div className="hours__wall" key={row.job} aria-hidden="true">
        {Array.from({ length: now + extra }, (_, i) => (
          <i key={i} className={i >= now ? 'is-extra' : ''} style={i >= now ? { animationDelay: `${(i - now) * 30}ms` } : undefined} />
        ))}
      </div>
      <figcaption className="play__fine">One square is one hour, rounded. Pink is what the job would need to add.</figcaption>
      <details className="rchart__table">
        <summary>See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th>Job</th>
              <th>Typical rate</th>
              <th>Hours now</th>
              <th>Extra hours</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.job}>
                <td>{r.job}</td>
                <td>{gbp(r.hourly)}</td>
                <td>{r.weeklyHours}</td>
                <td>{r.extraHoursToMedian > 0 ? r.extraHoursToMedian : 'None'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
