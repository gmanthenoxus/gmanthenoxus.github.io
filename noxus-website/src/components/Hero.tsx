import './Hero.css'
import { now } from '../data/projects'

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
            Moses Gana, UK. Seven things I am into, and a habit of turning the annoying
            parts of them into software.
          </p>
          <div className="hero__cta">
            <a className="btn btn--play" href="#/lanes">
              Pick a lane
            </a>
            <a className="btn btn--primary" href="#/builds">
              See what I have shipped
            </a>
          </div>
        </div>

        <aside className="hero__card">
          <div className="mono hero__card-k">Right now</div>
          <p className="hero__card-body">{now.body[0]}</p>
        </aside>
      </div>
    </header>
  )
}
