// The two charts that show every country instead of one number per group.
//
// StripChart:    one row per group, one dot per country, a line at the typical country.
//                Shows how spread out a group is and how few countries are in it.
// ScatterGroups: the same scatter once per group, on the same scales, side by side.

import { useState } from 'react'
import { Frame, RowLabel, scale, Tip, useDims, type Axis } from './Charts'

export interface Dot {
  name: string
  value: number
}

export interface StripRow {
  label: string
  sub: string
  dots: Dot[]
  highlight?: boolean
}

const pct = (n: number) => `${Math.round(n)}%`

export function median(v: number[]) {
  const s = [...v].sort((a, b) => a - b)
  const mid = s.length >> 1
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

/** Up and down offsets so neighbours don't hide each other. Position means nothing. */
const LANES = [0, -9, 9, -4.5, 4.5]
const DENSE = [0, -12, 6, -6, 12, -15, 3, -9, 9, -3, 15]

export function StripChart({ rows, axis, caption, rowLabel, valueLabel, one = 'country', many = 'countries', dense = false }: { rows: StripRow[]; axis: Axis; caption: string; rowLabel: string; valueLabel: string; one?: string; many?: string; /** hundreds of dots: smaller, spread over more lines */ dense?: boolean }) {
  const [hover, setHover] = useState<{ row: number; dot: Dot } | null>(null)
  const [ref, dims] = useDims()
  const x = scale(axis, dims)
  const lanes = dense ? DENSE : LANES
  const mid = (i: number) => 40 + i * dims.rowH + dims.rowH / 2
  return (
    <Frame
      rows={rows.length}
      axis={axis}
      dims={dims}
      frameRef={ref}
      caption={caption}
      note={`Each dot is a ${one}. The thick line is the typical one: half are higher, half are lower.`}
      table={
        <table>
          <thead>
            <tr>
              <th>{rowLabel}</th>
              <th>{many[0].toUpperCase() + many.slice(1)}</th>
              <th>Lowest</th>
              <th>Typical</th>
              <th>Highest</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const v = r.dots.map((d) => d.value)
              return (
                <tr key={r.label + r.sub}>
                  <td>
                    {r.label}, {r.sub}
                  </td>
                  <td>{v.length}</td>
                  <td>{pct(Math.min(...v))}</td>
                  <td>{pct(median(v))}</td>
                  <td>{pct(Math.max(...v))}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      }
    >
      <text x={0} y={14} className="scatter__axis">
        {valueLabel}
      </text>
      {rows.map((r, i) => {
        const y = mid(i)
        const m = median(r.dots.map((d) => d.value))
        return (
          <g
            key={r.label + r.sub}
            className={`rchart__row ${r.highlight ? 'is-hi' : ''}`}
            role="img"
            aria-label={`${r.label}, ${r.sub}. ${r.dots.length} ${many}, typical ${pct(m)}`}
          >
            <RowLabel dims={dims} y={y} sub={r.sub}>
              {r.label}
            </RowLabel>
            {[...r.dots]
              .sort((a, b) => a.value - b.value)
              .map((d, n) => (
                <circle
                  key={d.name}
                  cx={x(d.value)}
                  cy={y + dims.drop + lanes[n % lanes.length]}
                  r={dense ? 3.5 : 5}
                  className="strip__dot"
                  onMouseEnter={() => setHover({ row: i, dot: d })}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => setHover({ row: i, dot: d })}
                />
              ))}
            <line x1={x(m)} x2={x(m)} y1={y + dims.drop - 20} y2={y + dims.drop + 20} className="strip__mid" />
            <text x={dims.plotR + 10} y={y + dims.drop + 6} className="rchart__value">
              {pct(m)}
            </text>
          </g>
        )
      })}
      {hover && (
        <Tip x={x(hover.dot.value)} y={mid(hover.row) + dims.drop} text={`${hover.dot.name} ${pct(hover.dot.value)}`} width={dims.w} />
      )}
    </Frame>
  )
}

export interface ScatterGroup {
  label: string
  link: number
  dots: { name: string; x: number; y: number }[]
}

const GAP = 18
const TOP = 46
const LEFT = 36
const Y_MAX = 60

export function ScatterGroups({ groups, caption, xLabel, yLabel, note }: { groups: ScatterGroup[]; caption: string; xLabel: string; yLabel: string; note: string }) {
  const [hover, setHover] = useState<{ g: number; n: number } | null>(null)
  const [ref, { w, stacked }] = useDims()
  const cols = stacked ? 1 : groups.length
  const pw = (w - LEFT - GAP * (cols - 1) - 8) / cols
  const ph = stacked ? 170 : 230
  const step = ph + TOP + 26
  const h = 22 + step * (stacked ? groups.length : 1) + 24
  const left = (g: number) => LEFT + (stacked ? 0 : g * (pw + GAP))
  const top = (g: number) => 22 + TOP + (stacked ? g * step : 0)
  const x = (g: number, v: number) => left(g) + (v / 100) * pw
  const y = (g: number, v: number) => top(g) + ph - (v / Y_MAX) * ph
  const on = hover && groups[hover.g].dots[hover.n]
  return (
    <figure className="rchart">
      <div className="rchart__poster">
        <div ref={ref}>
          <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="group" aria-label={caption}>
            <text x={0} y={14} className="scatter__axis">
              {yLabel}
            </text>
            {groups.map((g, i) => (
              <g key={g.label} role="img" aria-label={`${g.label}. ${g.dots.length} countries, link ${g.link.toFixed(2)}`}>
                <text x={left(i)} y={top(i) - 26} className="rchart__label">
                  {g.label}
                </text>
                <text x={left(i)} y={top(i) - 9} className="rchart__label rchart__sub">
                  Link {g.link.toFixed(2)}
                </text>
                {[0, 20, 40, 60].map((t) => (
                  <g key={t}>
                    <line x1={left(i)} x2={left(i) + pw} y1={y(i, t)} y2={y(i, t)} className="rchart__grid" />
                    {(stacked || i === 0) && (
                      <text x={left(i) - 6} y={y(i, t) + 4} textAnchor="end" className="rchart__tick">
                        {t}%
                      </text>
                    )}
                  </g>
                ))}
                {[0, 50, 100].map((t) => (
                  <text key={t} x={x(i, t)} y={top(i) + ph + 18} textAnchor={t === 0 ? 'start' : t === 100 ? 'end' : 'middle'} className="rchart__tick">
                    {t}%
                  </text>
                ))}
                {g.dots.map((d, n) => (
                  <circle
                    key={d.name}
                    cx={x(i, d.x)}
                    cy={y(i, d.y)}
                    r={5}
                    className="strip__dot"
                    onMouseEnter={() => setHover({ g: i, n })}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => setHover({ g: i, n })}
                  />
                ))}
              </g>
            ))}
            <text x={w - 8} y={h - 6} textAnchor="end" className="scatter__axis">
              {xLabel}
            </text>
            {hover && on && <Tip x={x(hover.g, on.x)} y={y(hover.g, on.y)} text={`${on.name}: ${Math.round(on.x)}% pension, ${Math.round(on.y)}% sent`} width={w} />}
          </svg>
        </div>
        <figcaption className="rchart__note">{note}</figcaption>
      </div>
      <details className="rchart__table">
        <summary className="mono">See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th>Country</th>
              <th>Group</th>
              <th>Get a pension</th>
              <th>Sent money</th>
            </tr>
          </thead>
          <tbody>
            {groups.flatMap((g) =>
              g.dots.map((d) => (
                <tr key={d.name}>
                  <td>{d.name}</td>
                  <td>{g.label}</td>
                  <td>{d.x}%</td>
                  <td>{d.y}%</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
