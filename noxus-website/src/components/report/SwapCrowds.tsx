// The picture for the driving test report: a road with two cars on it, one for a centre
// where few people pass and one where many do. The space between them is the gap in pass
// rates. The reader moves the cars to where they think they'd sit with the same people in
// each. On the reveal the passengers swap over and the cars settle at the real answer.

import { useId, useState } from 'react'
import { headline } from '../../data/drivingCentres'
import { useReveal } from '../../lib/reveal'
import './Picture.css'
import './SwapCrowds.css'

const START = Math.round(headline.gap)
const ANSWER = Math.round(headline.after)
const MIDDLE = (headline.low + headline.high) / 2
const WALK = 1400
const END = 2300
const x = (rate: number) => 40 + ((rate - 38) / 26) * 400

const CROWD = [0, 1, 2, 3, 4]

function Car({ at, y, cls, label }: { at: number; y: number; cls: string; label: string }) {
  return (
    <g transform={`translate(${at} ${y})`} className={`road__car ${cls}`}>
      <text x="0" y="-48" textAnchor="middle" className="road__label">
        {label}
      </text>
      <path d="M-44 6V-10Q-44 -16 -36 -17L-26 -19L-14 -36H16L28 -19L38 -16Q44 -14 44 -8V6Z" />
      <path d="M-18 -20L-9 -31H0V-20ZM5 -20V-31H13L21 -20Z" className="road__glass" />
      <circle cx="-24" cy="7" r="9" className="road__wheel" />
      <circle cx="24" cy="7" r="9" className="road__wheel" />
    </g>
  )
}

export function SwapCrowds() {
  const [guess, setGuess] = useState(8)
  const [locked, setLocked] = useState(false)
  const id = useId()
  const { t, play, skip, reset } = useReveal(END)
  const done = locked && t >= END

  const walked = locked ? Math.min(1, Math.max(0, (t - 300) / (WALK - 300))) : 0
  const settle = Math.min(1, Math.max(0, (t - WALK) / (END - WALK)))
  const gap = !locked ? guess : START + (ANSWER - START) * settle
  const low = x(MIDDLE - gap / 2)
  const high = x(MIDDLE + gap / 2)
  const off = Math.abs(guess - ANSWER)

  return (
    <section className="picture wide" aria-label="Guess first">
      <div className="road" onClick={() => locked && skip()}>
        <svg
          viewBox="0 56 480 344"
          role="img"
          aria-label={
            done
              ? `Two cars on a road, ${ANSWER} points apart after the people swapped over`
              : `Two cars on a road, ${Math.round(gap)} points apart`
          }
        >
          <path d="M0 70H480V178H0ZM0 222H480V330H0Z" className="road__tarmac" />
          <path d="M16 170H480M16 322H480" className="road__dashes" />
          <Car at={high} y={150} cls="is-high" label="High centre" />
          <Car at={low} y={302} cls="is-low" label="Low centre" />
          {CROWD.map((i) => {
            const side = (i - 2) * 17
            const up = 199 - 7 + (1 - walked) * -2
            const a = [x(headline.high) + side, x(headline.low) + side]
            return (
              <g key={i}>
                <g transform={`translate(${a[0] + (a[1] - a[0]) * walked} ${up})`} className="road__person is-high">
                  <circle cy="-8" r="5" />
                  <path d="M-7 8C-7 -4 7 -4 7 8Z" />
                </g>
                <g transform={`translate(${a[1] + (a[0] - a[1]) * walked} ${up + 14})`} className="road__person is-low">
                  <circle cy="-8" r="5" />
                  <path d="M-7 8C-7 -4 7 -4 7 8Z" />
                </g>
              </g>
            )
          })}
          <path d={`M${low} 352V366H${high}V352`} className="road__gap" />
          <text x={(low + high) / 2} y="392" textAnchor="middle" className="road__points">
            {Math.round(gap)} points apart
          </text>
        </svg>
      </div>

      <div className="picture__side">
        {!locked ? (
          <>
            <label htmlFor={`${id}r`} className="picture__q">
              At a high centre, {Math.round(headline.high)} in 100 tests are passes. A low one is {START} points behind.
              Give both the same mix of ages, men and women, and first attempts. How far apart are they now?
            </label>
            <div className="guess__readout">{guess} points</div>
            <input
              id={`${id}r`}
              type="range"
              min={0}
              max={20}
              value={guess}
              aria-valuetext={`${guess} points apart`}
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
                  <h2>Still {ANSWER} points</h2>
                  <p>
                    {off <= 1
                      ? 'Spot on. Swapping the people hardly moved it.'
                      : `You were ${off} too ${guess < ANSWER ? 'low' : 'high'}. Swapping the people hardly moved it.`}
                  </p>
                </>
              )}
            </div>
            <div className="picture__actions">
              <button
                className="btn btn--play"
                onClick={() => {
                  setLocked(false)
                  reset()
                }}
              >
                Guess again
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
