// Play with it, black tax version: "Test the hunch". The reader chooses which parts of
// the world count and sees whether fewer pensions goes with more family money there.

import { useId, useState } from 'react'
import { countries, type CountryRow, type RegionId } from '../../data/blackTaxCountries'
import { rankCorrelation } from '../../lib/rank'
import { useDims } from './Charts'

const regions: { id: RegionId; name: string }[] = [
  { id: 'africa', name: 'Sub-Saharan Africa' },
  { id: 'europe', name: 'Europe and Central Asia' },
  { id: 'latin', name: 'Latin America and Caribbean' },
  { id: 'eastasia', name: 'East Asia and Pacific' },
  { id: 'mena', name: 'Middle East, North Africa, Afghanistan, Pakistan' },
  { id: 'southasia', name: 'South Asia' },
]

const ALL = regions.map((r) => r.id)

// Below this a pattern is mostly luck, so the block says so instead of giving a verdict.
const MIN_COUNTRIES = 10

function verdict(rows: CountryRow[]): { head: string; line: string } {
  const r = rankCorrelation(
    rows.map((c) => c.pension),
    rows.map((c) => c.sent),
  )
  if (rows.length < MIN_COUNTRIES || r === null)
    return { head: 'Too few countries to tell', line: 'Add another region.' }
  if (Math.abs(r) < 0.2)
    return { head: 'Barely any link', line: 'Knowing how many people get a pension tells you almost nothing about who sends money.' }
  const strength = Math.abs(r) < 0.4 ? 'weak' : 'medium'
  return r < 0
    ? { head: `A ${strength} link, the way I expected`, line: 'Fewer pensions goes with more people sending money.' }
    : { head: `A ${strength} link, the opposite way`, line: 'More pensions goes with more people sending money.' }
}

const H = 340
const PAD = { top: 30, right: 14, bottom: 48, left: 40 }
const Y_MAX = 60

export function HunchTest() {
  const findId = useId()
  const [on, setOn] = useState<RegionId[]>(ALL)
  const [picked, setPicked] = useState('')
  const [ref, { w }] = useDims()

  const rows = countries.filter((c) => on.includes(c.region))
  const current = rows.find((c) => c.name === picked)
  const v = verdict(rows)

  const x = (n: number) => PAD.left + (n / 100) * (w - PAD.left - PAD.right)
  const y = (n: number) => H - PAD.bottom - (n / Y_MAX) * (H - PAD.top - PAD.bottom)

  const toggle = (id: RegionId) => setOn(on.includes(id) ? on.filter((r) => r !== id) : [...on, id])

  return (
    <section className="play raised">
      <span className="play__tag mono">Play with it</span>
      <h3 className="play__title">Test the hunch</h3>
      <p className="play__lede">Pick which parts of the world count. Then try them one at a time.</p>

      <fieldset className="hunch__regions">
        <legend>Regions</legend>
        {regions.map((r) => (
          <label key={r.id}>
            <input type="checkbox" checked={on.includes(r.id)} onChange={() => toggle(r.id)} />
            {r.name}
          </label>
        ))}
      </fieldset>

      <div className="hunch__verdict" aria-live="polite">
        <b>{v.head}</b>
        <span>
          {rows.length} {rows.length === 1 ? 'country' : 'countries'}. {v.line}
        </span>
      </div>

      <div className="hunch__find">
        <label htmlFor={findId}>Find a country</label>
        <select id={findId} value={current ? picked : ''} onChange={(e) => setPicked(e.target.value)}>
          <option value="">Choose one</option>
          {rows.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
      </div>
      <p className="hunch__picked" aria-live="polite">
        {current
          ? `${current.name}: ${Math.round(current.pension)}% of older people get a pension, ${Math.round(current.sent)}% of adults sent money.`
          : 'Or tap a dot.'}
      </p>

      <figure className="rchart" ref={ref}>
        <svg
          width={w}
          height={H}
          viewBox={`0 0 ${w} ${H}`}
          role="img"
          aria-label="Each dot is a country: older people with a pension along the bottom, adults who sent money to family or friends up the side"
        >
          {[0, 20, 40, 60].map((t) => (
            <g key={`y${t}`}>
              <line x1={PAD.left} x2={w - PAD.right} y1={y(t)} y2={y(t)} className="rchart__grid" />
              <text x={PAD.left - 6} y={y(t) + 4} textAnchor="end" className="rchart__tick">
                {t}%
              </text>
            </g>
          ))}
          {[0, 25, 50, 75, 100].map((t) => (
            <text key={`x${t}`} x={x(t)} y={H - PAD.bottom + 20} textAnchor={t === 100 ? 'end' : 'middle'} className="rchart__tick">
              {t}%
            </text>
          ))}
          <text x={0} y={14} className="hunch__axis">
            Adults who sent money to family or friends
          </text>
          <text x={w - PAD.right} y={H - 6} textAnchor="end" className="hunch__axis">
            Older people who get a pension
          </text>
          {/* The chosen dot is drawn last so a neighbour never covers it. */}
          {[...rows].sort((a, b) => Number(a.name === picked) - Number(b.name === picked)).map((c) => (
            <g key={c.name} onMouseEnter={() => setPicked(c.name)} onClick={() => setPicked(c.name)}>
              <circle cx={x(c.pension)} cy={y(c.sent)} r={11} fill="transparent" />
              <circle
                cx={x(c.pension)}
                cy={y(c.sent)}
                r={c.name === picked ? 8 : 5}
                className={`hunch__dot ${c.name === picked ? 'is-on' : ''}`}
              />
            </g>
          ))}
        </svg>
        <details className="rchart__table">
          <summary className="mono">See the numbers</summary>
          <table>
            <thead>
              <tr>
                <th>Country</th>
                <th>Get a pension</th>
                <th>Sent money</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td>{c.pension}%</td>
                  <td>{c.sent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figure>
      <button className="btn" onClick={() => setOn(ALL)} disabled={on.length === ALL.length}>
        All regions
      </button>
    </section>
  )
}
