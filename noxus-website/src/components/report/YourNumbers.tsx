// What about you. The reader puts in their own rate and hours and gets their own
// answer. Uses the same maths as the sandbox (lib/takehome.ts).

import { useId, useState } from 'react'
import { RULES_2026, extraHourValue, gbp, netAnnual } from '../../lib/takehome'

export function YourNumbers({ defaultHourly, defaultHours }: { defaultHourly: number; defaultHours: number }) {
  const ids = { rate: useId(), hours: useId(), extra: useId() }
  const [hourly, setHourly] = useState(defaultHourly)
  const [hours, setHours] = useState(defaultHours)
  const [extra, setExtra] = useState(8)
  const [uc, setUc] = useState(false)

  const safeRate = Number.isFinite(hourly) && hourly > 0 ? hourly : 0
  const safeHours = Number.isFinite(hours) && hours > 0 ? Math.min(hours, 100) : 0
  const v = extraHourValue(safeRate, safeHours, RULES_2026, uc)
  const weekNow = netAnnual(safeRate * safeHours * 52, RULES_2026) / 52
  const extraTotal = v.kept * extra

  return (
    <section className="play raised">
      <span className="play__tag mono">What about you</span>
      <h3 className="play__title">Run your own numbers</h3>

      <div className="you__inputs">
        <label htmlFor={ids.rate}>
          <span className="mono">Your hourly rate</span>
          <span className="you__money">
            <span aria-hidden="true">£</span>
            <input
              id={ids.rate}
              type="number"
              inputMode="decimal"
              min={0}
              step={0.01}
              value={hourly}
              onChange={(e) => setHourly(Number(e.target.value))}
            />
          </span>
        </label>
        <label htmlFor={ids.hours}>
          <span className="mono">Hours a normal week</span>
          <input
            id={ids.hours}
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
          />
        </label>
        <label htmlFor={ids.extra}>
          <span className="mono">Extra hours: {extra}</span>
          <input id={ids.extra} type="range" min={1} max={24} value={extra} onChange={(e) => setExtra(Number(e.target.value))} />
        </label>
        <label className="you__toggle">
          <input type="checkbox" checked={uc} onChange={(e) => setUc(e.target.checked)} />
          <span>I get Universal Credit</span>
        </label>
      </div>

      <div className="you__out">
        <div>
          <b>{gbp(v.kept)}</b>
          <span className="mono">You keep per extra hour</span>
        </div>
        <div>
          <b>{gbp(extraTotal)}</b>
          <span className="mono">From {extra} extra hours</span>
        </div>
        <div>
          <b>{gbp(weekNow)}</b>
          <span className="mono">Normal week, after tax and NI</span>
        </div>
      </div>
      <p className="play__fine">
        Rough guide, not a payslip. England, Wales and NI tax bands, 2026/27. Ignores pension, student loan and your UC
        work allowance.
      </p>
    </section>
  )
}
