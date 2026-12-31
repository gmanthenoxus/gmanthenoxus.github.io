import './PostPage.css'
import { GoesWith } from '../components/GoesWith'
import { postBySlug, wordCount } from '../data/posts'
import { Stamp, Tagline } from '../ui/primitives'

// Titan is loud, and long prose in a loud frame does not get finished. So the chrome
// stays loud (nav, ticker, footer) and the article itself goes quiet: paper background,
// ink body at 17px, 68ch measure, colour restricted to the header block and pull quotes.
// This is the guardrail from DESIGN-TOKENS.md, treated as a real design job rather than
// an afterthought.

export function PostPage({ slug }: { slug: string }) {
  const post = postBySlug(slug)

  if (!post) {
    return (
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <h2>No post called "{slug}"</h2>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/writing">
              All writing
            </a>
          </p>
        </section>
      </div>
    )
  }

  return (
    <>
      {/* No ticker on a reading page. It sat directly above the coloured header, which
          doubled the loudness at exactly the moment the page is trying to hand over to
          the article, and it repeated the lane and word count already shown below it. */}

      {/* Loud header block. The only place colour is allowed on a reading page. */}
      <header className="post-head" data-lane={post.lane}>
        <div className="wrap">
          <Tagline>Writing</Tagline>
          <h1>{post.title}</h1>
          <p className="post-head__dek">{post.dek}</p>
          <div className="post-head__meta">
            <Stamp date={post.date} />
            <span className="mono">{wordCount(post)} words</span>
          </div>
        </div>
      </header>

      <div className="wrap">
        <article className="reading post-body">
          {post.blocks.map((b, i) => {
            if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>
            if (b.type === 'quote')
              return (
                <blockquote key={i} data-lane={post.lane}>
                  {b.text}
                </blockquote>
              )
            if (b.type === 'link')
              return (
                <p key={i}>
                  <a className="btn" href={b.href}>
                    {b.text}
                  </a>
                </p>
              )
            return <p key={i}>{b.text}</p>
          })}
        </article>

        <GoesWith href={`#/writing/${post.slug}`} />

        <section className="section">
          <a className="btn btn--primary" href="#/writing">
            More writing
          </a>
        </section>
      </div>
    </>
  )
}
