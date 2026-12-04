import './BuildPage.css'
import { projectBySlug } from '../data/projects'
import { Badge, Card, MetaChip, Stamp, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'
import { ExternalLink } from '../ui/Icon'

// Six sections, in the order SITE-PLAN fixes: banner, problem, what it does, where it
// actually is, decisions, what I would do differently. The last two are the ones a
// client reads, and the fourth is the one that keeps the page honest.

export function BuildPage({ slug }: { slug: string }) {
  const p = projectBySlug(slug)

  if (!p) {
    return (
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <h2>No build called "{slug}"</h2>
          <p className="lede" style={{ marginTop: 14 }}>
            That case study does not exist.
          </p>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/builds">
              All builds
            </a>
          </p>
        </section>
      </div>
    )
  }

  return (
    <>
      <Ticker items={[p.name, p.status, 'Case study']} lane={p.lane} />
      <div className="wrap">
        {/* 1. Banner */}
        <section className="section" style={{ borderTop: 0 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge status={p.status} />
            <Stamp date={p.lastUpdated} />
          </div>
          <h1 style={{ fontSize: 'clamp(3rem,8vw,5.6rem)', marginTop: 16 }}>{p.name}</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            {p.summary}
          </p>

          {p.liveUrl && (
            <p style={{ marginTop: 24 }}>
              <a className="btn btn--primary" href={p.liveUrl}>
                Open {p.name} <ExternalLink size={14} strokeWidth={2.2} />
              </a>
            </p>
          )}

          {/* Every figure comes from the verified-facts table in the project's
              CONTEXT.md. Nothing unverified reaches this row. */}
          {p.facts && (
            <div className="build-facts">
              {p.facts.map((f) => (
                <MetaChip key={f.label} value={f.value} label={f.label} />
              ))}
            </div>
          )}
        </section>

        {/* 2. The problem */}
        <section className="section" aria-labelledby="problem-h">
          <div className="section-head">
            <h2 id="problem-h">The problem</h2>
          </div>
          <p style={{ fontSize: '1.19rem', fontWeight: 500, maxWidth: '60ch' }}>
            {p.problem}
          </p>
        </section>

        {/* 3. What it does */}
        <section className="section" aria-labelledby="does-h">
          <div className="section-head">
            <h2 id="does-h">What it does</h2>
          </div>
          {p.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>

        {/* 4. Where it actually is */}
        {p.timeline && (
          <section className="section" aria-labelledby="where-h">
            <div className="section-head">
              <h2 id="where-h">Where it actually is</h2>
              <Tagline>updated by hand, on purpose</Tagline>
            </div>
            <ol className="timeline">
              {p.timeline.map((step) => (
                <li
                  key={step.title}
                  className={`raised timeline__step ${step.done ? 'is-done' : 'is-next'}`}
                >
                  <span className="mono">{step.when}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 5. Decisions */}
        {p.decisions && (
          <section className="section" aria-labelledby="decisions-h">
            <div className="section-head">
              <h2 id="decisions-h">Decisions, and why</h2>
            </div>
            <div className="grid-2">
              {p.decisions.map((d) => (
                <Card key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.why}</p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* 6. What I would do differently. Almost nobody writes this section, which
            is exactly why it is the most persuasive one on the page. */}
        {p.differently && (
          <section className="section" aria-labelledby="differently-h">
            <div className="section-head">
              <h2 id="differently-h">What I would do differently</h2>
            </div>
            <p style={{ fontSize: '1.06rem', fontWeight: 500 }}>{p.differently}</p>
          </section>
        )}

        {p.learned && (
          <section className="section" aria-labelledby="learned-h">
            <div className="section-head">
              <h2 id="learned-h">What I learned</h2>
            </div>
            <p style={{ fontSize: '1.06rem', fontWeight: 500 }}>{p.learned}</p>
          </section>
        )}

        <section className="section">
          <a className="btn" href="#/builds">
            All builds
          </a>
        </section>
      </div>
    </>
  )
}
