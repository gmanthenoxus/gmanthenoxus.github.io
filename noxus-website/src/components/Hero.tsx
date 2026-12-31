import './Hero.css'
import { now } from '../data/projects'
import { nowLabel } from '../lib/fresh'

// The hierarchy decision made concrete (SITE-PLAN.md): personality first, builds as
// receipts. The PRIMARY CTA is the participation one, the SECONDARY goes straight to
// the receipts. That second button is the whole hedge: someone deciding whether to hire
// Moses reaches proof in one action without personality being demoted.

export function Hero() {
  return (
    <header className="hero">
      <div className="hero__in">
        <div>
          <h1>
            I build <span className="hero__hl">tools</span>
            <br />
            <span className="hero__out">out of</span>
            <br />
            my hobbies
          </h1>
          <p className="lede">
            I'm Moses Gana, a UK developer with a master's in IT. I take the things I'm
            into, like sport, games and anime, and build tools for the annoying parts.
          </p>
          <div className="hero__cta">
            <a className="btn btn--play" href="#/builds/dead-or-injured">
              Play something
            </a>
            <a className="btn btn--primary" href="#/builds">
              See my work
            </a>
          </div>
        </div>

        <aside className="hero__card">
          <div className="mono hero__card-k">{nowLabel(now.lastUpdated)}</div>
          <p className="hero__card-body">{now.body[0]}</p>
        </aside>
      </div>
    </header>
  )
}
