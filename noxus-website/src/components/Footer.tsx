import './Footer.css'

// Real links only. No placeholder hrefs, ever: a dead "#" link on a portfolio is a
// small lie about how finished the thing is.
//
// @_athlee is deliberately ABSENT. That handle sits under a retired name (see ME.md,
// "needs a decision before publishing"). It goes back in only once Moses decides
// whether it is renamed, retired, or left off.

const links = [
  { href: './moses-gana-cv.pdf', label: 'CV (PDF)' },
  { href: 'mailto:thisisnoxus@gmail.com', label: 'Email' },
  { href: 'https://www.linkedin.com/in/mosesgana01/', label: 'LinkedIn' },
  { href: 'https://github.com/gmanthenoxus', label: 'GitHub' },
  { href: 'https://instagram.com/just.callme_noxus', label: 'Instagram' },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>
          Let's work
          <br />
          together
        </h2>
        <ul className="footer__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <p className="footer__mail">thisisnoxus@gmail.com</p>
      </div>
    </footer>
  )
}
