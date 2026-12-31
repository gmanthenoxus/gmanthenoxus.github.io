import { useEffect, useState } from 'react'
import './Toys.css'
import { clock, load, type Unit } from '../../lib/tenbyten'

export function TenByTen() {
  const [unit, setUnit] = useState<Unit>('kg')
  const [best, setBest] = useState('')
  const [rest, setRest] = useState(90)
  const [sets, setSets] = useState(0)
  const [until, setUntil] = useState<number | null>(null)
  const [now, setNow] = useState(0)

  // Counts to a moment in time, not in ticks, so it is still right after the phone locks.
  useEffect(() => {
    if (until === null) return
    const id = window.setInterval(() => {
      setNow(Date.now())
      if (Date.now() >= until) setUntil(null)
    }, 250)
    return () => window.clearInterval(id)
  }, [until])

  const plan = load(Number(best), unit)
  const resting = until === null ? 0 : Math.max(0, Math.ceil((until - now) / 1000))

  function finish() {
    const done = sets + 1
    setSets(done)
    if (done === 10) return setUntil(null)
    setNow(Date.now())
    setUntil(Date.now() + rest * 1000)
  }

  return (
    <div className="toy" data-lane="fitness">
      <h3>Ten sets of ten</h3>
      <p>German Volume Training. One lift, one weight, 100 reps.</p>
      <div className="toy__split">
        <div>
          <div className="toy__two">
            <label className="toy__field">
              <span className="mono">Your best single</span>
              <input
                type="number"
                inputMode="decimal"
                min="1"
                step="any"
                value={best}
                onChange={(e) => setBest(e.target.value)}
              />
            </label>
            <label className="toy__field">
              <span className="mono">Unit</span>
              <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
                <option>kg</option>
                <option>lb</option>
              </select>
            </label>
          </div>
          <fieldset className="toy__pick">
            <legend className="mono">Rest</legend>
            {[60, 90].map((s) => (
              <button key={s} type="button" className="toy__chip" aria-pressed={rest === s} onClick={() => setRest(s)}>
                {s} seconds
              </button>
            ))}
          </fieldset>
          {plan ? (
            <div role="status">
              <p className="toy__big">
                {plan.weight} {unit}
              </p>
              <p>
                {plan.weight < plan.bar
                  ? "That's lighter than the bar. Use dumbbells."
                  : plan.side.length === 0
                    ? 'Just the bar.'
                    : `${plan.bar} ${unit} bar, then ${plan.side.join(' + ')} on each side.`}
              </p>
            </div>
          ) : (
            <p role="status">{best ? "That number doesn't look right." : 'The most you can lift once. Put it in and get your weight.'}</p>
          )}
        </div>

        <div className="toy__panel">
          <div className="toy__sets" role="img" aria-label={`${sets} of 10 sets done`}>
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={i < sets ? 'is-done' : ''}>
                {i + 1}
              </span>
            ))}
          </div>
          <p className="toy__big" role="timer">
            {sets === 10 ? 'Done' : resting > 0 ? clock(resting) : `Set ${sets + 1}`}
          </p>
          <div className="toy__acts">
            <button type="button" className="btn" disabled={sets === 10} onClick={finish}>
              Set done
            </button>
            <button
              type="button"
              className="btn"
              disabled={sets === 0}
              onClick={() => {
                setSets(0)
                setUntil(null)
              }}
            >
              Start again
            </button>
          </div>
        </div>
      </div>
      <p className="toy__hint">
        The weight is 60% of your best single, rounded to plates. If you miss reps in the later sets, keep the weight until you
        don't.
      </p>
    </div>
  )
}
