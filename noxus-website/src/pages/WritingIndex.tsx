import { posts, wordCount } from '../data/posts'
import { analyses } from '../data/analyses'
import { EmptyState, Stamp, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'

// Analysis pieces live under Writing until three exist (SITE-PLAN): then they get their
// own nav item. Until then this is the way in, so they sit first: they're the newest
// and the most interactive thing on the site.

export function WritingIndex() {
  return (
    <>
      <Ticker items={['Writing', 'Analysis', 'Build notes', 'Post-mortems']} lane="tech" />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Writing</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            Notes and numbers
          </h1>
        </section>

        {analyses.length > 0 && (
          <section className="section" aria-label="Analysis">
            <div className="section-head">
              <h2 style={{ fontSize: '2rem' }}>Analysis</h2>
              <span className="mono" style={{ opacity: 0.6 }}>
                Guess, play, run your own numbers
              </span>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {analyses.map((a) => (
                <li key={a.slug} style={{ marginBottom: 12 }}>
                  <a
                    href={`#/analysis/${a.slug}`}
                    className="raised card card--lane"
                    data-lane={a.lane}
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <h2 style={{ fontSize: '1.6rem' }}>{a.title}</h2>
                    <p style={{ fontWeight: 500, marginTop: 8 }}>{a.dek}</p>
                    <div style={{ marginTop: 12 }}>
                      <Stamp date={a.date} />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="section" aria-label="All posts">
          <div className="section-head">
            <h2 style={{ fontSize: '2rem' }}>Build notes</h2>
          </div>
          {posts.length === 0 ? (
            <EmptyState>Nothing published yet.</EmptyState>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {posts.map((p) => (
                <li key={p.slug} style={{ marginBottom: 12 }}>
                  <a
                    href={`#/writing/${p.slug}`}
                    className="raised card"
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <h2 style={{ fontSize: '1.6rem' }}>{p.title}</h2>
                    <p style={{ fontWeight: 500, marginTop: 8 }}>{p.dek}</p>
                    <div
                      style={{
                        display: 'flex',
                        gap: 14,
                        marginTop: 12,
                        alignItems: 'center',
                        flexWrap: 'wrap',
                      }}
                    >
                      <Stamp date={p.date} />
                      <span className="mono" style={{ opacity: 0.6 }}>
                        {wordCount(p)} words
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
