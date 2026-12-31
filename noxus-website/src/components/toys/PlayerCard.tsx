import { useCallback, useMemo, useState } from 'react'
import './Toys.css'
import { CARD_URL, CardImage } from './CardImage'
import { drawPlayerCard } from '../../cards/playerCard'
import { CEILING, describe, FLOOR, FRAMES, left, POOL, setSlot, SLOTS, startValues } from '../../lib/builder'

export function PlayerCard() {
  const [frame, setFrame] = useState(FRAMES[0])
  const [values, setValues] = useState(startValues)
  const [done, setDone] = useState(false)

  const points = left(values, frame)
  const build = useMemo(() => (done ? describe(values, frame) : null), [done, values, frame])
  const compare = build && `More ${build.top.slot} than ${build.top.beats} in 100 random ${frame.name}s`

  const draw = useCallback(
    () =>
      drawPlayerCard({
        sport: 'Basketball',
        frame: frame.name,
        name: build?.name ?? '',
        overall: build?.overall ?? 0,
        slots: SLOTS.map((label, i) => ({ label, value: values[i] })),
        percentile: compare ?? '',
        url: CARD_URL,
      }),
    [build, compare, frame, values],
  )

  if (build && compare) {
    return (
      <div className="toy" data-lane="sports">
        <h3 tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
          {build.name}
        </h3>
        <div className="toy__split">
          <div>
            <p className="toy__say">{build.tell}</p>
            <h4>What you do have</h4>
            <ul className="toy__list">
              {build.bag.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>
              Overall {build.overall}. {compare}, out of 2,000 this page made up.
            </p>
            <div className="toy__acts">
              <button type="button" className="btn" onClick={() => setDone(false)}>
                Change it
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setValues(startValues())
                  setDone(false)
                }}
              >
                Start again
              </button>
            </div>
          </div>
          <CardImage draw={draw} label={`Player card: ${build.name}, overall ${build.overall}`} file={build.name} />
        </div>
      </div>
    )
  }

  return (
    <div className="toy" data-lane="sports">
      <h3>Build a player</h3>
      <p>You get {POOL} points and eight places to put them. What you skip decides your name.</p>

      <fieldset className="toy__pick">
        <legend className="mono">Body</legend>
        {FRAMES.map((f) => (
          <button
            key={f.name}
            type="button"
            className="toy__chip"
            aria-pressed={f === frame}
            onClick={() => {
              setFrame(f)
              // Prices change with the body, so what was affordable might not be any more.
              setValues(startValues())
            }}
          >
            {f.name}
          </button>
        ))}
      </fieldset>
      <p className="toy__hint">{frame.line}</p>

      <p className="toy__points" role="status">
        <b>{points}</b> points left
      </p>

      <div className="toy__sliders">
        {SLOTS.map((slot, i) => (
          <label key={slot} className="toy__slider">
            <span>{slot}</span>
            <b aria-hidden="true">{values[i]}</b>
            <input
              type="range"
              min={FLOOR}
              max={CEILING}
              value={values[i]}
              onChange={(e) => setValues((v) => setSlot(v, i, Number(e.target.value), frame))}
            />
          </label>
        ))}
      </div>

      <div className="toy__acts">
        <button type="button" className="btn" disabled={points > 0} onClick={() => setDone(true)}>
          {points > 0 ? `Spend ${points} more` : 'Name my player'}
        </button>
        <button type="button" className="btn" onClick={() => setValues(startValues())}>
          Reset
        </button>
      </div>
    </div>
  )
}
