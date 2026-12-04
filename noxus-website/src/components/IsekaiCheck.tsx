import { useMemo, useState } from 'react'
import './IsekaiCheck.css'

// The anime lane's signature interaction.
//
// Local only, no API, no account: same architecture family as Sporelo and Evenweek.
// Tick what you have seen, get your coverage against the list.
//
// >>> THE LIST IS A PLACEHOLDER AND NEEDS MOSES TO CURATE IT. <<<
// These are widely-known isekai titles, not Moses' picks, and the whole point of this
// interaction is that the curation IS the product. Until he edits this list, the site
// should not present the result as "Moses' list". The heading copy says so on purpose.
//
// Note also: Moses' "seen about 85% of the genre" claim in ME.md is his own estimate and
// is deliberately NOT used to score anyone here. This compares you to the list, nothing
// more, because a percentage compared to an unverified number would be a fake metric.

interface Title {
  name: string
  year: number
}

const titles: Title[] = [
  { name: 'Sword Art Online', year: 2012 },
  { name: 'Log Horizon', year: 2013 },
  { name: 'No Game No Life', year: 2014 },
  { name: 'Re:Zero', year: 2016 },
  { name: 'KonoSuba', year: 2016 },
  { name: 'The Devil is a Part-Timer', year: 2013 },
  { name: 'Overlord', year: 2015 },
  { name: 'That Time I Got Reincarnated as a Slime', year: 2018 },
  { name: 'The Rising of the Shield Hero', year: 2019 },
  { name: 'Mushoku Tensei', year: 2021 },
  { name: 'Ascendance of a Bookworm', year: 2019 },
  { name: 'The Saga of Tanya the Evil', year: 2017 },
]

export function IsekaiCheck() {
  const [seen, setSeen] = useState<Set<string>>(new Set())

  const toggle = (name: string) =>
    setSeen((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })

  const pct = useMemo(
    () => Math.round((seen.size / titles.length) * 100),
    [seen.size],
  )

  const verdict =
    seen.size === 0
      ? 'Tick what you have watched.'
      : pct === 100
        ? 'Every one on the list. Come argue with me about the list.'
        : pct >= 60
          ? 'You are properly in the genre, not just visiting.'
          : pct >= 25
            ? 'You have dipped in. There is a lot more of it.'
            : 'Barely scratched it. That is a lot of watching ahead of you.'

  return (
    <div className="isekai" data-lane="anime">
      <div className="isekai__head">
        <h3>How much isekai have you actually seen?</h3>
        <p>
          Tick the ones you have watched. Nothing is saved and nothing is sent anywhere.
        </p>
      </div>

      <ul className="isekai__list">
        {titles.map((t) => {
          const on = seen.has(t.name)
          return (
            <li key={t.name}>
              <label className={`isekai__item ${on ? 'is-on' : ''}`}>
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(t.name)}
                />
                <span className="isekai__name">{t.name}</span>
                <span className="mono isekai__year">{t.year}</span>
              </label>
            </li>
          )
        })}
      </ul>

      <div className="isekai__result" role="status">
        <b>
          {seen.size} of {titles.length}
        </b>
        <span className="mono">{pct}% of this list</span>
        <p>{verdict}</p>
      </div>
    </div>
  )
}
