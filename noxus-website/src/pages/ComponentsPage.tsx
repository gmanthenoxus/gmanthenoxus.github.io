import { lanes } from '../data/lanes'
import { projects } from '../data/projects'
import { LaneMark } from '../ui/Icon'
import { Badge, Card, EmptyState, MetaChip, Slab, Stamp, Tagline } from '../ui/primitives'
import { LogRow } from '../components/LogRow'
import '../components/report/Report.css'
import { GuessFirst } from '../components/report/GuessFirst'
import { Ticker } from '../ui/Ticker'

// The living style guide. It imports what the site actually ships, so it cannot drift
// from the real components the way a hand-maintained gallery does.
//
// Not linked from the nav. Reachable at #/components.

const swatches: { name: string; token: string; hex: string; on: string; ratio: string }[] = [
  { name: 'Ink', token: '--ink', hex: '#0A0A0A', on: 'paper', ratio: '18.52 on paper' },
  { name: 'Paper', token: '--paper', hex: '#FFF6EC', on: 'ink', ratio: 'base' },
  { name: 'Sports', token: '--sports', hex: '#00A85A', on: 'ink', ratio: '6.36' },
  { name: 'Anime', token: '--anime', hex: '#FF3D81', on: 'ink', ratio: '5.88' },
  { name: 'Games', token: '--games', hex: '#00C2FF', on: 'ink', ratio: '9.58' },
  { name: 'Music', token: '--music', hex: '#5B22E0', on: 'paper', ratio: '7.14' },
  { name: 'Tech', token: '--tech', hex: '#FFB020', on: 'ink', ratio: '10.83' },
  { name: 'Fitness', token: '--fitness', hex: '#FF5A1F', on: 'ink', ratio: '6.35' },
  { name: 'Sneakers', token: '--sneakers', hex: '#0047FF', on: 'paper', ratio: '5.87' },
]

export function ComponentsPage() {
  const stalled = projects.find((p) => p.status === 'stalled')

  return (
    <div className="wrap">
      <section className="section" style={{ borderTop: 0 }}>
        <div className="section-head">
          <h2>Colour</h2>
          <Tagline>one per passion, ink and paper hold it together</Tagline>
        </div>
        <div className="wall">
          {swatches.map((s) => (
            <div key={s.name} className="raised" style={{ overflow: 'hidden' }}>
              <div style={{ height: 66, background: `var(${s.token})` }} />
              <div className="mono" style={{ padding: '9px 11px', background: 'var(--paper-2)' }}>
                {s.name}
                <span style={{ display: 'block', opacity: 0.82, fontWeight: 500 }}>
                  {s.hex}
                </span>
                <span style={{ display: 'block', opacity: 0.82, fontWeight: 500 }}>
                  {s.on} text, {s.ratio}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '18px', fontWeight: 500 }}>
          The text colour on each lane is fixed and contrast-checked. Ink on sports,
          anime, games, tech and fitness. Paper on music and sneakers only. Setting
          <code> data-lane</code> applies the fill and its required text colour together,
          so the pair cannot be split by accident.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Type</h2>
        </div>
        <div style={{ borderBottom: 'var(--border)', padding: '18px 0' }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 52,
              textTransform: 'uppercase',
              letterSpacing: '-0.045em',
            }}
          >
            Archivo 900
          </div>
          <span className="mono" style={{ opacity: 0.82 }}>
            display / clamp 3 to 6.6rem / uppercase only
          </span>
        </div>
        <div style={{ borderBottom: 'var(--border)', padding: '18px 0' }}>
          <p className="lede">
            Inter 500 carries the lede and body. It is the quiet one that stops the
            display face from being exhausting.
          </p>
          <span className="mono" style={{ opacity: 0.82 }}>
            body / 15 to 17.5px / max 74ch
          </span>
        </div>
        <div style={{ padding: '18px 0' }}>
          <div className="mono" style={{ fontSize: 12 }}>
            JetBrains Mono / badges, stamps, taglines
          </div>
          <span className="mono" style={{ opacity: 0.82 }}>
            mono / 9.5 to 12px / labels only, never a sentence
          </span>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Ticker</h2>
          <Tagline>motion move 3 of 3</Tagline>
        </div>
      </section>
      <Ticker items={['Static strings only', 'True for months', 'Never marketing']} />

      <div className="wrap">
        <section className="section">
          <div className="section-head">
            <h2>Buttons and badges</h2>
          </div>
          <div style={{ display: 'flex', gap: 11, flexWrap: 'wrap', alignItems: 'center' }}>
            <button className="btn btn--primary">Primary</button>
            <button className="btn">Secondary</button>
            <button className="btn btn--play">Play</button>
            <Badge status="shipped" />
            <Badge status="building" />
            <Badge status="stalled" />
            <Stamp date="2026-08-29" />
          </div>
          <p style={{ marginTop: 16 }}>
            Three status words exist and no more. Adding a fourth means changing the
            vocabulary in DESIGN-TOKENS.md first, which is a decision, not a tweak.
          </p>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Cards</h2>
            <Tagline>3px border, hard offset, no blur</Tagline>
          </div>
          <div className="grid-2">
            <Card>
              <h3>Card, resting</h3>
              <p>Paper-2 fill, 3px ink border, 4px hard offset shadow.</p>
            </Card>
            <Card>
              <h3>Card, hover</h3>
              <p>Lifts 2px, shadow grows to 7px. Hover it to see the one physical rule.</p>
            </Card>
          </div>
          <div className="grid-2" style={{ marginTop: 12 }}>
            <Card lane="music">
              <h3>Lane card, music</h3>
              <p>Paper text, because music is one of the two dark lanes.</p>
            </Card>
            <Card lane="tech">
              <h3>Lane card, tech</h3>
              <p>Ink text. The fill and text colour arrive together.</p>
            </Card>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Lane marks</h2>
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {lanes.map((l) => (
              <div key={l.slug} style={{ textAlign: 'center' }}>
                <LaneMark lane={l.slug} size={32} />
                <div className="mono" style={{ opacity: 0.82, marginTop: 6 }}>
                  {l.name}
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 16 }}>
            Lucide for UI affordances, custom marks for the seven passions, all on the
            same 24px grid at 2.2 stroke. No emoji anywhere.
          </p>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Meta chips and empty state</h2>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <MetaChip value="194" label="tests" />
            <MetaChip value="9" label="tax models" />
            <MetaChip value="2" label="shipped" />
          </div>
          <EmptyState>
            Nothing built in this lane yet. That is the point of the list: it shows what
            is real, not what is planned.
          </EmptyState>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Log row</h2>
            <Tagline>motion move 2 of 3</Tagline>
          </div>
          {stalled && <LogRow project={stalled} />}
          <p style={{ marginTop: 16 }}>
            The stalled variant throws at render if its lesson block is missing. A stalled
            thing without a lesson is just a gap.
          </p>
        </section>

        <section className="section" data-lane="tech">
          <div className="section-head">
            <h2>Guess first</h2>
            <Tagline>until a report has its own picture</Tagline>
          </div>
          <GuessFirst
            question="How many passions are on the home wall?"
            min={1}
            max={12}
            step={1}
            start={4}
            answer={7}
            format={String}
            verdict={(guess) => (guess === 7 ? 'Spot on.' : 'Seven, plus Real life.')}
          />
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Slab</h2>
            <Tagline>maximum one per screen</Tagline>
          </div>
          <Slab>
            <h2>The dark feature block</h2>
            <p style={{ color: 'rgba(255,246,236,.75)', marginTop: 12 }}>
              Used for the footer only. If two things on a screen
              are shouting, one of them is wrong.
            </p>
          </Slab>
        </section>
      </div>
    </div>
  )
}
