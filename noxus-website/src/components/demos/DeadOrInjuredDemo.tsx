import { useState } from 'react'
import './Demos.css'
import { CODE_LENGTH, makeCode, markGuess, TRIES } from '../../lib/codebreak'

export function DeadOrInjuredDemo() {
  const [code, setCode] = useState(() => makeCode())
  const [guesses, setGuesses] = useState<string[]>([])
  const [typed, setTyped] = useState('')

  const won = guesses[guesses.length - 1] === code
  const over = won || guesses.length === TRIES
  const last = guesses.length > 0 ? markGuess(guesses[guesses.length - 1], code) : null

  const add = (d: string) => {
    if (!over && typed.length < CODE_LENGTH && !typed.includes(d)) setTyped(typed + d)
  }
  const guess = () => {
    if (over || typed.length < CODE_LENGTH) return
    setGuesses([...guesses, typed])
    setTyped('')
  }
  const again = () => {
    setCode(makeCode())
    setGuesses([])
    setTyped('')
  }

  const say = won
    ? `Cracked in ${guesses.length}. The real one has four digits.`
    : over
      ? `It was ${code}. Go again?`
      : last
        ? `${last.dead} dead, ${last.injured} injured. ${TRIES - guesses.length} left.`
        : ''

  return (
    <div
      className="demo demo--doi"
      role="group"
      aria-label="Play a small Dead or Injured"
      onKeyDown={(e) => {
        if (/^\d$/.test(e.key)) add(e.key)
        if (e.key === 'Backspace') setTyped(typed.slice(0, -1))
      }}
    >
      <div>
        <h2>Crack the code</h2>
        <p className="demo__lede">Three digits, no repeats, six tries.</p>
        <p style={{ marginTop: 14 }}>
          <b className="dead">Dead</b>: right number, right spot.
          <br />
          <b className="inj">Injured</b>: right number, wrong spot.
        </p>
        <p className="demo__say" role="status">
          {say}
        </p>
      </div>
      <div>
        <ol className="doi__rows">
          {Array.from({ length: TRIES }, (_, row) => {
            const done = guesses[row]
            const now = row === guesses.length && !over
            const digits = done ?? (now ? typed : '')
            const m = done ? markGuess(done, code) : null
            return (
              <li
                key={row}
                className={`doi__row ${now ? 'is-now' : ''} ${done && row === guesses.length - 1 ? 'is-new' : ''} ${done === code ? 'is-win' : ''}`}
              >
                {Array.from({ length: CODE_LENGTH }, (_, i) => (
                  <span key={i} className="doi__cell">
                    {digits[i] ?? ''}
                  </span>
                ))}
                {m && (
                  <span className="doi__marks">
                    <b className="dead">{m.dead} dead</b>
                    <b className="inj">{m.injured} injured</b>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
        <div className="doi__keys">
          {over ? (
            <button type="button" className="is-main is-full" onClick={again}>
              New code
            </button>
          ) : (
            <>
              {[...'1234567890'].map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={typed.includes(d) || typed.length === CODE_LENGTH}
                  onClick={() => add(d)}
                >
                  {d}
                </button>
              ))}
              <button type="button" className="is-wide" disabled={!typed} onClick={() => setTyped(typed.slice(0, -1))}>
                Delete
              </button>
              <button type="button" className="is-main" disabled={typed.length < CODE_LENGTH} onClick={guess}>
                Guess
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
