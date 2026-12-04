import { Hero } from '../components/Hero'
import { LaneWall } from '../components/LaneWall'
import { LogRow } from '../components/LogRow'
import { Ticker } from '../ui/Ticker'
import { MetaChip, Slab, Stamp, Tagline } from '../ui/primitives'
import { featured, now, projects, tickerItems } from '../data/projects'
import { posts } from '../data/posts'

// Section order is the hierarchy decision (SITE-PLAN.md) and is not a style choice:
// ticker, hero, lanes, now, build log, featured, footer. Personality leads, and the
// hero's secondary CTA is what keeps proof one action away.

const STALE_AFTER_DAYS = 42

export function Home() {
  const feature = featured()

  // The Now stamp is the highest-trust element on the page, so staleness is surfaced
  // in the console rather than left to be noticed by a visitor.
  const ageDays = Math.floor(
    (Date.now() - new Date(now.lastUpdated).getTime()) / 86_400_000,
  )
  if (ageDays > STALE_AFTER_DAYS) {
    console.warn(
      `Now block is ${ageDays} days old. Past ${STALE_AFTER_DAYS} it does the opposite ` +
        'of its job. Update data/projects.ts or pull the section.',
    )
  }

  return (
    <>
      <Ticker items={tickerItems} />
      <div className="wrap">
        <Hero />
      </div>

      <div className="wrap">
        <section className="section" aria-labelledby="lanes-h">
          <div className="section-head">
            <h2 id="lanes-h">Seven lanes</h2>
            <Tagline>pick one, it has its own world</Tagline>
          </div>
          <LaneWall />
        </section>

        <section className="section" aria-labelledby="now-h">
          <div className="section-head">
            <h2 id="now-h">Now</h2>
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
            <h2 id="log-h">Build log</h2>
            <Tagline>real status, no scoreboard</Tagline>
          </div>
          {projects.map((p, i) => (
            <LogRow key={p.slug} project={p} defaultOpen={i === 0} />
          ))}
        </section>

        {/* Writing teaser. SITE-PLAN says cut this section rather than show one lonely
            card, so it only renders once there are at least two posts. */}
        {posts.length >= 2 && (
          <section className="section" aria-labelledby="writing-h">
            <div className="section-head">
              <h2 id="writing-h">Writing</h2>
              <Tagline>mostly about what went wrong</Tagline>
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

        {feature && (
          <section className="section" aria-labelledby="feature-h">
            <Slab>
              <div className="grid-2" style={{ alignItems: 'center', gap: '30px' }}>
                <div>
                  <Tagline lane="tech">Featured build</Tagline>
                  <h2 id="feature-h" style={{ marginTop: '14px' }}>
                    {feature.name}
                  </h2>
                  <p
                    style={{
                      color: 'rgba(255,246,236,.75)',
                      marginTop: '14px',
                      fontSize: '1rem',
                    }}
                  >
                    {feature.problem}
                  </p>
                  <p style={{ marginTop: '18px' }}>
                    <a className="btn btn--primary" href={`#/builds/${feature.slug}`}>
                      Read the case study
                    </a>
                  </p>
                </div>
                {/* Every figure here comes from the verified-facts table in the
                    project's CONTEXT.md. Nothing unverified reaches this block. */}
                <div className="grid-2">
                  {feature.facts?.map((f) => (
                    <MetaChip key={f.label} value={f.value} label={f.label} />
                  ))}
                </div>
              </div>
            </Slab>
          </section>
        )}
      </div>
    </>
  )
}
