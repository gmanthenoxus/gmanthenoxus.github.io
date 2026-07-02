import './Header.css'

// No nav menu: single-page site per ARCHITECTURE.
export function Header() {
  return (
    <header className="header">
      <span className="header__wordmark">Noxus</span>
      <a href="mailto:thisisnoxus@gmail.com">thisisnoxus@gmail.com</a>
    </header>
  )
}
