import './AboutPage.css'
import { lanes } from '../data/lanes'
import { projects } from '../data/projects'
import { posts } from '../data/posts'
import { Card, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'
import { LaneMark } from '../ui/Icon'

// Leads with HOW I WORK, not with what I like.
//
// The reasoning (SITE-PLAN, recommendation 1): the frozen scope, the adversarial QA pass
// and the parking lot are the most convincing evidence on the whole site for anyone
// deciding whether to trust Moses with a build, and they currently exist only inside
// repos where nobody can see them. The passions still lead the SITE; on this page, the
// process leads, because this is the page the paying visitor lands on.
//
// Copy drafted through the noxus-copywriter seat. Facts from ME.md only.

const process = [
  {
    artifact: 'Scope',
    title: 'I decide what I am building, then lock it',
    body: 'Written down before any code and not changed mid-build.',
  },
  {
    artifact: 'Plan',
    title: 'I plan the structure first',
    body: 'Data, file structure and the reason for each decision, written before the first file.',
  },
  {
    artifact: 'Parking lot',
    title: 'New ideas wait their turn',
    body: 'Ideas that come up mid-build are saved for later, not added.',
  },
  {
    artifact: 'Testing',
    title: 'Something tries to break it before launch',
    body: 'Each build is checked against the scope by a review that only looks for problems.',
  },
  {
    artifact: 'Handover',
    title: 'Every session ends with notes',
    body: 'Every session ends with notes on what changed, what I assumed and what is still open.',
  },
  {
    artifact: 'Facts file',
    title: 'One file holds the facts',
    body: 'Each project has one file of checked facts, and only those go on this site.',
  },
]

// What I work with. The recruiter scan: stack in ten seconds. Every item here is used in
// a real build (Sporelo, Evenweek, Dead or Injured, this site). Nothing aspirational:
// a tool goes on this list when it is in a repo, not when it is on a course list.
const stack = [
  {
    area: 'Front end',
    items: 'React, TypeScript, JavaScript, HTML and CSS, Vite, canvas rendering',
  },
  {
    area: 'Offline first',
    items: 'Installable PWAs, service workers, local-first storage, no account needed',
  },
  {
    area: 'Back end',
    items: 'Cloudflare Workers, D1 (SQL), Durable Objects, WebSockets, passkeys (WebAuthn)',
  },
  {
    area: 'Testing',
    items: 'Automated test suites, headless browser playthroughs in Python, a QA pass before every deploy',
  },
]

export function AboutPage() {
  const shipped = projects.filter((p) => p.status === 'shipped')

  return (
    <>
      <Ticker items={['Moses Gana', 'Noxus', 'UK', 'Open to work']} lane="tech" />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>About</Tagline>
          <h1 style={{ fontSize: 'clamp(2.4rem,6.5vw,4.6rem)', marginTop: 16 }}>
            I build tools out of
            <br />
            the things I already love
          </h1>
          <p className="lede" style={{ marginTop: 22, maxWidth: '54ch' }}>
            I'm Moses Gana. Online I go by Noxus. I have a
            bachelor's and a master's in IT, years of building websites, and now I build
            tools that fix things I run into.
          </p>
        </section>

        {/* The lead section, on purpose. */}
        <section className="section" aria-labelledby="how-h">
          <div className="section-head">
            <h2 id="how-h">How I work</h2>
          </div>
          <div className="process">
            {process.map((step) => (
              <Card key={step.artifact}>
                <span className="mono process__artifact">{step.artifact}</span>
                <h3 style={{ marginTop: 8 }}>{step.title}</h3>
                <p style={{ marginTop: 8 }}>{step.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="stack-h">
          <div className="section-head">
            <h2 id="stack-h">What I work with</h2>
          </div>
          <div className="process">
            {stack.map((s) => (
              <Card key={s.area}>
                <span className="mono process__artifact">{s.area}</span>
                <p style={{ marginTop: 8 }}>{s.items}</p>
              </Card>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="https://www.linkedin.com/in/mosesgana01/">
              LinkedIn
            </a>{' '}
            <a className="btn" href="./moses-gana-cv.pdf">
              CV (PDF)
            </a>
          </p>
        </section>

        <section className="section" aria-labelledby="built-h">
          <div className="section-head">
            <h2 id="built-h">What I have built</h2>
          </div>
          <div className="grid-2">
            {shipped.map((p) => (
              <a
                key={p.slug}
                href={`#/builds/${p.slug}`}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <Card>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </Card>
              </a>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/builds">
              See all my work
            </a>
          </p>
        </section>

        <section className="section" aria-labelledby="lanes-h">
          <div className="section-head">
            <h2 id="lanes-h">Where the ideas come from</h2>
          </div>
          <ul className="about-lanes">
            {lanes.map((l) => (
              <li key={l.slug}>
                <a href={`#/lanes/${l.slug}`} data-lane={l.slug}>
                  <LaneMark lane={l.slug} size={20} />
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {posts.length > 0 && (
          <section className="section" aria-labelledby="story-h">
            <div className="section-head">
              <h2 id="story-h">Read this one</h2>
            </div>
            <a
              href={`#/writing/${posts[0].slug}`}
              className="raised card"
              style={{ display: 'block', textDecoration: 'none' }}
            >
              <h3>{posts[0].title}</h3>
              <p style={{ marginTop: 8 }}>{posts[0].dek}</p>
            </a>
          </section>
        )}

        <section className="section">
          <h2>Want to work together?</h2>
          <p className="lede" style={{ marginTop: 14 }}>
            Jobs, freelance work, or an idea you want built.
          </p>
          <p style={{ marginTop: 20 }}>
            <a className="btn btn--primary" href="#/contact">
              Get in touch
            </a>
          </p>
        </section>
      </div>
    </>
  )
}
