import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import './LaneWall.css'
import { lanes, type LaneSlug } from '../data/lanes'
import { thingsIn } from '../data/links'
import { isStale, nowLabel } from '../lib/fresh'
import { ArrowRight, LaneMark } from '../ui/Icon'

// The home page's one big moment, and the site's main navigation. Tap a passion and it
// opens where it stands, with everything that belongs to it inside.
//
// One tile is always open, so the wall never has a gap and nobody has to guess that tiles
// open. The tiles that make room slide from where they were (measure before, measure
// after, animate the difference), so you can follow each one.

const MOVE = 300
const EASE = 'cubic-bezier(0.2, 0, 0, 1)'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Where a tile opens: as near as it can get to where it sits closed, so the wall always
    fills its grid. Four columns on a big screen, two on a small one. */
const spot = (i: number) =>
  ({ '--col': Math.min((i % 4) + 1, 3), '--row': Math.floor(i / 4) + 1, '--row-small': Math.floor(i / 2) + 1 }) as CSSProperties

export function LaneWall() {
  const [open, setOpen] = useState<LaneSlug>('games')
  const wall = useRef<HTMLUListElement>(null)
  const before = useRef<Map<Element, DOMRect> | null>(null)
  const tapped = useRef<Element | null>(null)

  const pick = (slug: LaneSlug, tile: Element | null) => {
    if (slug === open || !wall.current) return
    before.current = new Map([...wall.current.children].map((el) => [el, el.getBoundingClientRect()]))
    tapped.current = tile
    setOpen(slug)
  }

  useLayoutEffect(() => {
    const was = before.current
    before.current = null
    if (!was) return

    // A tile above closing would pull the tapped one off a phone screen. Keep it in view.
    const tile = tapped.current
    if (tile) {
      const top = tile.getBoundingClientRect().top
      const edge = 12
      if (top < edge || top > window.innerHeight * 0.7) {
        window.scrollBy({ top: top - Math.max(edge, was.get(tile)?.top ?? edge), behavior: 'instant' })
      }
    }
    if (calm()) return

    for (const [el, from] of was) {
      const to = el.getBoundingClientRect()
      const x = from.left - to.left
      const y = from.top - to.top
      if (!x && !y && from.width === to.width) continue
      const grows = to.width > from.width || to.height > from.height + 40
      el.animate(
        grows
          ? [
              { transform: `translate(${x}px, ${y}px)`, clipPath: `inset(0 ${Math.max(0, to.width - from.width)}px ${Math.max(0, to.height - from.height)}px 0)` },
              { transform: 'none', clipPath: 'inset(0 -9px -9px 0)' },
            ]
          : [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
        { duration: MOVE, easing: EASE },
      )
    }
  }, [open])

  return (
    <ul className="wall lane-wall" ref={wall}>
      {lanes.map((lane, i) => {
        const isOpen = lane.slug === open
        const things = thingsIn(lane.slug)
        return (
          <li
            key={lane.slug}
            className={`lane-tile ${isOpen ? 'is-open' : 'raised raised--tile'}`}
            data-lane={lane.slug}
            style={spot(i)}
          >
            <h3 className="lane-tile__h">
              <button
                type="button"
                className="lane-tile__btn"
                aria-expanded={isOpen}
                aria-controls={`lane-${lane.slug}`}
                onClick={(e) => pick(lane.slug, e.currentTarget.closest('li'))}
              >
                <LaneMark lane={lane.slug} />
                <span>
                  <span className="lane-tile__name">{lane.name}</span>
                  <span className="mono lane-tile__status">{lane.status}</span>
                </span>
              </button>
            </h3>
            <div className="lane-tile__in" id={`lane-${lane.slug}`} hidden={!isOpen}>
              {things.length > 0 ? (
                <ul className="lane-tile__things">
                  {things.map((t) => (
                    <li key={t.href}>
                      <a href={t.href}>
                        <span>
                          <b>{t.title}</b>
                          <span>{t.line}</span>
                        </span>
                        <ArrowRight size={20} strokeWidth={2.6} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <p>{lane.statement}</p>
                  {lane.now && (
                    <dl className="lane-tile__now">
                      {isStale(lane.now.updated) && <dt className="mono">{nowLabel(lane.now.updated)}</dt>}
                      {lane.now.items.map((i) => (
                        <dd key={i.label}>
                          {i.label}: <b>{i.value}</b>
                        </dd>
                      ))}
                    </dl>
                  )}
                </>
              )}
              <a className="mono lane-tile__all" href={`#/lanes/${lane.slug}`}>
                All of {lane.name.toLowerCase()}
              </a>
            </div>
          </li>
        )
      })}
      <li className="lane-tile lane-tile--ask raised raised--tile">
        <a href="#/contact">
          <ArrowRight size={26} strokeWidth={2.4} aria-hidden="true" />
          <span>
            <span className="lane-tile__name">Your idea</span>
            <span className="mono lane-tile__status">tell me about it</span>
          </span>
        </a>
      </li>
    </ul>
  )
}
