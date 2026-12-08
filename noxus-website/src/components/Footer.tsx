import './Footer.css'

// Real links only. No placeholder hrefs, ever: a dead "#" link on a portfolio is a
// small lie about how finished the thing is.
//
// @_athlee is deliberately ABSENT. That handle sits under a retired name (see ME.md,
// "needs a decision before publishing"). It goes back in only once Moses decides
// whether it is renamed, retired, or left off.

const links = [
  { href: 'mailto:thisisnoxus@gmail.com', label: 'thisisnoxus@gmail.com' },
  { href: 'https://www.linkedin.com/in/mosesgana01/', label: 'LinkedIn / mosesgana01' },
  { href: 'https://github.com/gmanthenoxus', label: 'GitHub / gmanthenoxus' },
  { href: 'https://instagram.com/just.callme_noxus', label: '@just.callme_noxus' },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>
          Got something
          <br />
          worth building?
        </h2>
        <ul className="footer__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
