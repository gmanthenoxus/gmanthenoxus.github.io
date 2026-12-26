// What about you, for the GTA 6 report. The reader's pay gives their own hours, then
// the Nigerian hours at their pay, which is the comparison that makes 17 months land.

import { useId, useState } from 'react'
import { gta6 } from '../../data/analyses'
import { gbp, gbp0 } from '../../lib/takehome'
import { MONTH_HOURS, count, naira, usd } from '../../lib/worktime'

const { inputs, uk, ng, us } = gta6

const places = {
  UK: { total: uk.total, start: inputs.ukWageHour, per: 'hour', sign: '£', step: 0.01, money: gbp0, exact: gbp },
  US: { total: us.total, start: 15, per: 'hour', sign: '$', step: 0.01, money: (n: number) => usd(n, 0), exact: (n: number) => usd(n) },
  Nigeria: { total: ng.total, start: inputs.ngWageMonth, per: 'month', sign: '₦', step: 1000, money: naira, exact: naira },
} as const

type Place = keyof typeof places

export function YourWorkTime() {
  const id = useId()
  const [place, setPlace] = useState<Place>('UK')
  const [pay, setPay] = useState<string>(String(places.UK.start))
  const p = places[place]

  const typed = Number(pay)
  const hourly = Number.isFinite(typed) && typed > 0 ? (p.per === 'month' ? typed / MONTH_HOURS : typed) : 0
  const hours = hourly > 0 ? p.total / hourly : 0

  return (
    <section className="play raised">
      <span className="play__tag mono">What about you</span>
      <h3 className="play__title">Run your own numbers</h3>

      <div className="you__inputs">
        <fieldset className="you__places">
          <legend className="mono">Where you'd buy it</legend>
          {(Object.keys(places) as Place[]).map((name) => (
            <label key={name}>
              <input
                type="radio"
                name={`${id}-place`}
                checked={place === name}
                onChange={() => {
                  setPlace(name)
                  setPay(String(places[name].start))
                }}
              />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
        <label htmlFor={`${id}-pay`}>
          <span className="mono">Your pay {p.per === 'hour' ? 'an hour' : 'a month'}</span>
          <span className="you__money">
            <span aria-hidden="true">{p.sign}</span>
            <input
              id={`${id}-pay`}
              type="number"
              inputMode="decimal"
              min={0}
              step={p.step}
              value={pay}
              onChange={(e) => setPay(e.target.value)}
            />
          </span>
        </label>
      </div>

      {hours > 0 ? (
        <div className="you__out" aria-live="polite">
          <div>
            <b>{count(hours, 'hour')}</b>
            <span className="mono">Your work for a PS5 and GTA 6</span>
          </div>
          <div>
            <b>{count(hours / 8, 'day')}</b>
            <span className="mono">In 8-hour days</span>
          </div>
          {p.per === 'month' ? (
            <div>
              <b>{count(hours / MONTH_HOURS, 'month')}</b>
              <span className="mono">In months of pay</span>
            </div>
          ) : (
            <div>
              <b>{p.money(ng.hours * hourly)}</b>
              <span className="mono">Your pay for the {count(ng.hours, 'hour')} it takes in Nigeria</span>
            </div>
          )}
        </div>
      ) : (
        <p aria-live="polite">Type your pay to see your hours.</p>
      )}
      <p className="play__fine">
        Before tax. {p.exact(p.total)} for both{place === 'US' ? ', before sales tax' : ''}.
        {p.per === 'month' && ' A month is 173 hours, or 40 a week.'}
      </p>
    </section>
  )
}
