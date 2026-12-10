import { LaneWall } from '../components/LaneWall'
import { Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'

// The lanes index reuses the home wall rather than inventing a second layout for the
// same seven things. One component, one place to fix it.

export function LanesIndex() {

  return (
    <>
      <Ticker items={['Sports', 'Anime', 'Games', 'Music', 'Tech', 'Fitness', 'Sneakers']} />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Passions</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            Seven things
            <br />
            I actually do
          </h1>
        </section>

        <section className="section" aria-label="All lanes">
          <LaneWall />
        </section>
      </div>
    </>
  )
}
