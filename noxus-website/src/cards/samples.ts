// Sample card data for the card lab.
//
// >>> EVERY STRING IN THIS FILE IS A PLACEHOLDER AND IS NOT MOSES' WRITING. <<<
//
// Both scope docs are explicit that the authored content is the product: roughly 60 strings
// per sport pack, and 16 archetype Reads plus 16 Stings plus a 60-trope pool for the
// character sheet. Neither spec's gate has been passed yet (six names by hand for Hooper,
// three Stings for the character sheet). This data exists so the LAYOUT can be judged at
// full size before any of that is written, and for no other reason.
//
// The Sporelo sample uses the worked example from SCOPE-hooper.md §10. Its eight values sum
// to exactly the 260-point budget over the 25 floor, so the bars show a legal build rather
// than a flattering one.

import type { CharacterSheetData, CharacterSheetResult } from './characterSheetCard'
import type { CoverData } from './playlistCover'
import type { SporeloResult } from './sporeloCard'

export const sampleSporelo: SporeloResult = {
  sport: 'Basketball',
  frame: 'Wing',
  name: 'Cherry-Picking Inside Threat',
  overall: 68,
  overallNote:
    'Nobody gets a 99. The budget makes it impossible, and two builds rated within a point of each other can play nothing alike.',
  slots: [
    { label: 'Finishing', value: 92 },
    { label: 'Shooting', value: 66 },
    { label: 'Playmaking', value: 61 },
    { label: 'Perimeter D', value: 27 },
    { label: 'Interior D', value: 55 },
    { label: 'Athleticism', value: 70 },
    { label: 'Motor', value: 26 },
    { label: 'IQ', value: 63 },
  ],
  tell: 'They will run you off one screen and you will still be walking back when the shot goes up.',
  bag: [
    'Anything inside eight feet, either hand',
    'First to the rim in transition',
    'Punishes a switch immediately',
  ],
  percentile: 'You spent more on finishing than 91% of builds',
  url: 'sporelo.com',
  lane: 'sports',
}

const marked = [
  'Trained In A Cave',
  'Never Loses',
  'Trains In Secret',
  'Was Right All Along',
  'Hides The Injury',
  'Refuses To Explain',
  'Beats The Mentor',
  'Wins Then Walks Off',
  'Rematch In The Rain',
  'Skips The Tournament',
  'Cold Open Flashback',
  'Nobody Claps',
]

const unmarked = [
  'Power Of Friendship',
  'Dead Mentor',
  'Bloodline Reveal',
  'Loses First Fight',
  'Named Attack Shouted',
  'Wins By Talking',
  'Sacrifice Play',
  'Beach Episode',
  'Tournament Arc',
  'Rival Becomes Friend',
  'Copies Your Move',
  'Woke Up Already Strong',
]

/** 25 cells with the free square at index 12, matching §10's selection rule. */
function sampleGrid() {
  const cells: CharacterSheetData['tropes'] = []
  let m = 0
  let u = 0
  for (let i = 0; i < 25; i++) {
    if (i === 12) {
      cells.push({ label: 'Training Arc', marked: true, free: true })
    } else if (i % 2 === 0 && m < marked.length) {
      cells.push({ label: marked[m++], marked: true })
    } else if (u < unmarked.length) {
      cells.push({ label: unmarked[u++], marked: false })
    } else {
      cells.push({ label: marked[m++], marked: true })
    }
  }
  return cells
}

export const sampleCharacterSheet: CharacterSheetResult = {
  archetype: 'The Self-Made Problem',
  role: 'Rival',
  contradiction: "You'd have said protagonist. The sheet says rival.",
  tropes: sampleGrid(),
  sting:
    'You got good on your own and now you cannot let anyone help, because help would mean it was never only you.',
  prescription: {
    title: 'March Comes In Like A Lion',
    line: 'Chosen to break the pattern, not confirm it.',
  },
  url: 'gmanthenoxus.github.io',
}

export const sampleCovers: CoverData[] = [
  { name: 'Late Shift Drive Home', vibe: 'nocturnal, no talking' },
  { name: 'Gym', vibe: 'heavy, stupid, loud' },
  { name: 'Songs For Doing Admin', vibe: 'flat, functional' },
  { name: 'Lagos December', vibe: 'humid, brass, home' },
]
