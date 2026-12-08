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
    artifact: 'SCOPE.md',
    title: 'I freeze what I am building',
    body: 'Before any code, I write down exactly what the thing is, and then I am not allowed to edit it mid-build. Every project I abandoned died the same way: it worked, I decided it was not enough yet, and I added until the rewrite never finished.',
  },
  {
    artifact: 'ARCHITECTURE.md',
    title: 'I decide the shape before the first file',
    body: 'Data model, folder structure, and a log of the decisions with the reason attached. The reason matters more than the decision. Six weeks later I cannot remember why I did something, and a note that says why is the difference between changing it safely and being scared of it.',
  },
  {
    artifact: 'PARKING.md',
    title: 'Good ideas go in a file, not in the app',
    body: 'Mid-build ideas are not rejected, they are parked with a date. It sounds like admin. It is the single thing that stopped version six going the way of versions one through five.',
  },
  {
    artifact: 'QA-REPORT.md',
    title: 'Something adversarial tries to break it',
    body: 'Before anything deploys, the build gets tested against the frozen scope by something whose only job is to find what is wrong with it. It never fixes anything, so it has no reason to go easy.',
  },
  {
    artifact: 'HANDOVER.md',
    title: 'Every session ends written down',
    body: 'What got done, what I assumed, what is risky, what is still open. I work in short bursts around shifts, so the notes are the only memory the work has.',
  },
  {
    artifact: 'CONTEXT.md',
    title: 'Published facts come from one file',
    body: 'Each project carries one file that says what is true about it right now and what must not be said. If a fact is not in there, it does not go on this site. It is why this page has no traction numbers on it.',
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
      <Ticker items={['Moses Gana', 'Noxus', 'UK', 'Building in the open']} lane="tech" />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>About</Tagline>
          <h1 style={{ fontSize: 'clamp(2.4rem,6.5vw,4.6rem)', marginTop: 16 }}>
            I build tools out of
            <br />
            the things I already love
          </h1>
          <p className="lede" style={{ marginTop: 22, maxWidth: '54ch' }}>
            I am Moses Gana. Online I go by Noxus, which started as a gamertag over ten
            years ago and stuck. Bachelor's and master's in IT, years of building
            websites and solving problems, and now I build small tools that fix things I
            actually run into.
          </p>
        </section>

        {/* The lead section, on purpose. */}
        <section className="section" aria-labelledby="how-h">
          <div className="section-head">
            <h2 id="how-h">How I work</h2>
            <Tagline>the part that is actually unusual</Tagline>
          </div>
          <p className="lede" style={{ marginBottom: 26 }}>
            I came up building websites and solving problems, and AI is the newest tool
            on that bench, not the reason any of it works. What makes it work is the
            process. Six files, each one there because something went wrong without it.
          </p>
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
            <Tagline>all of it used in something live or built</Tagline>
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
            </a>
          </p>
        </section>

        <section className="section" aria-labelledby="built-h">
          <div className="section-head">
            <h2 id="built-h">What that has produced</h2>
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
              Everything, including what stalled
            </a>
          </p>
        </section>

        <section className="section" aria-labelledby="lanes-h">
          <div className="section-head">
            <h2 id="lanes-h">Where the ideas come from</h2>
          </div>
          <p style={{ marginBottom: 20 }}>
            Seven things I actually do. They are not a list I picked to look well
            rounded, they are what I spend my time on, and the tools come out of them.
          </p>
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
              <h2 id="story-h">The honest version</h2>
            </div>
            <p style={{ marginBottom: 18 }}>
              If you want the part that is not a highlight reel, start here.
            </p>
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
          <h2>Want to build something?</h2>
          <p className="lede" style={{ marginTop: 14 }}>
            If you have a problem that looks like one of mine, I am easy to reach.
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
