// The player card's rules. Eight attributes, one fixed budget, and a name that comes from
// what you starved rather than what you maxed. Basketball only: another sport is another
// set of words with the same numbers.

import { prng } from '../cards/engine'

export const POOL = 260
export const FLOOR = 25
export const CEILING = 99

export const SLOTS = ['Finishing', 'Shooting', 'Playmaking', 'Perimeter D', 'Interior D', 'Athleticism', 'Motor', 'IQ']

export interface Frame {
  name: string
  /** what a point costs in each slot. Cheaper is 0.8, dearer is 1.3. */
  cost: number[]
  /** how much each slot counts towards the overall */
  weight: number[]
  line: string
}

export const FRAMES: Frame[] = [
  {
    name: 'Guard',
    cost: [1, 0.8, 0.8, 0.8, 1.3, 1, 1, 1],
    weight: [1, 1.5, 1.5, 1.25, 0.5, 1, 1, 1.25],
    line: 'Shooting, passing and perimeter defence come cheap. The paint costs extra.',
  },
  {
    name: 'Wing',
    cost: [1, 1, 1, 0.8, 1, 0.8, 1, 1],
    weight: [1.25, 1.25, 0.75, 1.25, 0.75, 1.25, 1, 1],
    line: 'Athleticism and perimeter defence come cheap. Nothing costs extra.',
  },
  {
    name: 'Big',
    cost: [0.8, 1.3, 1.3, 1, 0.8, 1, 1, 1],
    weight: [1.5, 0.5, 0.75, 0.75, 1.75, 1, 1, 1],
    line: 'Finishing and interior defence come cheap. Shooting and passing cost extra.',
  },
]

export const startValues = () => SLOTS.map(() => FLOOR)

const slotCost = (value: number, rate: number) => Math.ceil(Math.round((value - FLOOR) * rate * 100) / 100)

export const spent = (values: number[], frame: Frame) => values.reduce((n, v, i) => n + slotCost(v, frame.cost[i]), 0)
export const left = (values: number[], frame: Frame) => POOL - spent(values, frame)

/** Set one slot, stopping at whatever the points still allow. */
export function setSlot(values: number[], slot: number, to: number, frame: Frame): number[] {
  const next = [...values]
  let v = Math.max(FLOOR, Math.min(CEILING, Math.round(to) || FLOOR))
  next[slot] = v
  while (v > FLOOR && left(next, frame) < 0) next[slot] = --v
  return next
}

export const overall = (values: number[], frame: Frame) =>
  Math.round(values.reduce((n, v, i) => n + v * frame.weight[i], 0) / frame.weight.reduce((a, b) => a + b, 0))

/** Slot numbers, lowest value first. Ties go to the earlier slot, the same as on the card. */
const order = (values: number[]) => values.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i).map((o) => o.i)

const key = (a: number, b: number) => (a < b ? `${a}${b}` : `${b}${a}`)

/** Two highest slots. */
const ROLES: Record<string, string> = {
  '01': 'Bucket Getter',
  '02': 'Drive And Kicker',
  '03': 'Two-Way Slasher',
  '04': 'Inside Threat',
  '05': 'Lob Threat',
  '06': 'Putback Merchant',
  '07': 'Crafty Finisher',
  '12': 'Pull-Up Playmaker',
  '13': '3 And D Specialist',
  '14': 'Stretch Shooter',
  '15': 'Transition Shooter',
  '16': 'Off-Ball Shooter',
  '17': 'Spot-Up Shooter',
  '23': 'Two-Way Playmaker',
  '24': 'Post Passer',
  '25': 'Open-Floor Passer',
  '26': 'Pace Setter',
  '27': 'Floor General',
  '34': 'Switch Defender',
  '35': 'Lockdown Defender',
  '36': 'Full-Court Pest',
  '37': 'Passing-Lane Thief',
  '45': 'Shot Blocker',
  '46': 'Glass Cleaner',
  '47': 'Rim Protector',
  '56': 'Fast-Break Runner',
  '57': 'Backdoor Cutter',
  '67': 'Glue Guy',
}

/** Two lowest slots: what goes in front of the role, and what the other team will do. */
const GAPS: Record<string, [string, string]> = {
  '01': ['Scoreless', "Your defender will be helping on everyone else. You're not the problem."],
  '02': ['Corner-Bound', 'They run you off the line and the play is over.'],
  '03': ['Contact-Shy', "They'll go at your chest on one end and dare you to do it back on the other."],
  '04': ['Paint-Averse', 'Everything inside is free. For both teams.'],
  '05': ['Below-The-Rim', 'Every layup you take is getting pinned to the glass.'],
  '06': ['Half-Speed', "You'll reach your spot just after the shot goes up."],
  '07': ['Layup-Smoking', "They'll leave you open under the rim. On purpose."],
  '12': ['Ball-Stopping', "They'll pack the paint and wait for you to run out of ideas."],
  '13': ['Brick-Laying', "They'll hunt you on one end and ignore you on the other."],
  '14': ['In-Between', "They'll post you up, then step back and wave you into the shot."],
  '15': ['Ground-Bound', "No jumper to respect, no first step to fear. They'll guard you with a drink in one hand."],
  '16': ['Ball-Watching', "You'll be wide open, standing still, and nobody will care."],
  '17': ['Heat-Checking', "They'll happily give you the first two shots. You'll take the next nine."],
  '23': ['Head-Down', "They'll send a second man and wait for the turnover."],
  '24': ['Pass-Refusing', 'By the third game your own team stops cutting.'],
  '25': ['Loose-Handled', 'Full-court press from the first whistle, just for you.'],
  '26': ['Give-It-Here', "You'll call for the ball from exactly where you're standing."],
  '27': ['Black-Hole', 'The ball goes in to you. It does not come out.'],
  '34': ['Matador', 'Whoever you guard is about to have the best night of their life.'],
  '35': ['Blow-By', "One hesitation dribble and you're reading the back of their shirt."],
  '36': ['Cherry-Picking', "They'll run you off one screen, and you'll still be walking back when the shot goes up."],
  '37': ['Reach-In', 'They pump fake. You foul. They pump fake again.'],
  '45': ['Pushed-Around', "They'll get their own rebound, twice, over the top of you."],
  '46': ['Leak-Out', "The rebound is still in the air and you're already at half court."],
  '47': ['Late-Rotating', "They'll throw the same lob until somebody takes you off."],
  '56': ['Vintage', "They'll run. That's the whole scouting report."],
  '57': ['Flat-Footed', 'Backdoor cut, first play, every time.'],
  '67': ['Checked-Out', "They'll score while you're still arguing the last call."],
}

const STRENGTHS = [
  'Finishes through contact, either hand',
  'Punishes anyone who goes under the screen',
  'Finds the cutter before the cutter knows',
  'Makes the other guard hate the next hour',
  'Owns the paint and everything that falls in it',
  'First down the floor, highest at the rim',
  'Still sprinting in the last game of the night',
  "Knows the play before it's called",
]

const spread = (values: number[]) => {
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  return Math.sqrt(values.reduce((n, v) => n + (v - mean) ** 2, 0) / values.length)
}

export interface Build {
  name: string
  overall: number
  tell: string
  bag: string[]
  /** the slot you spent most on, and how many in 100 random builds spent less there */
  top: { slot: string; beats: number }
}

export function describe(values: number[], frame: Frame): Build {
  const low = order(values)
  const [a, b] = low
  const high = [...low].reverse()
  const sd = spread(values)
  const base = {
    overall: overall(values, frame),
    bag: high.slice(0, 3).map((i) => STRENGTHS[i]),
    top: { slot: SLOTS[high[0]], beats: beats(high[0], values[high[0]], frame) },
  }
  if (sd < 6) {
    return {
      ...base,
      name: 'Painfully Average All-Rounder',
      tell: "Nobody will make a plan for you. Nobody will mention you after, either.",
    }
  }
  const [gap, tell] = GAPS[key(a, b)]
  const loud = sd >= 31 ? 'Shameless ' : sd >= 28 ? 'Unapologetic ' : sd >= 25 ? 'Full-Time ' : ''
  return { ...base, name: `${loud}${gap} ${ROLES[key(high[0], high[1])]}`, tell }
}

/* ---- the comparison: 2,000 builds made at random under the same budget ---- */

export function randomBuild(rand: () => number, frame: Frame): number[] {
  let values = startValues()
  const appetite = SLOTS.map(() => rand() ** 2)
  const total = appetite.reduce((a, b) => a + b, 0)
  while (left(values, frame) > 0) {
    let pick = rand() * total
    let slot = 0
    while (slot < 7 && (pick -= appetite[slot]) > 0) slot++
    if (values[slot] === CEILING) slot = Math.floor(rand() * 8)
    values = setSlot(values, slot, values[slot] + 1 + Math.floor(rand() * 8), frame)
  }
  return values
}

const crowds = new Map<string, number[][]>()

function beats(slot: number, value: number, frame: Frame): number {
  let crowd = crowds.get(frame.name)
  if (!crowd) {
    const rand = prng(20261231)
    crowd = Array.from({ length: 2000 }, () => randomBuild(rand, frame))
    crowds.set(frame.name, crowd)
  }
  return Math.round((crowd.filter((v) => v[slot] < value).length / crowd.length) * 100)
}
