import './ContactPage.css'
import { Card, Tagline } from '../ui/primitives'
import { Scene } from '../ui/Scene'
import { countsVisits } from '../lib/visits'

// No contact FORM, deliberately. The site has no server, so a form would either
// need a third-party endpoint to send people's messages to, or it would be a box that
// silently does nothing. A mailto is honest and works.
//
// @_athlee is absent: retired name, decision pending. See ME.md.

const routes = [
  {
    label: 'CV',
    value: 'Download (PDF)',
    href: './moses-gana-cv.pdf',
  },
  {
    label: 'Email',
    value: 'thisisnoxus@gmail.com',
    href: 'mailto:thisisnoxus@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'mosesgana01',
    href: 'https://www.linkedin.com/in/mosesgana01/',
  },
  {
    label: 'GitHub',
    value: 'gmanthenoxus',
    href: 'https://github.com/gmanthenoxus',
  },
  {
    label: 'Instagram',
    value: '@just.callme_noxus',
    href: 'https://instagram.com/just.callme_noxus',
  },
]

export function ContactPage() {
  return (
    <>
      <div className="wrap">
        <section className="section contact-top" style={{ borderTop: 0 }}>
          <div>
            <Tagline>Contact</Tagline>
            <h1 style={{ fontSize: 'clamp(2.4rem,6.5vw,4.6rem)', marginTop: 16 }}>
              Got something
              <br />
              worth building?
            </h1>
            <p className="lede" style={{ marginTop: 22 }}>
              Jobs, freelance work, or an idea you want built.
            </p>
          </div>
          <Scene lane="tech" of="contact" />
        </section>

        <section className="section" aria-label="Ways to reach me">
          <div className="grid-2">
            {routes.map((r) => (
              <a
                key={r.label}
                href={r.href}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <Card>
                  <span className="mono" style={{ opacity: 0.82 }}>
                    {r.label}
                  </span>
                  <h2 style={{ marginTop: 6, textTransform: 'none', fontSize: 'var(--size-h3)' }}>{r.value}</h2>
                </Card>
              </a>
            ))}
          </div>
          {countsVisits && (
            <p style={{ marginTop: 28 }}>This site counts visits without cookies.</p>
          )}
        </section>

      </div>
    </>
  )
}
