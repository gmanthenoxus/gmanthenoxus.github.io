import { useEffect } from 'react'
import './LanePage.css'
import { laneBySlug, lanes, type LaneSlug } from '../data/lanes'
import { thingsIn } from '../data/links'
import { Tagline } from '../ui/primitives'
import { LaneMark } from '../ui/Icon'
import { ThingList } from '../components/ThingList'
import { IsekaiCheck } from '../components/IsekaiCheck'
import { LaneNowBlock } from '../components/LaneNowBlock'
import { GamertagMangler } from '../components/GamertagMangler'
import { PlaylistCover } from '../components/PlaylistCover'

// One skeleton for every passion, each in its own colour: banner, something to do, what
// belongs to it, next passion. #/lanes/<slug>/play lands on the something to do.

// Partial, not Record: only some lanes have an interaction, and the type has to say so
// or the "is one defined?" check below is a lie that typechecks.
const interactions: Partial<Record<LaneSlug, () => JSX.Element>> = {
  anime: IsekaiCheck,
  games: GamertagMangler,
  music: PlaylistCover,
}

export function LanePage({ slug, play = false }: { slug: string; play?: boolean }) {
  const lane = laneBySlug(slug)

  useEffect(() => {
    if (play) document.getElementById('play')?.scrollIntoView()
  }, [play, slug])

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
  const Interaction = interactions[lane.slug]
  const things = thingsIn(lane.slug).filter((t) => t.href !== `#/lanes/${lane.slug}/play`)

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
        </div>
      </header>
      <div className="wrap">
        {Interaction && (
          <section className="section" id="play" aria-labelledby="play-h">
            <div className="section-head">
              <h2 id="play-h">Have a go</h2>
            </div>
            <Interaction />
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
