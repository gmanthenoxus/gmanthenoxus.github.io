// Play with it: "Run the country". The reader changes the rules (tax, NI, the UC
// clawback) and watches what a security guard keeps from an extra hour. It turns the
// finding from a fact into something you can poke.

import { useState } from 'react'
import { RULES_2026, extraHourValue, gbp, type TaxRules } from '../../lib/takehome'

const pct = (n: number) => `${Math.round(n * 100)}%`

export function Sandbox({ hourly, weeklyHours }: { hourly: number; weeklyHours: number }) {
  const [rules, setRules] = useState<TaxRules>(RULES_2026)
  const set = (k: keyof TaxRules) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setRules({ ...rules, [k]: Number(e.target.value) / 100 })

  const real = extraHourValue(hourly, weeklyHours, RULES_2026, true)
  const now = extraHourValue(hourly, weeklyHours, rules, true)
  const nowNoUC = extraHourValue(hourly, weeklyHours, rules, false)
  const diff = now.kept - real.kept
  const changed = JSON.stringify(rules) !== JSON.stringify(RULES_2026)

  const sliders: { key: keyof TaxRules; label: string; min: number; max: number }[] = [
    { key: 'basicRate', label: 'Basic rate of income tax', min: 0, max: 40 },
    { key: 'niMainRate', label: 'National Insurance', min: 0, max: 15 },
    { key: 'ucTaper', label: 'UC clawback per £1 earned', min: 0, max: 100 },
  ]

  return (
    <section className="play raised sandbox">
      <span className="play__tag mono">Play with it</span>
      <h3 className="play__title">You run the country</h3>
      <p className="play__lede">Change the rules. Watch what a security guard on Universal Credit keeps from one extra hour.</p>

      <div className="sandbox__grid">
        <div className="sandbox__controls">
          {sliders.map((s) => (
            <label key={s.key}>
              <span className="sandbox__row">
                <span>{s.label}</span>
                <b className="mono">{pct(rules[s.key])}</b>
              </span>
              <input
                type="range"
                min={s.min}
                max={s.max}
                value={Math.round(rules[s.key] * 100)}
                onChange={set(s.key)}
              />
            </label>
          ))}
          <button className="btn" onClick={() => setRules(RULES_2026)} disabled={!changed}>
            Back to the real 2026 rules
          </button>
        </div>

        <div className="sandbox__result">
          <span className="mono">Kept from {gbp(hourly)}</span>
          <b className="sandbox__big">{gbp(now.kept)}</b>
          <div className="sandbox__meter" aria-hidden="true">
            <span style={{ width: `${Math.max(0, Math.min(100, (now.kept / hourly) * 100))}%` }} />
          </div>
          <p>
            {changed
              ? diff >= 0
                ? `${gbp(diff)} more than today.`
                : `${gbp(-diff)} less than today.`
              : 'This is today. Move something.'}
          </p>
          <p className="play__fine">Without UC, the same hour would keep {gbp(nowNoUC.kept)}.</p>
        </div>
      </div>
    </section>
  )
}
