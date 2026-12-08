import { Card, Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'

// No contact FORM, deliberately. The site has no server and makes no network requests,
// so a form would either need a third-party endpoint (which breaks the no-data-leaves-
// here property the other builds are built on) or it would be a box that silently does
// nothing. A mailto is honest and works.
//
// @_athlee is absent: retired name, decision pending. See ME.md.

const routes = [
  {
    label: 'Email',
    value: 'thisisnoxus@gmail.com',
    href: 'mailto:thisisnoxus@gmail.com',
    note: 'Best for anything real. I read everything.',
  },
  {
    label: 'LinkedIn',
    value: 'mosesgana01',
    href: 'https://www.linkedin.com/in/mosesgana01/',
    note: 'The professional side. Roles, freelance work, and what I am building.',
  },
  {
    label: 'GitHub',
    value: 'gmanthenoxus',
    href: 'https://github.com/gmanthenoxus',
    note: 'The code, including the parts that did not work.',
  },
  {
    label: 'Instagram',
    value: '@just.callme_noxus',
    href: 'https://instagram.com/just.callme_noxus',
    note: 'The personal side. Courts, gym, whatever I am watching.',
  },
]

export function ContactPage() {
  return (
    <>
      <Ticker items={['Say something', 'I read everything', 'thisisnoxus@gmail.com']} lane="games" />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Contact</Tagline>
          <h1 style={{ fontSize: 'clamp(2.4rem,6.5vw,4.6rem)', marginTop: 16 }}>
            Got something
            <br />
            worth building?
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            Work, collaboration, or an idea you want to argue about. I read everything.
          </p>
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
                  <span className="mono" style={{ opacity: 0.6 }}>
                    {r.label}
                  </span>
                  <h3 style={{ marginTop: 6, textTransform: 'none' }}>{r.value}</h3>
                  <p style={{ marginTop: 8 }}>{r.note}</p>
                </Card>
              </a>
            ))}
          </div>
        </section>

        <section className="section">
          <p className="mono" style={{ opacity: 0.6 }}>
            No contact form. This site sends no data anywhere.
          </p>
        </section>
      </div>
    </>
  )
}
