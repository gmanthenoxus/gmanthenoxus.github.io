// The picture for the black tax report: a phone with 100 people in it. The reader taps how
// many they think sent money to family or friends, then the ones who did light up.
// Afterwards the same phone shows any other country.
//
// The people who light up are a count out of 100, not a map of who they are.

import { useId, useState } from 'react'
import { countries } from '../../data/blackTaxCountries'
import { useReveal } from '../../lib/reveal'
import './Picture.css'
import './PhonePeople.css'

const PEOPLE = Array.from({ length: 100 }, (_, i) => i)
const RING = 700
const PER_PERSON = 45

const byName = (name: string) => countries.find((c) => c.name === name)

export interface PhonePeopleProps {
  /** the country the question is about */
  asked: string
  /** the one the reader is told about first, to guess against */
  known: string
}

export function PhonePeople({ asked, known }: PhonePeopleProps) {
  const [guess, setGuess] = useState(20)
  const [locked, setLocked] = useState(false)
  const [name, setName] = useState(asked)
  const id = useId()

  const start = byName(known)!
  const country = byName(name)!
  const answer = Math.round(country.sent)
  const end = RING + answer * PER_PERSON
  const { t, play, skip, reset } = useReveal(end)
  const done = locked && t >= end

  const lit = !locked ? guess : done ? answer : Math.max(0, Math.floor((t - RING) / PER_PERSON))
  const ringing = locked && t < RING

  const off = Math.abs(guess - answer)
  const verdict =
    name !== asked
      ? `${Math.round(country.pension)} in 100 older people there get a pension.`
      : off <= 3
        ? 'Spot on. The pension changed very little.'
        : `You were ${off} too ${guess < answer ? 'low' : 'high'}. It's nearly the same as ${start.name}.`

  const show = (next: string) => {
    setName(next)
    play()
  }

  return (
    <section className="picture wide" aria-label="Guess first">
      <div className={`phone ${ringing ? 'is-ringing' : ''}`} onClick={() => locked && skip()}>
        <svg
          viewBox="0 0 360 440"
          role="img"
          aria-label={
            done
              ? `A phone with 100 people in ${name} on it. ${answer} of them sent money.`
              : `A phone with 100 people in ${name} on it`
          }
        >
          <g className="phone__waves">
            <path d="M42 158c-18 36-18 88 0 124M24 134c-26 50-26 122 0 172" />
            <path d="M318 158c18 36 18 88 0 124M336 134c26 50 26 122 0 172" />
          </g>
          <g className="phone__body">
            <rect x="56" y="8" width="248" height="424" rx="30" className="phone__case" />
            <rect x="68" y="40" width="224" height="356" rx="10" className="phone__screen" />
            <path d="M158 24h44M166 414h28" className="phone__detail" />
            <text x="180" y="76" textAnchor="middle" className="phone__name" textLength={name.length > 15 ? 204 : undefined} lengthAdjust="spacingAndGlyphs">
              {name}
            </text>
            <text x="180" y="98" textAnchor="middle" className="phone__sub">
              100 people
            </text>
            {PEOPLE.map((i) => (
              <g
                key={i}
                transform={`translate(${80 + (i % 10) * 20} ${114 + Math.floor(i / 10) * 27})`}
                className={`phone__person ${i < lit ? (locked ? 'is-sent' : 'is-guess') : ''}`}
                onClick={() => !locked && setGuess(i + 1)}
              >
                <rect x="0" y="-2" width="20" height="27" fill="transparent" stroke="none" />
                <circle cx="10" cy="6" r="4.6" />
                <path d="M2.5 21c0-10 15-10 15 0z" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="picture__side">
        {!locked ? (
          <>
            <label htmlFor={`${id}r`} className="picture__q">
              In {start.name}, 1 in 5 older people get a pension, and {Math.round(start.sent)} in 100 adults sent money
              to family or friends in the past year. In {asked}, every older person gets one. How many in 100 sent
              money there?
            </label>
            <div className="guess__readout">{guess} in 100</div>
            <input
              id={`${id}r`}
              type="range"
              min={0}
              max={100}
              value={guess}
              aria-valuetext={`${guess} in 100`}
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
                  <h2>{answer} in 100 sent money</h2>
                  <p>{verdict}</p>
                </>
              )}
            </div>
            <label htmlFor={`${id}c`} className="phone__pick">
              <span>Try another country</span>
              <select id={`${id}c`} value={name} onChange={(e) => show(e.target.value)}>
                {countries.map((c) => (
                  <option key={c.name}>{c.name}</option>
                ))}
              </select>
            </label>
            <div className="picture__actions">
              <button
                className="btn btn--play"
                onClick={() => {
                  setLocked(false)
                  setName(asked)
                  reset()
                }}
              >
                Guess again
              </button>
              <button className="btn" disabled={name === known} onClick={() => show(known)}>
                Now in {known}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
