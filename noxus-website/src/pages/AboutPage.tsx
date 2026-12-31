import './AboutPage.css'
import type { LaneSlug } from '../data/lanes'
import { posts } from '../data/posts'
import { Card, Tagline } from '../ui/primitives'
import { Spot } from '../ui/Spot'

// Leads with HOW I WORK, not with what I like.
//
// The reasoning (SITE-PLAN, recommendation 1): the frozen scope, the adversarial QA pass
// and the parking lot are the most convincing evidence on the whole site for anyone
// deciding whether to trust Moses with a build, and they currently exist only inside
// repos where nobody can see them. The passions still lead the SITE; on this page, the
// process leads, because this is the page the paying visitor lands on.
//
// Copy drafted through the noxus-copywriter seat. Facts from ME.md only.

const process: { artifact: string; art: string; lane: LaneSlug; title: string; body: string }[] = [
  {
    artifact: 'Scope',
    art: 'scope',
    lane: 'tech',
    title: 'I decide what I am building, then lock it',
    body: 'Written down before any code and not changed mid-build.',
  },
  {
    artifact: 'Plan',
    art: 'plan',
    lane: 'games',
    title: 'I plan the structure first',
    body: 'Data, file structure and the reason for each decision, written before the first file.',
  },
  {
    artifact: 'Parking lot',
    art: 'parked',
    lane: 'fitness',
    title: 'New ideas wait their turn',
    body: 'Ideas that come up mid-build are saved for later, not added.',
  },
  {
    artifact: 'Testing',
    art: 'testing',
    lane: 'anime',
    title: 'Something tries to break it before launch',
    body: 'Each build is checked against the scope by a review that only looks for problems.',
  },
  {
    artifact: 'Handover',
    art: 'notes',
    lane: 'sports',
    title: 'Every session ends with notes',
    body: 'Every session ends with notes on what changed, what I assumed and what is still open.',
  },
  {
    artifact: 'Facts file',
    art: 'facts',
    lane: 'tech',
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
  return (
    <>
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
                <div className="process__step">
                  <Spot name={step.art} lane={step.lane} />
                  <div>
                    <span className="mono process__artifact">{step.artifact}</span>
                    <h3 style={{ marginTop: 8 }}>{step.title}</h3>
                    <p style={{ marginTop: 8 }}>{step.body}</p>
                  </div>
                </div>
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
