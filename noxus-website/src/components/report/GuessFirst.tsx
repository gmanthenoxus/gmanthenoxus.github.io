// Guess first. The reader commits to a number before the answer appears, then sees
// their guess next to the real one. Committing first is what makes the reveal land.
// Generic: any report can use it with a question, a range and an answer.

import { useId, useState, type ReactNode } from 'react'

export function GuessFirst({
  question,
  min,
  max,
  step,
  start,
  answer,
  format,
  verdict,
  children,
}: {
  question: string
  min: number
  max: number
  step: number
  start: number
  answer: number
  format: (n: number) => string
  verdict: (guess: number, answer: number) => string
  children?: ReactNode
}) {
  const id = useId()
  const [guess, setGuess] = useState(start)
  const [locked, setLocked] = useState(false)
  const pct = (v: number) => ((v - min) / (max - min)) * 100

  return (
    <section className="play raised" aria-live="polite">
      <span className="play__tag mono">Guess first</span>
      <label htmlFor={id} className="play__q">
        {question}
      </label>

      <div className="guess__readout">{format(guess)}</div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={guess}
        disabled={locked}
        onChange={(e) => setGuess(Number(e.target.value))}
        className="guess__slider"
      />

      {!locked ? (
        <button className="btn btn--play" onClick={() => setLocked(true)}>
          Lock it in
        </button>
      ) : (
        <div className="guess__reveal">
          <div className="guess__track" aria-hidden="true">
            <span className="guess__pin guess__pin--you" style={{ left: `${pct(guess)}%` }}>
              You {format(guess)}
            </span>
            <span className="guess__pin guess__pin--real" style={{ left: `${pct(answer)}%` }}>
              Real {format(answer)}
            </span>
          </div>
          <p className="guess__verdict">{verdict(guess, answer)}</p>
          {children}
          <button
            className="btn"
            onClick={() => {
              setLocked(false)
              setGuess(start)
            }}
          >
            Guess again
          </button>
        </div>
      )}
    </section>
  )
}
