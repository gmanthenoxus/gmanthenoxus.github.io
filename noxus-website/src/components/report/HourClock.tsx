// The picture for the shift-pay report: one paid hour drawn as a clock. The reader drags
// the hand to guess how many minutes' pay a guard keeps, locks it in, and the takers colour
// in their share of the face. The clock stays whole and round the whole way through.

import { useRef, useState } from 'react'
import { useReveal } from '../../lib/reveal'
import { gbp } from '../../lib/takehome'
import './Picture.css'
import './HourClock.css'

const C = 220
const R = 170
const REST = 100
const CUT = 600
const PAUSE = 250

const angle = (min: number) => (min / 60) * 2 * Math.PI - Math.PI / 2
const at = (min: number, r: number) => [C + r * Math.cos(angle(min)), C + r * Math.sin(angle(min))]

function wedge(from: number, to: number) {
  const [x1, y1] = at(from, R)
  const [x2, y2] = at(to, R)
  return `M${C} ${C}L${x1} ${y1}A${R} ${R} 0 ${to - from > 30 ? 1 : 0} 1 ${x2} ${y2}Z`
}

function Slice({ from, to, className, label }: { from: number; to: number; className: string; label?: string }) {
  if (to - from < 0.05) return null
  const [x, y] = at((from + to) / 2, 118)
  return (
    <g className={className}>
      {to - from > 59.95 ? (
        <circle cx={C} cy={C} r={R} className="clock__slice" />
      ) : (
        <path d={wedge(from, to)} className="clock__slice" />
      )}
      {label && (
        <text x={x} y={y + 11} textAnchor="middle" className="clock__min">
          {label}
        </text>
      )}
    </g>
  )
}

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const easeOut = (n: number) => 1 - (1 - n) ** 3

const ticks = Array.from({ length: 60 }, (_, i) => i)

export function HourClock({ hourly, afterTaxNI, afterUC }: { hourly: number; afterTaxNI: number; afterUC: number }) {
  const [guess, setGuess] = useState(40)
  const [locked, setLocked] = useState(false)
  const [onUC, setOnUC] = useState(true)
  const dial = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  const kept = onUC ? afterUC : afterTaxNI
  const minutes = (money: number) => (money / hourly) * 60
  const mine = minutes(kept)
  const takers = [
    { name: 'Tax and NI', money: hourly - afterTaxNI, className: 'clock__slice--tax' },
    ...(onUC ? [{ name: 'UC clawback', money: afterTaxNI - afterUC, className: 'clock__slice--uc' }] : []),
  ]
  const end = REST + takers.length * (CUT + PAUSE)
  const { t, play, skip, reset } = useReveal(end)
  const done = locked && t >= end

  function aim(e: React.PointerEvent) {
    if (!dragging.current || !dial.current) return
    const box = dial.current.getBoundingClientRect()
    const x = e.clientX - box.left - box.width / 2
    const y = e.clientY - box.top - box.height / 2
    let min = Math.round((Math.atan2(y, x) / (2 * Math.PI)) * 60 + 75) % 60
    // Past the top the hand stops at 60 or 0 instead of wrapping round to the other end.
    if (guess > 45 && min < 15) min = 60
    if (guess < 15 && min > 45) min = 0
    setGuess(min)
  }

  // Where each taker has got to at time t.
  let from = mine
  let eatenTo = mine
  let left = hourly
  const cuts = takers.map((taker, i) => {
    const start = REST + i * (CUT + PAUSE)
    const cut = easeOut(clamp((t - start) / CUT))
    const size = minutes(taker.money)
    const slice = { ...taker, from, to: from + size * cut, landed: t > start + CUT }
    if (cut > 0) eatenTo = slice.to
    from += size
    left -= taker.money * cut
    return slice
  })

  const off = Math.round(mine) - guess
  const verdict =
    Math.abs(off) <= 1
      ? 'Spot on. You have either done this maths before or lived it.'
      : off < 0
        ? `You said ${guess}. ${onUC ? 'Tax, NI and the UC clawback take' : 'Tax and NI take'} more than that.`
        : `You said ${guess}. ${onUC ? 'Bleak instincts, but not quite that bleak.' : 'Without the clawback they keep more.'}`

  return (
    <section className="picture wide" aria-label="Guess first">
      <svg
        ref={dial}
        viewBox="0 0 440 440"
        className="clock__dial"
        role="img"
        aria-label={
          done
            ? `Clock face: ${Math.round(mine)} of 60 minutes kept`
            : locked
              ? 'Clock face, minutes being taken'
              : `Clock face with your guess at ${guess} minutes`
        }
        onClick={() => locked && skip()}
      >
        <circle cx="226" cy="227" r="204" className="clock__shadow" />
        <circle cx={C} cy={C} r="204" className="clock__face" />
        {!locked && <Slice from={0} to={guess} className="clock__slice--mine" />}
        {locked && (
          <>
            {/* One green slice that shrinks. Drawing it in pieces would show the cut lines,
                and so the answer, before anything had moved. */}
            <Slice
              from={eatenTo - 60}
              to={mine}
              className="clock__slice--mine"
              label={done ? String(Math.round(mine)) : undefined}
            />
            {cuts.map((c) => (
              <Slice
                key={c.name}
                from={c.from}
                to={c.to}
                className={c.className}
                label={c.landed ? String(Math.round(minutes(c.money))) : undefined}
              />
            ))}
          </>
        )}
        {ticks.map((i) => {
          const [x1, y1] = at(i, 196)
          const [x2, y2] = at(i, i % 5 ? 186 : 174)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="clock__tick" strokeWidth={i % 5 ? 2.5 : 6} />
        })}
        <g transform={`rotate(${guess * 6} ${C} ${C})`}>
          <line x1={C} y1={C} x2={C} y2="54" className="clock__hand" />
          <circle
            cx={C}
            cy="66"
            r="25"
            className={`clock__grip ${locked ? '' : 'is-live'}`}
            onPointerDown={(e) => {
              if (locked) return
              dragging.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={aim}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </g>
        <circle cx={C} cy={C} r="62" className="clock__hub" />
        <text x={C} y="232" textAnchor="middle" className="clock__money">
          {gbp(left)}
        </text>
      </svg>

      <div className="picture__side">
        {!locked ? (
          <>
            <label htmlFor="clock-guess" className="picture__q">
              A security guard on Universal Credit picks up one extra hour at {gbp(hourly)}. How many minutes' pay do
              they keep?
            </label>
            <div className="guess__readout">{guess} min</div>
            <input
              id="clock-guess"
              type="range"
              min={0}
              max={60}
              value={guess}
              aria-valuetext={`${guess} minutes`}
              onChange={(e) => setGuess(Number(e.target.value))}
            />
            <button
              className="btn btn--play"
              onClick={() => {
                setLocked(true)
                play()
              }}
            >
              Lock it in
            </button>
          </>
        ) : (
          <>
            <div aria-live="polite" className="picture__answer">
              {done && (
                <>
                  <h2>They keep {Math.round(mine)} minutes</h2>
                  <p>{verdict}</p>
                </>
              )}
            </div>
            <ul className="picture__list">
              {cuts.map((c) => (
                <li key={c.name} className={c.landed ? 'is-in' : ''}>
                  <i className={c.className} />
                  <b>{Math.round(minutes(c.money))} min</b>
                  <span>
                    {c.name}, {gbp(c.money)}
                  </span>
                </li>
              ))}
              <li className={done ? 'is-in' : ''}>
                <i className="clock__slice--mine" />
                <b>{Math.round(mine)} min</b>
                <span>What's left, {gbp(kept)}</span>
              </li>
            </ul>
            <div className="picture__actions">
              <button
                className="btn btn--play"
                onClick={() => {
                  setLocked(false)
                  setOnUC(true)
                  reset()
                }}
              >
                Guess again
              </button>
              <button
                className="btn"
                onClick={() => {
                  setOnUC(!onUC)
                  play()
                }}
              >
                {onUC ? 'Without Universal Credit' : 'With Universal Credit'}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
