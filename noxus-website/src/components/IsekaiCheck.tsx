import { useMemo, useState } from 'react'
import './IsekaiCheck.css'

// Tick what you have seen, get how much of the list that is. Kept on the page only.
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
        ? 'Every one of them. Tell me what I left out.'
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
          Tick the ones you have watched.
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
        <p>{verdict}</p>
      </div>
    </div>
  )
}
