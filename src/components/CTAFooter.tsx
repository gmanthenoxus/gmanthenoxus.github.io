import { Github, Instagram, Mail } from 'lucide-react'
import './CTAFooter.css'

// One clear next action, real links only: no dead ends, no promises of
// functionality that doesn't exist (SCOPE feature 4).
export function CTAFooter() {
  return (
    <footer className="section cta">
      <p className="section-label">Next</p>
      <h2>Follow the build</h2>
      <p>
        The most useful thing you can do from here is watch this happen. The
        build log above updates as the work moves. If any of it speaks to you,
        or you want to talk sport, anime, or building things, my inbox is open.
      </p>
      <ul className="cta__links">
        <li>
          <a href="https://github.com/gmanthenoxus">
            <Github size={16} strokeWidth={2} aria-hidden="true" />
            GitHub: gmanthenoxus
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/just.callme_noxus">
            <Instagram size={16} strokeWidth={2} aria-hidden="true" />
            Instagram: just.callme_noxus
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/_athlee">
            <Instagram size={16} strokeWidth={2} aria-hidden="true" />
            Athlee: @_athlee
          </a>
        </li>
        <li>
          <a href="mailto:thisisnoxus@gmail.com">
            <Mail size={16} strokeWidth={2} aria-hidden="true" />
            thisisnoxus@gmail.com
          </a>
        </li>
      </ul>
      <p className="cta__signoff">Moses Gana, building as Noxus, UK.</p>
    </footer>
  )
}
