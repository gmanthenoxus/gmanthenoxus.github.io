import { projects } from '../data/projects'
import { Badge, Stamp, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'

// The proof page. Stalled entries appear here alongside shipped ones, deliberately:
// a builds index that only lists successes is a brochure.

export function BuildsIndex() {
  return (
    <>
      <Ticker items={['Two shipped', 'One stalled, and it stays listed', 'Real status only']} />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Builds</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            What I have
            <br />
            actually shipped
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Two live, one stalled. The stalled one stays up with what it taught me.
          </p>
        </section>

        <section className="section" aria-label="All builds">
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {projects.map((p) => (
              <li key={p.slug} style={{ marginBottom: 12 }}>
                <a
                  href={`#/builds/${p.slug}`}
                  className="raised card"
                  style={{
                    display: 'block',
                    textDecoration: 'none',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: 14,
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      marginBottom: 10,
                    }}
                  >
                    <Badge status={p.status} />
                    <h2 style={{ fontSize: '1.75rem' }}>{p.name}</h2>
                    <span style={{ marginLeft: 'auto' }}>
                      <Stamp date={p.lastUpdated} />
                    </span>
                  </div>
                  <p style={{ fontWeight: 500 }}>{p.summary ?? p.problem}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
