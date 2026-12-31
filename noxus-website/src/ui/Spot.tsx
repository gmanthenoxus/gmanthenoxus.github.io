import type { ReactNode } from 'react'
import './Scene.css'
import type { LaneSlug } from '../data/lanes'

// Small drawings that sit beside a title. Same shapes and class names as Scene.tsx, on a
// 120 x 120 square. Reports and posts are keyed by slug, so a new one simply has none.

const SEVEN = ['sports', 'anime', 'games', 'music', 'tech', 'fitness', 'sneakers']

const spots: Record<string, ReactNode> = {
  // An hour, and the slice of it you keep.
  'shift-pay': (
    <>
      <circle className="paper" cx="60" cy="60" r="48" />
      <path className="lane" d="M60 60 V12 A48 48 0 1 1 18.4 84 Z" />
      <path className="thin" d="M60 60 V26 M60 60 L84 74" />
      <circle className="ink" cx="60" cy="60" r="6" />
    </>
  ),
  // The phone that rings.
  'black-tax': (
    <>
      <path className="paper" d="M38 8 H82 Q90 8 90 16 V104 Q90 112 82 112 H38 Q30 112 30 104 V16 Q30 8 38 8 Z" />
      <path className="lane" d="M40 22 H80 V92 H40 Z" />
      <path className="ink" d="M60 34 a10 10 0 1 0 .1 0 Z M44 84 C44 60 76 60 76 84 Z" />
      <path className="thin" d="M16 38 C8 50 8 66 16 78 M104 38 C112 50 112 66 104 78 M54 102 H66" />
    </>
  ),
  // Two cars, a gap between them.
  'driving-test-centres': (
    <>
      <path className="ink" d="M44 6 H76 L108 114 H12 Z" />
      <path className="paper" d="M57 14 H63 L64 34 H56 Z M55 48 H65 L66 70 H54 Z M53 84 H67 L68 108 H52 Z" />
      <path className="lane" d="M62 92 V78 L68 62 H92 L98 78 V92 Z" />
      <path className="paper" d="M71 67 H89 L93 78 H67 Z" />
      <path className="lane" d="M34 40 V30 L38 20 H52 L56 30 V40 Z" />
    </>
  ),
  // A door in this world, and hills in the other one.
  'isekai-seasons': (
    <>
      <path className="paper" d="M10 8 H78 V112 H10 Z" />
      <path className="lane" d="M10 82 L32 54 L48 74 L60 60 L78 82 V112 H10 Z" />
      <circle className="lane" cx="56" cy="32" r="10" />
      <path className="ink" d="M78 8 L110 20 V118 L78 112 Z" />
      <circle className="paper" cx="87" cy="66" r="4" />
    </>
  ),
  // Three things standing on each other.
  'what-i-built-in-2026': (
    <>
      <path data-lane="sports" className="lane" d="M8 72 H56 V110 H8 Z" />
      <path data-lane="tech" className="lane" d="M64 72 H112 V110 H64 Z" />
      <path data-lane="games" className="lane" d="M36 34 H84 V72 H36 Z" />
      <path className="thin" d="M60 34 V8" />
      <path data-lane="anime" className="lane" d="M60 8 L88 16 L60 25 Z" />
    </>
  ),
  // Four that didn't, one that did.
  'built-it-five-times': (
    <>
      <path className="paper" d="M6 8 H34 V36 H6 Z M46 8 H74 V36 H46 Z M86 8 H114 V36 H86 Z M6 50 H34 V78 H6 Z" />
      <path className="thin" d="M13 15 L27 29 M27 15 L13 29 M53 15 L67 29 M67 15 L53 29 M93 15 L107 29 M107 15 L93 29 M13 57 L27 71 M27 57 L13 71" />
      <path className="lane" d="M48 50 H112 V112 H48 Z" />
      <path className="tick" d="M62 82 L75 95 L99 66" />
    </>
  ),
  // The old version of this site. The seven passions are the part that stayed.
  '49-project-quest': (
    <>
      <path className="paper" d="M12 10 H108 V110 H12 Z" />
      <path className="ink" d="M12 10 H108 V28 H12 Z" />
      {SEVEN.map((lane, i) => (
        <path key={lane} data-lane={lane} className="lane" d={`M${20 + (i % 3) * 28} ${36 + Math.floor(i / 3) * 24} h24 v18 h-24 Z`} />
      ))}
    </>
  ),
  scope: (
    <>
      <path className="limb" d="M36 56 V38 C36 6 84 6 84 38 V56" strokeWidth="12" />
      <path className="lane" d="M20 54 H100 V110 H20 Z" />
      <path className="ink" d="M60 68 a9 9 0 0 1 5 16 L68 98 H52 L55 84 a9 9 0 0 1 5 -16 Z" />
    </>
  ),
  plan: (
    <>
      <path className="lane" d="M10 18 H110 V102 H10 Z" />
      <path className="thin" d="M26 86 V48 L60 32 L94 48 V86 Z M50 86 V64 H70 V86 M26 48 H94" />
    </>
  ),
  parked: (
    <>
      <path className="limb" d="M60 70 V114" strokeWidth="10" />
      <path className="lane" d="M22 8 H98 V80 H22 Z" />
      <path className="letter" d="M48 68 V22 H62 C82 22 82 50 62 50 H48" />
    </>
  ),
  testing: (
    <>
      <path className="paper" d="M12 66 H76 V110 H12 Z" />
      <path className="thin" d="M44 66 L38 80 L50 88 L42 110" />
      <path className="limb" d="M104 78 L66 34" strokeWidth="11" />
      <path className="lane" d="M32 38 L70 6 L88 26 L50 58 Z" />
    </>
  ),
  notes: (
    <>
      <path className="paper" d="M24 8 H98 V112 H24 Z" />
      <path className="lane" d="M24 8 H44 V112 H24 Z" />
      <path className="thin" d="M56 34 H86 M56 54 H86 M56 74 H74" />
    </>
  ),
  facts: (
    <>
      <path className="lane" d="M8 26 H48 L58 38 H112 V106 H8 Z" />
      <path className="paper" d="M8 50 H112 V106 H8 Z" />
      <path className="tick" d="M42 78 L55 91 L80 64" />
    </>
  ),
}

export function Spot({ name, lane }: { name: string; lane: LaneSlug }) {
  const art = spots[name]
  if (!art) return null
  return (
    <svg className="scene spot" viewBox="0 0 120 120" data-lane={lane} aria-hidden="true">
      {art}
    </svg>
  )
}
