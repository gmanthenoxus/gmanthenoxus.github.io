import './BuildPage.css'
import { projectBySlug } from '../data/projects'
import { Badge, MetaChip, Stamp } from '../ui/primitives'
import { ChevronDown, ExternalLink } from '../ui/Icon'
import { GoesWith } from '../components/GoesWith'
import { DeadOrInjuredDemo } from '../components/demos/DeadOrInjuredDemo'
import { EvenweekDemo } from '../components/demos/EvenweekDemo'
import { SporeloDemo } from '../components/demos/SporeloDemo'

// Play first, then the story. The order: a piece of the app you can use, the problem, how
// it got here, the decisions (folded), what I'd do differently, what it goes with, and a
// way to ask for something like it.

const demos: Partial<Record<string, () => JSX.Element>> = {
  'dead-or-injured': DeadOrInjuredDemo,
  evenweek: EvenweekDemo,
  sporelo: SporeloDemo,
}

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
              All work
            </a>
          </p>
        </section>
      </div>
    )
  }

  const Demo = demos[p.slug]

  return (
    <div className="wrap">
      <section className="section build-head" style={{ borderTop: 0 }}>
        <div>
          <Badge status={p.status} />
          <h1>{p.name}</h1>
          <p className="lede">{p.summary ?? p.problem}</p>
        </div>
        {p.liveUrl && (
          <a className="btn btn--primary" href={p.liveUrl}>
            Open the real one <ExternalLink size={14} strokeWidth={2.2} aria-hidden="true" />
          </a>
        )}
      </section>

      {Demo && <Demo />}

      <section className={`section ${p.shot ? 'build-story' : ''}`} style={Demo && { borderTop: 0 }} aria-labelledby="problem-h">
        <div>
          <h2 id="problem-h">The problem</h2>
          <p className="build-story__lead">{p.problem}</p>
          {p.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          {p.facts && (
            <div className="build-facts">
              {p.facts.map((f) => (
                <MetaChip key={f.label} value={f.value} label={f.label} />
              ))}
            </div>
          )}
        </div>
        {p.shot && (
          <img className="build-shot" src={p.shot.src} alt={p.shot.alt} width={780} height={1520} loading="lazy" />
        )}
      </section>

      {p.timeline && (
        <section className="section" aria-labelledby="where-h">
          <div className="section-head">
            <h2 id="where-h">How it got here</h2>
            <Stamp date={p.lastUpdated} />
          </div>
          <ol className="timeline">
            {p.timeline.map((step) => (
              <li key={step.title} className={`raised timeline__step ${step.done ? 'is-done' : 'is-next'}`}>
                <span className="mono">{step.when}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {p.decisions && (
        <section className="section" aria-labelledby="decisions-h">
          <h2 id="decisions-h">Key decisions</h2>
          <div className="decisions">
            {p.decisions.map((d) => (
              <details key={d.title} className="decision">
                <summary>
                  {d.title}
                  <ChevronDown size={20} strokeWidth={3} aria-hidden="true" />
                </summary>
                <p>{d.why}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {p.differently && (
        <section className="section" aria-labelledby="differently-h">
          <h2 id="differently-h">What I would do differently</h2>
          <p className="build-story__lead">{p.differently}</p>
        </section>
      )}

      {p.learned && (
        <section className="section" aria-labelledby="learned-h">
          <h2 id="learned-h">What I learned</h2>
          <p className="build-story__lead">{p.learned}</p>
        </section>
      )}

      <GoesWith href={`#/builds/${p.slug}`} />

      <section className="section">
        <h2>Want something like this built?</h2>
        <p style={{ marginTop: 22 }}>
          <a className="btn btn--play" href="#/contact">
            Get in touch
          </a>{' '}
          <a className="btn" href="#/builds">
            All work
          </a>
        </p>
      </section>
    </div>
  )
}
