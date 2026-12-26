// Play with it, for the GTA 6 report: move Nigeria's wage, the console price and the
// naira rate, and watch the months change.

import { useState } from 'react'
import { gta6 } from '../../data/analyses'
import { MONTH_HOURS, count, naira, nigeriaTotal } from '../../lib/worktime'

const { inputs, uk } = gta6
const REAL = { wage: inputs.ngWageMonth, console: inputs.ps5Ng, fx: inputs.fx }
type Rules = typeof REAL

const monthsFor = (r: Rules) => nigeriaTotal(r.console, inputs.gameUs, r.fx) / r.wage

const sliders: { key: keyof Rules; label: string; min: number; max: number; step: number }[] = [
  { key: 'wage', label: 'Minimum wage a month', min: 30000, max: 1000000, step: 5000 },
  { key: 'console', label: 'PS5 price in the shop', min: 300000, max: 1800000, step: 1000 },
  { key: 'fx', label: 'Naira to the dollar (sets the game price)', min: 350, max: 2000, step: 0.5 },
]

export function WageSandbox() {
  const [rules, setRules] = useState<Rules>(REAL)
  const real = monthsFor(REAL)
  const now = monthsFor(rules)
  const diff = now - real
  const changed = sliders.some((s) => rules[s.key] !== REAL[s.key])
  const matchWage = (nigeriaTotal(rules.console, inputs.gameUs, rules.fx) / uk.hours) * MONTH_HOURS

  return (
    <section className="play raised sandbox">
      <span className="play__tag mono">Play with it</span>
      <h3 className="play__title">You run Nigeria</h3>
      <p className="play__lede">Move the wage, the shop price or the naira. How short can you make the wait?</p>

      <div className="sandbox__grid">
        <div className="sandbox__controls">
          {sliders.map((s) => (
            <label key={s.key}>
              <span className="sandbox__row">
                <span>{s.label}</span>
                <b className="mono">{naira(rules[s.key])}</b>
              </span>
              <input
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={rules[s.key]}
                onChange={(e) => setRules({ ...rules, [s.key]: Number(e.target.value) })}
              />
            </label>
          ))}
          <button className="btn" onClick={() => setRules(REAL)} disabled={!changed}>
            Back to December 2026
          </button>
        </div>

        <div className="sandbox__result" aria-live="polite">
          <span className="mono">Work for a PS5 and GTA 6</span>
          <b className="sandbox__big">{count(now, 'month')}</b>
          <div className="sandbox__meter" aria-hidden="true">
            <span style={{ width: `${Math.min(100, (now / real) * 100)}%` }} />
          </div>
          <p>
            {!changed
              ? 'This is December 2026. Move something.'
              : Math.abs(diff) < 0.05
                ? 'Same as December 2026.'
                : `${count(Math.abs(diff), 'month')} ${diff < 0 ? 'shorter' : 'longer'} than December 2026.`}
          </p>
          <p className="play__fine">
            To match the UK's {Math.round(uk.hours)} hours at these prices, the wage would have to be{' '}
            {naira(Math.round(matchWage / 10000) * 10000)} a month.
          </p>
        </div>
      </div>
    </section>
  )
}
