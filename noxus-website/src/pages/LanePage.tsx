import './LanePage.css'
import { laneBySlug, lanes, type LaneSlug } from '../data/lanes'
import { buildsInLane } from '../data/projects'
import { postsInLane } from '../data/posts'
import { Badge, Card, EmptyState, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'
import { LaneMark } from '../ui/Icon'
import { IsekaiCheck } from '../components/IsekaiCheck'
import { LaneNowBlock } from '../components/LaneNowBlock'
import { GamertagMangler } from '../components/GamertagMangler'
import { PlaylistCover } from '../components/PlaylistCover'

// One skeleton for all seven lanes, each inheriting its own colour. That is what keeps
// seven personalities inside one system rather than seven bespoke pages.
//
// Sections: banner, built here, signature interaction, writing, next lane.
// Meta chips are deliberately absent: the only per-lane numbers available right now are
// the unverified ones held back in ME.md, and a chip with an invented number in it would
// break the site's founding rule.

// Partial, not Record: only some lanes have an interaction, and the type has to say so
// or the "is one defined?" check below is a lie that typechecks.
const interactions: Partial<Record<LaneSlug, () => JSX.Element>> = {
  anime: IsekaiCheck,
  games: GamertagMangler,
  music: PlaylistCover,
}

export function LanePage({ slug }: { slug: string }) {
  const lane = laneBySlug(slug)

  if (!lane) {
    return (
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <h2>No lane called "{slug}"</h2>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/lanes">
              All seven lanes
            </a>
          </p>
        </section>
      </div>
    )
  }

  const index = lanes.findIndex((l) => l.slug === lane.slug)
  const next = lanes[(index + 1) % lanes.length]
  const builds = buildsInLane(lane.slug)
  const writing = postsInLane(lane.slug)
  const Interaction = interactions[lane.slug]

  return (
    <>
      <Ticker items={[lane.name, lane.status, 'Lane ' + String(index + 1) + ' of 7']} lane={lane.slug} />
      <div className="wrap">
        {/* Two columns at width: statement left, "Right now" right. Stacked, the block
            trailed under a half-empty page and the personal content read as a footnote.
            It is the thing people actually came to a passion page for, so it gets the
            other half of the banner rather than the leftovers. */}
        <section className="section lane-banner" style={{ borderTop: 0 }} data-lane={lane.slug}>
          <div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <LaneMark lane={lane.slug} size={34} />
              <Tagline lane={['music', 'sneakers'].includes(lane.slug) ? undefined : lane.slug}>
                Lane {index + 1} of 7
              </Tagline>
            </div>
            <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 18 }}>{lane.name}</h1>
            <p className="lede" style={{ marginTop: 20, maxWidth: '52ch' }}>
              {lane.statement}
            </p>
          </div>
          {lane.now && <LaneNowBlock now={lane.now} lane={lane.slug} />}
        </section>

        <section className="section" aria-labelledby="built-h">
          <div className="section-head">
            <h2 id="built-h">Built here</h2>
          </div>
          {builds.length > 0 ? (
            <div className="grid-2">
              {builds.map((b) => (
                <a
                  key={b.slug}
                  href={`#/builds/${b.slug}`}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <Card>
                    <Badge status={b.status} />
                    <h3 style={{ marginTop: 12 }}>{b.name}</h3>
                    <p>{b.summary}</p>
                  </Card>
                </a>
              ))}
            </div>
          ) : (
            <EmptyState>Nothing built here yet.</EmptyState>
          )}
        </section>

        <section className="section" aria-labelledby="play-h">
          <div className="section-head">
            <h2 id="play-h">Have a go</h2>
            {Interaction && <Tagline>this lane has its own</Tagline>}
          </div>
          {Interaction ? (
            <Interaction />
          ) : (
            <EmptyState>
              {lane.interaction
                ? `${lane.interaction}. Planned, not built yet.`
                : 'Nothing here yet.'}
            </EmptyState>
          )}
        </section>

        <section className="section" aria-labelledby="writing-h">
          <div className="section-head">
            <h2 id="writing-h">Writing from this lane</h2>
          </div>
          {writing.length > 0 ? (
            <div className="grid-2">
              {writing.map((post) => (
                <a
                  key={post.slug}
                  href={`#/writing/${post.slug}`}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <Card>
                    <h3>{post.title}</h3>
                    <p>{post.dek}</p>
                  </Card>
                </a>
              ))}
            </div>
          ) : (
            <EmptyState>Nothing written here yet.</EmptyState>
          )}
        </section>

        <section className="section">
          <a className="btn btn--primary" href={`#/lanes/${next.slug}`}>
            Next lane: {next.name}
          </a>{' '}
          <a className="btn" href="#/lanes">
            All seven
          </a>
        </section>
      </div>
    </>
  )
}
