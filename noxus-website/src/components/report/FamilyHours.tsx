// What about you, black tax version. Turns the two ways of paying, the payslip and the
// phone call, into the same unit: hours of the reader's own month. Uses lib/takehome.ts.

import { useId, useState } from 'react'
import { NLW_2026, RULES_2026, gbp, nationalInsurance, netAnnual } from '../../lib/takehome'

const clean = (n: number, max: number) => (Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0)
const hrs = (n: number) => `${n.toFixed(1)} hrs`

export function FamilyHours() {
  const ids = { rate: useId(), hours: useId(), family: useId() }
  const [hourly, setHourly] = useState(NLW_2026)
  const [hours, setHours] = useState(40)
  const [family, setFamily] = useState(100)

  const rate = clean(hourly, 1000)
  const week = clean(hours, 100)
  const sent = clean(family, 100000)

  const monthHours = (week * 52) / 12
  const gross = rate * week * 52
  const ni = nationalInsurance(gross, RULES_2026) / 12
  const net = netAnnual(gross, RULES_2026) / 12

  // NI comes off before pay lands, so it is counted at the full rate. Family money comes
  // out of what is left, so each hour is only worth its after-tax value.
  const niHours = rate > 0 ? ni / rate : 0
  const familyHours = net > 0 ? sent / (net / monthHours) : 0

  return (
    <section className="play raised">
      <span className="play__tag mono">What about you</span>
      <h3 className="play__title">How many hours do you work for family?</h3>

      <div className="you__inputs">
        <label htmlFor={ids.rate}>
          <span className="mono">Your hourly rate</span>
          <span className="you__money">
            <span aria-hidden="true">£</span>
            <input id={ids.rate} type="number" inputMode="decimal" min={0} step={0.01} value={hourly} onChange={(e) => setHourly(Number(e.target.value))} />
          </span>
        </label>
        <label htmlFor={ids.hours}>
          <span className="mono">Hours a normal week</span>
          <input id={ids.hours} type="number" inputMode="decimal" min={0} max={100} value={hours} onChange={(e) => setHours(Number(e.target.value))} />
        </label>
        <label htmlFor={ids.family}>
          <span className="mono">To family each month</span>
          <span className="you__money">
            <span aria-hidden="true">£</span>
            <input id={ids.family} type="number" inputMode="decimal" min={0} step={10} value={family} onChange={(e) => setFamily(Number(e.target.value))} />
          </span>
        </label>
      </div>

      <div className="you__out" aria-live="polite">
        <div>
          <b>{hrs(familyHours)}</b>
          <span className="mono">A month for family</span>
        </div>
        <div>
          <b>{hrs(niHours)}</b>
          <span className="mono">A month for National Insurance</span>
        </div>
        <div>
          <b>{gbp(sent * 12)}</b>
          <span className="mono">To family in a year</span>
        </div>
      </div>
      {sent > net && <p className="guess__verdict">That's more than your take-home pay of {gbp(net)} a month.</p>}
      <p className="play__fine">
        Rough guide, not a payslip. UK National Insurance and the tax bands for England, Wales and NI, 2026/27. National
        Insurance counts towards the State Pension and some benefits. Ignores workplace pension and student loan.
      </p>
    </section>
  )
}
