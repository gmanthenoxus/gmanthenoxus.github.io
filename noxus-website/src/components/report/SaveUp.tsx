// The picture for the GTA 6 report: a console and a game you can't have yet, and a calendar
// of months. The reader fills in how many months they think it takes. Then the wages come
// in one month at a time, and the console colours in from the bottom as it gets paid off.
//
// Everything is worked out from the props, so if the prices are updated the drawing follows.
// The calendar always shows two years: its length says nothing about the answer.

import { useId, useState } from 'react'
import { useReveal } from '../../lib/reveal'
import { count, naira } from '../../lib/worktime'
import { gbp } from '../../lib/takehome'
import './Picture.css'
import './SaveUp.css'

const MONTHS = 24
const REST = 150
const PER_MONTH = 85
const WAGE_DAYS = (5 * 52) / 12

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const months = Array.from({ length: MONTHS }, (_, i) => i)

export interface SaveUpProps {
  /** months of work on Nigeria's minimum wage */
  consoleMonths: number
  gameMonths: number
  totalMonths: number
  totalNaira: number
  /** 8-hour days on the UK minimum wage */
  ukDays: number
  ukTotal: number
}

export function SaveUp({ consoleMonths, gameMonths, totalMonths, totalNaira, ukDays, ukTotal }: SaveUpProps) {
  const [guess, setGuess] = useState(4)
  const [locked, setLocked] = useState(false)
  const [uk, setUk] = useState(false)
  const id = useId()

  const needed = uk ? ukDays / WAGE_DAYS : totalMonths
  const end = REST + Math.max(needed * PER_MONTH, 400)
  const { t, play, skip, reset } = useReveal(end)
  const done = locked && t >= end

  const paid = locked ? clamp((t - REST) / (end - REST)) : 0
  const worked = paid * needed
  const consoleShare = consoleMonths / (consoleMonths + gameMonths)
  const consoleIn = clamp(paid / consoleShare)
  const gameIn = clamp((paid - consoleShare) / (1 - consoleShare))
  const money = uk ? gbp(ukTotal * paid) : naira(totalNaira * paid)
  const answer = uk ? count(ukDays, 'day') : count(totalMonths, 'month')

  const off = Math.abs(guess - totalMonths)
  const verdict = uk
    ? 'The same console and the same game, on the UK minimum wage.'
    : off <= 1
      ? "Spot on. You've either saved for one or you know the prices."
      : guess < totalMonths
        ? `You were ${count(off, 'month')} short.`
        : `You were ${count(off, 'month')} over.`

  return (
    <section className="picture wide" aria-label="Guess first">
      <div className="save" onClick={() => locked && skip()}>
        <svg
          viewBox="0 0 440 250"
          role="img"
          aria-label={
            done
              ? `The console and the game, paid off after ${answer}`
              : locked
                ? 'The console and the game, being paid off'
                : 'A console and a game, not paid for yet'
          }
        >
          <defs>
            <clipPath id={`${id}c`}>
              <rect x="0" y={232 - 214 * consoleIn} width="260" height={214 * consoleIn} />
            </clipPath>
            <clipPath id={`${id}g`}>
              <rect x="250" y={232 - 172 * gameIn} width="190" height={172 * gameIn} />
            </clipPath>
          </defs>
          <path d="M20 232h400" className="save__floor" />
          <Console tone="is-empty" />
          <g clipPath={`url(#${id}c)`}>
            <Console tone="is-paid" />
          </g>
          <Game tone="is-empty" />
          <g clipPath={`url(#${id}g)`}>
            <Game tone="is-paid" />
          </g>
        </svg>

        <ol className="save__months" aria-hidden="true">
          {months.map((m) => {
            const fill = clamp((locked ? worked : guess) - m)
            return (
              <li
                key={m}
                className={`${locked ? 'is-paid' : ''} ${locked && !uk && m === guess - 1 ? 'is-guess' : ''}`}
                onClick={() => !locked && setGuess(m + 1)}
              >
                <i style={{ transform: `scaleX(${fill})` }} />
                <span>{m + 1}</span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="picture__side">
        {!locked ? (
          <>
            <label htmlFor={`${id}r`} className="picture__q">
              You're on Nigeria's minimum wage and you save every naira. How many months until you can buy a PS5 and GTA
              6?
            </label>
            <div className="guess__readout">{count(guess, 'month')}</div>
            <input
              id={`${id}r`}
              type="range"
              min={1}
              max={MONTHS}
              value={guess}
              aria-valuetext={count(guess, 'month')}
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
            <p className="save__money" aria-hidden="true">
              {money}
            </p>
            <div aria-live="polite" className="picture__answer">
              {done && (
                <>
                  <h2>{answer}</h2>
                  <p>{verdict}</p>
                </>
              )}
            </div>
            <ul className="picture__list">
              {!uk && (
                <>
                  <li className={consoleIn === 1 ? 'is-in' : ''}>
                    <i className="save__key--console" />
                    <b>{count(consoleMonths, 'month')}</b>
                    <span>The PS5</span>
                  </li>
                  <li className={done ? 'is-in' : ''}>
                    <i className="save__key--game" />
                    <b>{count(gameMonths, 'month')}</b>
                    <span>GTA 6</span>
                  </li>
                </>
              )}
            </ul>
            <div className="picture__actions">
              <button
                className="btn btn--play"
                onClick={() => {
                  setLocked(false)
                  setUk(false)
                  reset()
                }}
              >
                Guess again
              </button>
              <button
                className="btn"
                onClick={() => {
                  setUk(!uk)
                  play()
                }}
              >
                {uk ? 'Now in Nigeria' : 'Now in the UK'}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function Console({ tone }: { tone: string }) {
  return (
    <g className={`save__thing ${tone}`}>
      <path d="M66 214h134l18 16H48z" className="save__dark" />
      <path d="M84 216c-8-62-9-124 3-186 18-10 40-7 50 5v181z" className="save__shell" />
      <path d="M134 40c14-12 34-14 50-4 11 60 9 120 2 180h-52z" className="save__shell" />
      <path d="M126 30h17v186h-17z" className="save__dark" />
      <path d="M134.5 74v44" className="save__light" />
    </g>
  )
}

function Game({ tone }: { tone: string }) {
  return (
    <g className={`save__thing ${tone}`}>
      <rect x="270" y="66" width="128" height="164" rx="8" className="save__case" />
      <rect x="283" y="92" width="102" height="126" rx="3" className="save__sky" />
      <circle cx="334" cy="158" r="31" className="save__sun" />
      <path d="M283 178h102v37a3 3 0 0 1-3 3h-96a3 3 0 0 1-3-3z" className="save__sea" />
      <path
        d="M362 200c0-34-3-52-9-70m0 0c-11-6-22-3-28 5m28-5c-7-10-17-13-26-10m26 10c4-10 12-15 21-14m-21 14c10-4 19 0 24 8"
        className="save__palm"
      />
      <text x="334" y="206" textAnchor="middle" className="save__title">
        GTA 6
      </text>
    </g>
  )
}
