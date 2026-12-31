import { useEffect, useRef, useState, type ReactNode } from 'react'
import './Scene.css'
import type { LaneSlug } from '../data/lanes'
import { speedLines } from '../cards/figures'

// One drawn moment per passion, taken from that passion's own origin story. Same rules as the
// anime characters: flat shapes, one ink outline, the passion's colour for the thing that
// matters. Class names: `ink`, `paper` and `lane` are fills, `limb` is a thick ink line,
// `go` is the one part that moves.

const LINES = speedLines(200, 130, 128, 520, 38)

const limb = (d: string, width = 18) => <path className="limb" d={d} strokeWidth={width} />

const scenes: Record<LaneSlug | 'contact', ReactNode> = {
  // The first shot went in.
  sports: (
    <>
      <path className="ink" d="M352 60 h16 v200 h-16 Z" />
      <path className="paper" d="M232 14 H356 V104 H232 Z" />
      <path className="thin" d="M270 48 H318 V90 H270 Z" />
      <g className="go go--shot">
        <circle className="lane" cx="294" cy="172" r="23" />
        <path className="thin" d="M271 172 H317 M294 149 V195 M278 156 C290 166 290 178 278 188 M310 156 C298 166 298 178 310 188" />
      </g>
      <path className="thin" d="M256 104 L272 152 L316 152 L332 104 M270 104 L284 152 M294 104 V152 M318 104 L304 152 M262 122 H326 M268 138 H320" />
      <path className="lane" d="M248 96 H340 V108 H248 Z" />
      <circle className="ink" cx="92" cy="118" r="24" />
      {limb('M92 134 V160', 20)}
      {limb('M92 160 V196', 36)}
      {limb('M100 146 L128 108 L150 78')}
      {limb('M84 150 L110 120 L132 92', 14)}
      {limb('M84 200 L76 230 L74 258')}
      {limb('M100 200 L112 230 L108 258')}
    </>
  ),
  // Flat board games on the left, then everything was 3D.
  games: (
    <>
      <path className="paper" d="M30 96 H150 V216 H30 Z" />
      <path className="lane" d="M30 96 H76 V142 H30 Z M104 170 H150 V216 H104 Z" />
      <path className="ink" d="M104 96 H150 V142 H104 Z M30 170 H76 V216 H30 Z" />
      <path className="paper" d="M90 134 L112 156 L90 178 L68 156 Z" />
      <path className="ink" d="M134 244 L146 196 C128 186 132 158 154 158 C176 158 180 186 162 196 L174 244 Z" />
      <g className="go go--roll">
        <path className="paper" d="M282 40 L364 84 L282 128 L200 84 Z" />
        <path className="lane" d="M200 84 L282 128 V226 L200 182 Z" />
        <path className="paper" d="M364 84 L282 128 V226 L364 182 Z" />
        <ellipse className="ink" cx="282" cy="84" rx="15" ry="9" />
        <path className="ink" d="M218 118 a9 12 -20 1 0 .1 0 Z M264 176 a9 12 -20 1 0 .1 0 Z M241 146 a9 12 -20 1 0 .1 0 Z" />
        <path className="ink" d="M304 134 a9 12 20 1 0 .1 0 Z M342 158 a9 12 20 1 0 .1 0 Z M304 180 a9 12 20 1 0 .1 0 Z M342 112 a9 12 20 1 0 .1 0 Z" />
      </g>
    </>
  ),
  // The saxophone.
  music: (
    <>
      <path className="tube" d="M104 58 L140 36 C164 26 176 42 178 66 L188 176 C194 238 262 232 264 176 L266 150" />
      <path className="tube tube--in" d="M104 58 L140 36 C164 26 176 42 178 66 L188 176 C194 238 262 232 264 176 L266 150" />
      <path className="lane" d="M244 154 L220 88 C250 74 296 76 322 92 L288 156 Z" />
      <path className="ink" d="M86 62 L112 46 L118 58 L92 76 Z" />
      <circle className="paper" cx="181" cy="92" r="11" />
      <circle className="paper" cx="184" cy="122" r="11" />
      <circle className="paper" cx="187" cy="152" r="11" />
      <circle className="paper" cx="226" cy="206" r="13" />
      <g className="go go--notes">
        <path className="ink" d="M316 66 V22 L350 14 V58 A11 9 0 1 1 342 50 V28 L324 32 V66 A11 9 0 1 1 316 58 Z" />
        <path className="ink" d="M262 52 V16 L270 14 C272 24 284 26 282 40 C278 32 272 32 270 32 V54 A10 8 0 1 1 262 46 Z" />
        <path className="ink" d="M368 124 V88 L376 86 C378 96 390 98 388 112 C384 104 378 104 376 104 V126 A10 8 0 1 1 368 118 Z" />
      </g>
    </>
  ),
  // The first computer, in a cyber cafe, with a first web page on it.
  tech: (
    <>
      <path className="ink" d="M0 226 H400 V260 H0 Z" />
      <path className="paper" d="M150 186 H250 L264 226 H136 Z" />
      <path className="paper" d="M104 16 H296 Q310 16 310 30 V176 Q310 190 296 190 H104 Q90 190 90 176 V30 Q90 16 104 16 Z" />
      <path className="ink" d="M112 36 H288 V160 H112 Z" />
      <text className="code" x="128" y="72">{'<h1>'}</text>
      <text className="code code--on" x="146" y="104">Hello</text>
      <text className="code" x="128" y="136">{'</h1>'}</text>
      <path className="lane go go--type" d="M232 84 H246 V108 H232 Z" />
      <circle className="lane" cx="286" cy="175" r="6" />
      <path className="paper" d="M44 216 H196 L206 244 H34 Z" />
      <path className="thin" d="M56 225 H186 M52 234 H190" />
      <path className="paper" d="M326 226 C326 198 372 198 372 226 V242 H326 Z" />
      <path className="thin" d="M349 206 V222" />
    </>
  ),
  // Press-ups, because the seniors said so.
  fitness: (
    <>
      <path className="ink" d="M0 240 H400 V260 H0 Z" />
      <g className="go go--press">
        <circle className="ink" cx="286" cy="118" r="26" />
        <path className="lane" d="M262 108 L311 98 L313 112 L262 122 Z" />
        {limb('M250 150 L150 190', 40)}
        {limb('M150 192 L54 228', 24)}
      </g>
      {limb('M248 154 L262 196 L250 232', 20)}
      {limb('M250 234 H276', 14)}
      {limb('M52 226 L62 236', 16)}
      <g className="go go--sweat">
        <path className="lane" d="M326 92 C338 108 336 118 326 118 C316 118 314 108 326 92 Z" />
        <path className="lane" d="M344 126 C354 140 352 148 344 148 C336 148 334 140 344 126 Z" />
        <path className="lane" d="M318 58 C328 72 326 80 318 80 C310 80 308 72 318 58 Z" />
      </g>
    </>
  ),
  // Size 44, whatever that means this time.
  sneakers: (
    <>
      <path className="lane" d="M48 190 C40 146 54 104 62 62 C80 74 116 74 138 54 L176 104 C200 128 238 138 292 144 C334 150 356 166 358 190 Z" />
      <path className="paper" d="M292 144 C334 150 356 166 358 190 H268 C266 172 274 156 292 144 Z" />
      <path className="paper" d="M50 124 C84 128 104 150 104 190 H48 C44 168 45 146 50 124 Z" />
      <path className="paper" d="M138 54 L176 104 C194 122 214 132 240 138 L222 164 C184 156 148 126 116 66 Z" />
      <path className="lace" d="M134 84 L164 66 M150 106 L180 92 M170 126 L200 110 M194 143 L220 126" />
      <path className="ink" d="M40 186 H366 C374 208 366 226 348 226 H60 C40 226 34 206 40 186 Z" />
      <path className="stitch" d="M60 206 H350" />
      <g className="go go--swing">
        <path className="thin" d="M152 62 C200 20 240 20 272 34" />
        <path className="paper" d="M262 26 L346 14 L356 82 L272 94 Z" />
        <text className="tag" x="311" y="72" transform="rotate(-8 311 60)">44</text>
      </g>
    </>
  ),
  // A night shift, one torch, and the clock.
  life: (
    <>
      <path className="night" d="M0 0 H400 V260 H0 Z" />
      <circle className="paper" cx="330" cy="58" r="36" />
      <path className="thin" d="M330 34 V58 L346 68" />
      <path className="wall" d="M196 104 H400 V236 H196 Z" />
      <path className="paper" d="M218 124 H252 V158 H218 Z M344 124 H378 V158 H344 Z" />
      <path className="paper" d="M280 160 H318 V236 H280 Z" />
      <path className="beam go go--beam" d="M136 158 L372 108 V236 H372 Z" />
      <path className="thin" d="M280 160 H318 V236 H280 Z" />
      <path className="paper" d="M0 236 H400 V260 H0 Z" />
      <path className="paper" d="M52 86 C52 62 108 62 108 86 L124 92 V100 H50 Z" />
      <circle className="paper" cx="80" cy="112" r="20" />
      <path className="wall" d="M52 86 C52 58 108 58 108 86 L126 93 V101 H50 Z" />
      <path className="paper" d="M48 142 C56 130 104 130 112 142 L110 194 H50 Z" />
      <path className="wall" d="M54 192 H106 L104 238 H86 L80 208 L74 238 H56 Z" />
      <path className="paper" d="M90 146 L136 150 V166 L90 164 Z" />
      <path className="wall" d="M130 148 H152 V168 H130 Z" />
    </>
  ),
  // An idea, posted.
  contact: (
    <>
      <g className="go go--idea">
        <path className="lane" d="M200 14 C252 14 262 72 226 98 L222 122 H178 L174 98 C138 72 148 14 200 14 Z" />
        <path className="thin" d="M184 62 L200 78 L216 62 M200 78 V118" />
        <path className="ink" d="M178 122 H222 V146 H178 Z" />
      </g>
      <path className="paper" d="M84 124 L200 196 L316 124 V244 H84 Z" />
      <path className="thin" d="M84 244 L170 178 M316 244 L230 178" />
    </>
  ),
  // One swing.
  anime: (
    <>
      <path className="lane go go--slash" d="M22 214 C64 60 232 -14 384 40 C250 34 110 96 22 214 Z" />
      <path className="paper" d="M130 176 L338 58 C352 48 360 40 366 30 C368 48 362 62 350 72 L142 196 Z" />
      <path className="thin" d="M144 182 L344 68" />
      <path className="lane" d="M112 164 L128 154 L156 202 L140 212 Z" />
      {limb('M124 190 L52 232', 24)}
      <path className="stitch" d="M116 194 L58 228" />
    </>
  ),
}

/** The scene for a passion. Its one moving part plays once, when it comes on screen. */
export function Scene({ lane, of = lane }: { lane: LaneSlug; of?: keyof typeof scenes }) {
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!box.current) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.6 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={box} className={`scene raised ${seen ? 'is-seen' : ''}`} data-lane={lane} aria-hidden="true">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
        {lane !== 'life' && <path className="lines" d={LINES} />}
        {scenes[of]}
      </svg>
    </div>
  )
}
