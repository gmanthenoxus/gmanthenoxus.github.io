import { LaneWall } from '../components/LaneWall'
import { Tagline } from '../ui/primitives'
import { Ticker } from '../ui/Ticker'
import { lanes } from '../data/lanes'

// The lanes index reuses the home wall rather than inventing a second layout for the
// same seven things. One component, one place to fix it.

export function LanesIndex() {
  const built = lanes.filter((l) => l.builds.length > 0).length

  return (
    <>
      <Ticker items={['Seven lanes', 'All of them genuinely mine', 'Not all of them built']} />
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <Tagline>Lanes</Tagline>
          <h1 style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', marginTop: 16 }}>
            Seven things
            <br />
            I actually do
          </h1>
          <p className="lede" style={{ marginTop: 22 }}>
            What I spend my time on, and where the tools come from. {built} of the seven
            have something shipped in them so far.
          </p>
        </section>

        <section className="section" aria-label="All lanes">
          <LaneWall />
        </section>
      </div>
    </>
  )
}
