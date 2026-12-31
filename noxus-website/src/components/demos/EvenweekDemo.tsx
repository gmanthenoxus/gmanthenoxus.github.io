import { useState } from 'react'
import './Demos.css'
import { hoursNeeded, RULES_2026 } from '../../lib/takehome'

const SHIFT = 8

export function EvenweekDemo() {
  const [rate, setRate] = useState('15.32')
  const [cost, setCost] = useState('1600')

  const ready = Number(rate) > 0 && cost.trim() !== '' && Number(cost) >= 0
  const hours = ready ? hoursNeeded(Number(rate), Number(cost), RULES_2026) : null
  const shifts = hours === null ? 0 : Math.ceil(hours / SHIFT)

  return (
    <div className="demo demo--ev" role="group" aria-label="Try a small Evenweek">
      <div>
        <h2>How many hours do you need this week?</h2>
        <p className="demo__lede">Put in your pay and what your month costs. It works out the hours, after tax.</p>
      </div>
      <div className="ev">
        <div className="ev__fields">
          <label>
            Pay an hour (£)
            <input type="number" inputMode="decimal" min="1" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} />
          </label>
          <label>
            Your month (£)
            <input type="number" inputMode="decimal" min="0" step="10" value={cost} onChange={(e) => setCost(e.target.value)} />
          </label>
        </div>
        <div className="ev__out">
          <div role="status">
            {!ready ? (
              'Add your pay and what your month costs.'
            ) : hours === null ? (
              "There aren't enough hours in a week at that rate."
            ) : (
              <>
                <b>{hours.toFixed(1)}</b> hours a week covers it
              </>
            )}
          </div>
          {hours !== null && shifts > 0 && (
            <>
              <div className="ev__shifts" aria-hidden="true">
                {Array.from({ length: shifts }, (_, i) => (
                  <span key={i} className="ev__shift">
                    <i style={{ transform: `scaleX(${Math.min(1, (hours - i * SHIFT) / SHIFT)})` }} />
                  </span>
                ))}
              </div>
              <p className="demo__fine">One box is an 8-hour shift.</p>
            </>
          )}
        </div>
        <p className="demo__fine">England, Wales and NI tax, 2026/27. A guide, not a payslip.</p>
      </div>
    </div>
  )
}
