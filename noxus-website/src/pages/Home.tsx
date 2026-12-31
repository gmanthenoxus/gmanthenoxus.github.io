import { useEffect } from 'react'
import { Hero } from '../components/Hero'
import { LaneWall } from '../components/LaneWall'
import { LogRow } from '../components/LogRow'
import { Ticker } from '../ui/Ticker'
import { Stamp } from '../ui/primitives'
import { now, projects, tickerItems } from '../data/projects'
import { posts } from '../data/posts'
import { nowLabel } from '../lib/fresh'

// Order: ticker, hero, the wall, now, build log, writing. #/lanes is the same page, scrolled
// to the wall.

export function Home({ atWall = false }: { atWall?: boolean }) {
  useEffect(() => {
    if (atWall) document.getElementById('wall')?.scrollIntoView()
  }, [atWall])

  return (
    <>
      <Ticker items={tickerItems} />
      <div className="wrap">
        <Hero />
      </div>

      <div className="wrap">
        <section className="section" id="wall" aria-labelledby="lanes-h">
          <div className="section-head">
            <h2 id="lanes-h">What I'm into</h2>
          </div>
          <LaneWall />
        </section>

        <section className="section" aria-labelledby="now-h">
          <div className="section-head">
            <h2 id="now-h">{nowLabel(now.lastUpdated)}</h2>
            <Stamp date={now.lastUpdated} />
          </div>
          {now.body.map((para, i) => (
            <p key={i} style={{ fontSize: 'var(--size-lede)', fontWeight: 500 }}>
              {para}
            </p>
          ))}
        </section>

        <section className="section" aria-labelledby="log-h">
          <div className="section-head">
            <h2 id="log-h">What I've built</h2>
          </div>
          {projects.filter((p) => p.status !== 'stalled').map((p, i) => (
            <LogRow key={p.slug} project={p} defaultOpen={i === 0} />
          ))}
        </section>

        {/* Writing teaser. SITE-PLAN says cut this section rather than show one lonely
            card, so it only renders once there are at least two posts. */}
        {posts.length >= 2 && (
          <section className="section" aria-labelledby="writing-h">
            <div className="section-head">
              <h2 id="writing-h">Writing</h2>
            </div>
            <div className="grid-2">
              {posts.slice(0, 2).map((p) => (
                <a
                  key={p.slug}
                  href={`#/writing/${p.slug}`}
                  className="raised card"
                  style={{ display: 'block', textDecoration: 'none' }}
                >
                  <h3>{p.title}</h3>
                  <p style={{ marginTop: 8 }}>{p.dek}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
