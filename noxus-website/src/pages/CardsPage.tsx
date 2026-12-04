import { CardLab } from '../cards/CardLab'

// Not linked from the nav, same as #/components. Reachable at #/cards.
//
// This is a working page, not a public one: it exists so the three share cards can be
// judged at full size and on a real phone before the interactions that feed them are built.

export function CardsPage() {
  return (
    <div className="wrap">
      <section className="section" style={{ borderTop: 0 }}>
        <div className="section-head">
          <h2>Card lab</h2>
          <span className="mono">shared image export</span>
        </div>
        <p className="lede" style={{ maxWidth: 'var(--measure)' }}>
          Three of the seven lanes end in a downloadable image. That is one piece of
          machinery, not three: one canvas engine, one set of Titan tokens, three layouts.
          Here they are at full export size.
        </p>
        <CardLab />
      </section>
    </div>
  )
}
