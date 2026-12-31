import { useEffect } from 'react'
import './LanePage.css'
import { laneBySlug, lanes } from '../data/lanes'
import { thingsIn } from '../data/links'
import { Tagline } from '../ui/primitives'
import { LaneMark } from '../ui/Icon'
import { Scene } from '../ui/Scene'
import { ThingList } from '../components/ThingList'
import { IsekaiCheck } from '../components/IsekaiCheck'
import { LaneNowBlock } from '../components/LaneNowBlock'
import { GamertagMangler } from '../components/GamertagMangler'
import { PlaylistCover } from '../components/PlaylistCover'
import { CharacterSheet } from '../components/toys/CharacterSheet'
import { CostPerWear } from '../components/toys/CostPerWear'
import { PlayerCard } from '../components/toys/PlayerCard'
import { ScopeFreezer } from '../components/toys/ScopeFreezer'
import { TenByTen } from '../components/toys/TenByTen'

// One skeleton for every passion, each in its own colour: banner, how it started, things to
// do, what belongs to it, next passion. #/lanes/<slug>/<toy id> lands on that toy.

// Keyed by the toy ids in data/lanes.ts. tests/rules.spec.ts checks neither side is missing one.
const toys: Record<string, () => JSX.Element> = {
  card: PlayerCard,
  handle: GamertagMangler,
  sheet: CharacterSheet,
  isekai: IsekaiCheck,
  cover: PlaylistCover,
  freeze: ScopeFreezer,
  gvt: TenByTen,
  wear: CostPerWear,
}

export function LanePage({ slug, toy }: { slug: string; toy?: string }) {
  const lane = laneBySlug(slug)

  useEffect(() => {
    if (toy) document.getElementById(`toy-${toy}`)?.scrollIntoView()
  }, [toy, slug])

  if (!lane) {
    return (
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <h2>Nothing called "{slug}" here</h2>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/lanes">
              All passions
            </a>
          </p>
        </section>
      </div>
    )
  }

  const index = lanes.findIndex((l) => l.slug === lane.slug)
  const next = lanes[(index + 1) % lanes.length]
  // Toys are already on this page, so only the rest is listed as links.
  const things = thingsIn(lane.slug).filter((t) => !t.href.startsWith('#/lanes/'))

  return (
    <>
      <header className="lane-head" data-lane={lane.slug}>
        <div className="wrap lane-banner">
          <div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <LaneMark lane={lane.slug} size={34} />
              <Tagline>{lane.status}</Tagline>
            </div>
            <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 18 }}>{lane.name}</h1>
            <p className="lede" style={{ marginTop: 20, maxWidth: '52ch' }}>
              {lane.statement}
            </p>
          </div>
          {lane.now && <LaneNowBlock now={lane.now} lane={lane.slug} />}
          {!lane.start && <Scene lane={lane.slug} />}
        </div>
      </header>
      <div className="wrap">
        {lane.start && (
          <section className="section" aria-labelledby="start-h">
            <div className="section-head">
              <h2 id="start-h">How it started</h2>
            </div>
            <div className="lane-story">
              <Scene lane={lane.slug} />
              <p className="lane-start">{lane.start}</p>
            </div>
          </section>
        )}

        {lane.toys && (
          <section className="section" aria-labelledby="play-h">
            <div className="section-head">
              <h2 id="play-h">Have a go</h2>
            </div>
            <div className="lane-toys">
              {lane.toys.map((t) => {
                const Toy = toys[t.id]
                return (
                  <div key={t.id} id={`toy-${t.id}`} className="lane-toy">
                    <Toy />
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {things.length > 0 && (
          <section className="section" aria-labelledby="things-h">
            <div className="section-head">
              <h2 id="things-h">What came out of it</h2>
            </div>
            <ThingList things={things} />
          </section>
        )}

        <section className="section">
          <a className="btn btn--primary" href={`#/lanes/${next.slug}`}>
            Next: {next.name}
          </a>{' '}
          <a className="btn" href="#/lanes">
            All passions
          </a>
        </section>
      </div>
    </>
  )
}
