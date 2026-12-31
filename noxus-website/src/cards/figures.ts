// The six people you can turn out to be, drawn by hand as flat shapes on a 400 x 400 square.
// One set of shapes feeds both the quiz (SVG) and the card (canvas), so they always match.

import type { Role } from '../lib/sheet'

export type Tone = 'ink' | 'paper' | 'lane'

export interface Shape {
  d: string
  fill: Tone
  /** An ink outline. Left off shapes that are ink already. */
  line?: boolean
}

const ink = (d: string): Shape => ({ d, fill: 'ink' })
const paper = (d: string): Shape => ({ d, fill: 'paper', line: true })
const lane = (d: string): Shape => ({ d, fill: 'lane', line: true })

const BODY = 'M22 400 C30 322 92 296 164 284 L164 236 L236 236 L236 284 C308 296 370 322 378 400 Z'
const FACE = 'M130 138 C130 212 158 252 200 268 C242 252 270 212 270 138 C270 84 130 84 130 138 Z'

/** An eye as a tall ink oval. */
const eye = (x: number, y: number, rx = 8, ry = 13) =>
  ink(`M${x - rx} ${y} A${rx} ${ry} 0 1 0 ${x + rx} ${y} A${rx} ${ry} 0 1 0 ${x - rx} ${y} Z`)

export const FIGURES: Record<Role, Shape[]> = {
  // Spikes, a plaster, a scarf in the wind.
  Protagonist: [
    lane('M250 292 L392 214 L372 262 L398 282 L262 326 Z'),
    ink(BODY),
    paper(FACE),
    ink('M148 158 L190 174 L190 184 L148 170 Z'),
    ink('M252 158 L210 174 L210 184 L252 170 Z'),
    eye(170, 192),
    eye(230, 192),
    ink('M174 226 C190 236 214 236 230 220 C224 246 184 250 174 226 Z'),
    lane('M238 206 L262 198 L266 210 L242 218 Z'),
    ink(
      'M124 190 L84 138 L120 140 L66 78 L128 92 L112 26 L168 66 L196 2 L222 62 L284 18 L276 86 L340 68 L286 134 L320 138 L276 190 L268 146 L246 160 L232 128 L206 156 L186 126 L164 158 L146 136 Z',
    ),
    lane('M136 276 C176 300 224 300 264 276 L280 320 C230 346 170 346 120 320 Z'),
  ],
  // Smooth hair over one eye, collar up, not looking at you.
  Rival: [
    ink('M112 150 C96 40 304 40 290 150 L300 262 L262 236 L138 236 L104 268 Z'),
    ink(BODY),
    paper(FACE),
    ink('M212 164 L256 156 L256 166 L212 174 Z'),
    ink('M214 186 L252 182 C250 200 222 204 214 186 Z'),
    ink('M184 234 L218 230 L218 237 L184 241 Z'),
    ink('M122 176 C108 60 286 44 282 150 C262 128 240 118 222 112 C216 160 188 214 148 246 C132 222 124 200 122 176 Z'),
    lane('M58 400 L128 246 L196 334 L176 400 Z'),
    lane('M342 400 L272 246 L204 334 L224 400 Z'),
  ],
  // Wild white hair, round shades, a beard with its own opinions.
  Mentor: [
    paper('M126 176 L84 190 L104 158 L62 146 L100 122 L76 84 L122 88 L128 42 L166 68 L200 26 L234 68 L272 42 L278 88 L324 84 L300 122 L338 146 L296 158 L316 190 L274 176 Z'),
    ink(BODY),
    paper(FACE),
    ink('M138 150 L186 160 L186 170 L138 162 Z'),
    ink('M262 150 L214 160 L214 170 L262 162 Z'),
    lane('M142 188 A25 25 0 1 0 192 188 A25 25 0 1 0 142 188 Z'),
    lane('M208 188 A25 25 0 1 0 258 188 A25 25 0 1 0 208 188 Z'),
    ink('M190 182 L210 182 L210 190 L190 190 Z'),
    paper('M128 206 C146 226 176 216 200 222 C224 216 254 226 272 206 L284 262 L262 258 L262 312 L234 292 L200 366 L166 292 L138 312 L138 258 L116 262 Z'),
    ink('M182 240 C192 248 208 248 218 240 L218 247 C208 256 192 256 182 247 Z'),
  ],
  // Horns, long hair, a collar like a wall, and a smile.
  'Arc villain': [
    ink('M108 150 C92 34 308 34 292 150 L328 372 L72 372 Z'),
    lane('M134 92 C96 84 78 48 84 6 C104 42 136 48 160 66 Z'),
    lane('M266 92 C304 84 322 48 316 6 C296 42 264 48 240 66 Z'),
    lane('M20 400 L66 206 L166 336 L166 400 Z'),
    lane('M380 400 L334 206 L234 336 L234 400 Z'),
    ink('M150 400 L166 292 L234 292 L250 400 Z'),
    paper(FACE),
    ink('M146 162 L192 184 L190 194 L146 176 Z'),
    ink('M254 162 L208 184 L210 194 L254 176 Z'),
    lane('M152 186 L188 198 C178 208 158 206 152 186 Z'),
    lane('M248 186 L212 198 C222 208 242 206 248 186 Z'),
    ink('M166 226 C186 238 216 238 236 220 C226 248 180 252 166 226 Z'),
    ink('M122 172 C118 60 190 56 200 76 C210 56 282 60 278 172 C262 130 230 108 200 152 C170 108 138 130 122 172 Z'),
  ],
  // Two buns, a big grin, and everybody's luggage.
  'Party member': [
    lane('M44 262 C44 226 356 226 356 262 L356 318 C356 344 44 344 44 318 Z'),
    ink('M84 62 A38 38 0 1 0 160 62 A38 38 0 1 0 84 62 Z'),
    ink('M240 62 A38 38 0 1 0 316 62 A38 38 0 1 0 240 62 Z'),
    ink('M112 156 C100 40 300 40 288 156 L284 222 L116 222 Z'),
    ink(BODY),
    paper('M96 306 L126 296 L142 400 L104 400 Z'),
    paper('M304 306 L274 296 L258 400 L296 400 Z'),
    paper(FACE),
    ink('M150 190 C158 172 182 172 190 190 L183 194 C176 182 164 182 157 194 Z'),
    ink('M210 190 C218 172 242 172 250 190 L243 194 C236 182 224 182 217 194 Z'),
    ink('M168 212 L232 212 C230 252 170 252 168 212 Z'),
    lane('M182 236 C192 226 208 226 218 236 C208 246 192 246 182 236 Z'),
    ink('M122 164 C122 66 278 66 278 164 C246 160 232 142 224 122 C206 150 160 164 122 164 Z'),
  ],
  // Tidy hair, a school tie, half out of the frame.
  Background: [
    ink('M112 178 C96 44 304 44 288 178 L280 214 L120 214 Z'),
    ink(BODY),
    paper('M154 284 L200 330 L246 284 L262 296 L222 362 L200 338 L178 362 L138 296 Z'),
    lane('M188 334 L212 334 L222 400 L178 400 Z'),
    paper(FACE),
    eye(172, 194, 5, 6),
    eye(228, 194, 5, 6),
    ink('M190 232 L210 232 L210 238 L190 238 Z'),
    ink('M118 172 C110 54 290 54 282 172 Z'),
  ],
}

/** Speed lines: wedges that start `hole` away from the middle and run off the edge. */
export function speedLines(cx: number, cy: number, hole: number, reach: number, count = 34): string {
  let d = ''
  for (let i = 0; i < count; i++) {
    const at = (i / count) * Math.PI * 2
    const thick = i % 3 === 0 ? 0.05 : i % 3 === 1 ? 0.028 : 0.038
    const start = hole * (i % 2 === 0 ? 1 : 1.16)
    const p = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`
    d += `M${p(at, start)} L${p(at - thick, reach)} L${p(at + thick, reach)} Z `
  }
  return d
}
