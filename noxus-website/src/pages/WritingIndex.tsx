import { posts, wordCount } from '../data/posts'
import { EmptyState, Stamp, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'

// Analysis pieces will live under here too, per SITE-PLAN: they get their own index once
// three exist, and putting "Analysis" in the nav before that advertises an empty room.

export function WritingIndex() {
  return (
    <>
      <Ticker items={['Writing', 'Build notes', 'Post-mortems']} lane="tech" />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Writing</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            What I got
            <br />
            wrong, mostly
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Build notes and post-mortems. Mostly the things that did not work.
          </p>
        </section>

        <section className="section" aria-label="All posts">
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
