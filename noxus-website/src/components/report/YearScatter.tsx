// One dot per centre: how far from expected it was last year against this year. Both axes
// share a scale and cross at zero, so the two shaded corners are "same side both years".

import { useState } from 'react'
import { Tip, useDims } from './Charts'

export interface YearDot {
  name: string
  before: number
  now: number
}

const MAX = 20
const signed = (n: number) => `${n > 0 ? '+' : ''}${Math.round(n)}`

export function YearScatter({ dots, caption, xLabel, yLabel, note }: { dots: YearDot[]; caption: string; xLabel: string; yLabel: string; note: string }) {
  const [on, setOn] = useState<YearDot | null>(null)
  const [ref, { w }] = useDims()
  const side = Math.min(w - 50, 460)
  const left = 42
  const top = 26
  const x = (v: number) => left + ((v + MAX) / (2 * MAX)) * side
  const y = (v: number) => top + side - ((v + MAX) / (2 * MAX)) * side
  const h = top + side + 48
  return (
    <figure className="rchart">
      <div className="rchart__poster">
        <div ref={ref}>
          <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={caption}>
            <text x={0} y={14} className="scatter__axis">
              {yLabel}
            </text>
            <rect x={x(0)} y={y(MAX)} width={side / 2} height={side / 2} className="scatter__same" />
            <rect x={x(-MAX)} y={y(0)} width={side / 2} height={side / 2} className="scatter__same" />
            {[-20, -10, 0, 10, 20].map((t) => (
              <g key={t}>
                <line x1={x(t)} x2={x(t)} y1={top} y2={top + side} className={t ? 'rchart__grid' : 'rchart__zero'} />
                <line x1={left} x2={left + side} y1={y(t)} y2={y(t)} className={t ? 'rchart__grid' : 'rchart__zero'} />
                <text x={x(t)} y={top + side + 20} textAnchor="middle" className="rchart__tick">
                  {signed(t)}
                </text>
                <text x={left - 8} y={y(t) + 4} textAnchor="end" className="rchart__tick">
                  {signed(t)}
                </text>
              </g>
            ))}
            {dots.map((d) => (
              <circle
                key={d.name}
                cx={x(d.before)}
                cy={y(d.now)}
                r={5}
                className="strip__dot"
                onMouseEnter={() => setOn(d)}
                onMouseLeave={() => setOn(null)}
                onClick={() => setOn(d)}
              />
            ))}
            <text x={left + side} y={h - 6} textAnchor="end" className="scatter__axis">
              {xLabel}
            </text>
            {on && <Tip x={x(on.before)} y={Math.max(y(on.now), 56)} text={`${on.name}: ${signed(on.before)}, then ${signed(on.now)}`} width={w} />}
          </svg>
        </div>
        <figcaption className="rchart__note">{note}</figcaption>
      </div>
      <details className="rchart__table">
        <summary className="mono">See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th>Centre</th>
              <th>{xLabel}</th>
              <th>{yLabel}</th>
            </tr>
          </thead>
          <tbody>
            {dots.map((d) => (
              <tr key={d.name}>
                <td>{d.name}</td>
                <td>{signed(d.before)}</td>
                <td>{signed(d.now)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
