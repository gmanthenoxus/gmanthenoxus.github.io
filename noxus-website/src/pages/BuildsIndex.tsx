import './BuildsIndex.css'
import { projects } from '../data/projects'
import { Badge, Stamp, Tagline } from '../ui/primitives'
import { Spot } from '../ui/Spot'

// The proof page. Stalled entries appear here alongside shipped ones, deliberately:
// a builds index that only lists successes is a brochure.

export function BuildsIndex() {
  return (
    <>
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Work</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            Things I've
            <br />
            built
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Three live projects, and one that didn't make it.
          </p>
        </section>

        <section className="section" aria-label="All builds">
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {projects.map((p) => (
              <li key={p.slug} style={{ marginBottom: 12 }}>
                <a
                  href={`#/builds/${p.slug}`}
                  className="raised card work"
                >
                  {p.shot && <img className="work__shot" src={p.shot.src} alt="" width={780} height={1520} />}
                  <Spot name={p.slug} lane={p.lane} />
                  <div>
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
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
