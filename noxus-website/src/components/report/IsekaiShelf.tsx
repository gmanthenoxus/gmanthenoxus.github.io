// What about you: tick the isekai you've seen, and each one shows what happened to it.

import './Seasons.css'
import { useState } from 'react'
import { shelf } from '../../data/isekaiSeasons'

const fate: Record<string, string> = {
  yes: 'Came back',
  later: 'Took over 3 years',
  split: 'Second half only',
  waiting: 'Still has time',
  no: 'Not by July 2026',
}

export function IsekaiShelf() {
  const [seen, setSeen] = useState<Set<string>>(new Set())
  const mine = shelf.filter((s) => seen.has(s.name))
  const back = mine.filter((s) => s.back === 'yes').length
  const toggle = (name: string) =>
    setSeen((prev) => {
      const next = new Set(prev)
      if (!next.delete(name)) next.add(name)
      return next
    })

  return (
    <section className="play raised shelf">
      <span className="play__tag mono">What about you</span>
      <h3 className="play__title">How many of yours came back?</h3>
      <p className="play__lede">All {shelf.length} isekai in the count are here. Tick the ones you've seen.</p>
      <ul className="shelf__list" tabIndex={0} aria-label="Isekai in the count">
        {shelf.map((s) => {
          const on = seen.has(s.name)
          return (
            <li key={s.name}>
              <label className={`shelf__item ${on ? `is-on is-${s.back}` : ''}`}>
                <input type="checkbox" checked={on} onChange={() => toggle(s.name)} />
                <span className="shelf__name">{s.name}</span>
                <span className="mono shelf__fate">{on ? fate[s.back] : s.year}</span>
              </label>
            </li>
          )
        })}
      </ul>
      <div className="shelf__result" role="status">
        <b>
          {back} of {mine.length}
        </b>
        <span>{mine.length ? 'you’ve seen came back within three years' : 'ticked so far'}</span>
      </div>
    </section>
  )
}
