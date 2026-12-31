import './Nav.css'

// Five links, and five is a cap not a starting point (SITE-PLAN.md). Analysis lives
// under Writing until there are at least three pieces: putting it in the nav earlier
// advertises an empty room.

const links = [
  { href: '#/lanes', label: 'Passions' },
  { href: '#/builds', label: 'Work' },
  { href: '#/writing', label: 'Writing' },
  { href: '#/about', label: 'About' },
  { href: '#/contact', label: 'Contact' },
]

export function Nav({ route }: { route: string }) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav__in">
        <a href="#/" className="nav__mark">
          NOXUS
        </a>
        <ul className="nav__links">
          {links.map((l) => {
            const current = route.startsWith(l.href) || (l.href === '#/writing' && route.startsWith('#/analysis'))
            return (
              <li key={l.href}>
                <a href={l.href} aria-current={current ? 'page' : undefined}>
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
