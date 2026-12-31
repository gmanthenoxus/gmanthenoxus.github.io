import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import './IsekaiCheck.css'

// Tap what you have seen, get how much of the list that is. Kept on the page only.
//
// This is a broad list, not Noxus's own picks: titles and years come from IMDb and
// MyAnimeList lists, 31 December 2026. They cut it down from here, so don't call it their list.

interface Title {
  name: string
  year: number
}

const titles: Title[] = [
  { name: 'Aura Battler Dunbine', year: 1983 },
  { name: 'Magic Knight Rayearth', year: 1994 },
  { name: 'Fushigi Yugi', year: 1995 },
  { name: 'El-Hazard', year: 1995 },
  { name: 'Those Who Hunt Elves', year: 1996 },
  { name: 'The Vision of Escaflowne', year: 1996 },
  { name: 'Digimon Adventure', year: 1999 },
  { name: 'Now and Then, Here and There', year: 1999 },
  { name: 'Inuyasha', year: 2000 },
  { name: '.hack//SIGN', year: 2002 },
  { name: 'The Twelve Kingdoms', year: 2002 },
  { name: 'Kyo Kara Maoh!', year: 2004 },
  { name: 'MAR', year: 2005 },
  { name: 'The Familiar of Zero', year: 2006 },
  { name: 'Sword Art Online', year: 2012 },
  { name: 'Log Horizon', year: 2013 },
  { name: 'The Devil is a Part-Timer!', year: 2013 },
  { name: 'No Game No Life', year: 2014 },
  { name: 'Overlord', year: 2015 },
  { name: 'Gate', year: 2015 },
  { name: 'Re:Zero', year: 2016 },
  { name: 'KonoSuba', year: 2016 },
  { name: 'Grimgar, Ashes and Illusions', year: 2016 },
  { name: 'Drifters', year: 2016 },
  { name: 'Saga of Tanya the Evil', year: 2017 },
  { name: 'In Another World With My Smartphone', year: 2017 },
  { name: "Knight's & Magic", year: 2017 },
  { name: 'Restaurant to Another World', year: 2017 },
  { name: 'That Time I Got Reincarnated as a Slime', year: 2018 },
  { name: 'How Not to Summon a Demon Lord', year: 2018 },
  { name: 'Death March to the Parallel World Rhapsody', year: 2018 },
  { name: 'The Rising of the Shield Hero', year: 2019 },
  { name: 'Ascendance of a Bookworm', year: 2019 },
  { name: 'Arifureta', year: 2019 },
  { name: 'Cautious Hero', year: 2019 },
  { name: 'Welcome to Demon School! Iruma-kun', year: 2019 },
  { name: "Wise Man's Grandchild", year: 2019 },
  { name: 'By the Grace of the Gods', year: 2020 },
  { name: 'Bofuri', year: 2020 },
  { name: 'My Next Life as a Villainess', year: 2020 },
  { name: 'The Misfit of Demon King Academy', year: 2020 },
  { name: 'Mushoku Tensei', year: 2021 },
  { name: "So I'm a Spider, So What?", year: 2021 },
  { name: 'Tsukimichi: Moonlit Fantasy', year: 2021 },
  { name: "The World's Finest Assassin", year: 2021 },
  { name: 'How a Realist Hero Rebuilt the Kingdom', year: 2021 },
  { name: "I've Been Killing Slimes for 300 Years", year: 2021 },
  { name: 'The Faraway Paladin', year: 2021 },
  { name: 'The Eminence in Shadow', year: 2022 },
  { name: 'Uncle from Another World', year: 2022 },
  { name: 'Reincarnated as a Sword', year: 2022 },
  { name: 'Skeleton Knight in Another World', year: 2022 },
  { name: 'Trapped in a Dating Sim', year: 2022 },
  { name: 'Black Summoner', year: 2022 },
  { name: 'Parallel World Pharmacy', year: 2022 },
  { name: 'Campfire Cooking in Another World', year: 2023 },
  { name: 'Farming Life in Another World', year: 2023 },
  { name: 'Reborn as a Vending Machine', year: 2023 },
  { name: 'Handyman Saitou in Another World', year: 2023 },
  { name: 'The Magical Revolution', year: 2023 },
]

const PER_PAGE = 12

/** The list in order, twelve at a time, each page named by the years it covers. */
const pages = Array.from({ length: Math.ceil(titles.length / PER_PAGE) }, (_, i) => {
  const list = titles.slice(i * PER_PAGE, (i + 1) * PER_PAGE)
  return { list, years: `${list[0].year} to ${list[list.length - 1].year}` }
})

function verdict(seen: number) {
  const pct = (seen / titles.length) * 100
  if (seen === 0) return 'Tap what you have watched.'
  if (pct === 100) return 'Every one of them. Tell me what I left out.'
  if (pct >= 60) return 'You are properly in the genre, not just visiting.'
  if (pct >= 25) return 'You have dipped in. There is a lot more of it.'
  return 'Barely scratched it. That is a lot of watching ahead of you.'
}

export function IsekaiCheck() {
  const [seen, setSeen] = useState<Set<string>>(new Set())
  const [at, setAt] = useState(0)
  const page = pages[at]

  const toggle = (name: string) =>
    setSeen((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })

  return (
    <div className="isekai" data-lane="anime">
      <h3>How much isekai have you actually seen?</h3>

      {/* Every title is one square. It shows how you're doing and takes you to any page. */}
      <div className="isekai__wall">
        {pages.map((p, i) => (
          <button
            key={p.years}
            type="button"
            aria-current={i === at ? 'true' : undefined}
            aria-label={`${p.years}, seen ${p.list.filter((t) => seen.has(t.name)).length} of ${p.list.length}`}
            onClick={() => setAt(i)}
          >
            {p.list.map((t) => (
              <i key={t.name} className={seen.has(t.name) ? 'is-on' : ''} />
            ))}
          </button>
        ))}
      </div>

      <div className="isekai__result" role="status">
        <b>
          {seen.size} of {titles.length}
        </b>
        <p>{verdict(seen.size)}</p>
      </div>

      <div className="isekai__nav">
        <button type="button" aria-label="Earlier" disabled={at === 0} onClick={() => setAt(at - 1)}>
          <ArrowLeft size={22} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <h4>{page.years}</h4>
        <button type="button" aria-label="Later" disabled={at === pages.length - 1} onClick={() => setAt(at + 1)}>
          <ArrowRight size={22} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>

      <ul key={at} className="isekai__list">
        {page.list.map((t) => (
          <li key={t.name}>
            <label className={`isekai__item ${seen.has(t.name) ? 'is-on' : ''}`}>
              <input type="checkbox" checked={seen.has(t.name)} onChange={() => toggle(t.name)} />
              <span>{t.name}</span>
              <Check size={20} strokeWidth={3.4} aria-hidden="true" />
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
