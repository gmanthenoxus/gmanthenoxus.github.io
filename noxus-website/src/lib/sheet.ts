// The anime character sheet's rules. Ten questions move five hidden scores, and everything
// on the sheet is worked out from those scores: the same answers always give the same sheet.

import { hashString, prng, shuffle } from '../cards/engine'

export type Origin = 'EARNED' | 'GRANTED' | 'INHERITED' | 'STOLEN'
export type Drive = 'SURVIVAL' | 'DUTY' | 'CURIOSITY' | 'VENGEANCE' | 'RECOGNITION' | 'ATTACHMENT'
export type Role = 'Protagonist' | 'Party member' | 'Arc villain' | 'Background' | 'Rival' | 'Mentor'

interface Option {
  text: string
  /** competence, flex (bends the rules), gravity (pulls people in) */
  c?: number
  f?: number
  g?: number
  o?: Origin
  d?: Drive
  self?: Role
}

export const QUESTIONS: { q: string; options: Option[] }[] = [
  {
    q: 'First day somewhere new. The room already has a pecking order.',
    options: [
      { text: "Work out who's at the top and stay out of their way", c: -10, f: 5 },
      { text: "Find whoever's at the bottom and sit with them", g: 10, f: -8 },
      { text: "Decide the order is wrong and act like it doesn't apply to you", c: 12, f: 8 },
      { text: 'Learn the rules exactly, then use them', f: 10, c: 4 },
    ],
  },
  {
    q: "You're good at something now that you were bad at a year ago. How?",
    options: [
      { text: 'I ground at it, badly, for a long time', o: 'EARNED', c: 5 },
      { text: "Something clicked and I still can't explain it", o: 'GRANTED' },
      { text: 'I come from people who do this', o: 'INHERITED' },
      { text: 'I studied someone better and took their method apart', o: 'STOLEN', f: 6 },
    ],
  },
  {
    q: "Group task. It's going badly.",
    options: [
      { text: 'Take the whole thing over', c: 10, g: 5, f: 5 },
      { text: 'Do your part perfectly and let the rest burn', g: -14, f: 6 },
      { text: "Work out who's struggling and fix that", g: 14, f: -6 },
      { text: 'Say nothing, do everything, tell no one', g: -8, c: 6, f: -4 },
    ],
  },
  {
    q: 'The rule is clear. Following it will cost someone you like.',
    options: [
      { text: 'Follow it. Rules exist for the bad days', f: -15 },
      { text: 'Break it and take what comes', f: 8, g: 6 },
      { text: 'Find the reading of the rule that saves them', f: 12, c: 6 },
      { text: 'Make someone else decide', f: -4, g: -6, c: -8 },
    ],
  },
  {
    q: 'One thing, guaranteed. Which?',
    options: [
      { text: 'To still be standing in ten years', d: 'SURVIVAL' },
      { text: "For the thing you're responsible for to hold", d: 'DUTY' },
      { text: 'To finally understand how it works', d: 'CURIOSITY' },
      { text: 'For them to answer for it', d: 'VENGEANCE' },
      { text: 'For nobody to be able to deny it was you', d: 'RECOGNITION' },
      { text: 'For one specific person to be alright', d: 'ATTACHMENT' },
    ],
  },
  {
    q: 'Someone far better than you offers to teach you.',
    options: [
      { text: 'Accept, and resent it', c: -8, o: 'EARNED' },
      { text: 'Accept, and copy everything', c: -4, o: 'STOLEN' },
      { text: "Say no. You'd rather work it out wrong", c: 6, g: -8, o: 'EARNED' },
      { text: 'Accept, and try to make them proud', g: 8, o: 'INHERITED', d: 'ATTACHMENT' },
    ],
  },
  {
    q: 'You find a shortcut nobody else has noticed.',
    options: [
      { text: 'Use it, then tell everyone', f: 6, g: 8, o: 'EARNED' },
      { text: 'Use it, say nothing', f: 12, g: -10, o: 'STOLEN' },
      { text: "Leave it. It isn't the real thing", f: -14, o: 'EARNED' },
      { text: 'Check who else already knows', f: 4, c: -6, o: 'GRANTED' },
    ],
  },
  {
    q: "Something goes badly wrong and it's partly your fault.",
    options: [
      { text: 'Tell everyone straight away', g: 10, f: -10, d: 'DUTY' },
      { text: 'Fix it before anyone notices', g: -10, f: 10, d: 'RECOGNITION' },
      { text: 'Work out whose fault the rest of it was', f: 8, d: 'VENGEANCE' },
      { text: 'Take it all and carry it', g: -6, f: -6, d: 'ATTACHMENT' },
    ],
  },
  {
    q: 'The last properly hard thing you tried. How did it end?',
    options: [
      { text: 'Finished it. It was worse than I expected', c: 8, o: 'EARNED' },
      { text: 'Dropped it about a third of the way in', c: -12 },
      { text: 'Still going. No end in sight', c: -2, d: 'DUTY' },
      { text: 'Finished early, and wondered why people struggle', c: 15 },
    ],
  },
  {
    // Moves no score. It is only here so the sheet can disagree with you.
    q: 'Ten years from now, this part of your life gets told as a story. You are:',
    options: [
      { text: "The one it's about", self: 'Protagonist' },
      { text: "The reason the one it's about made it", self: 'Party member' },
      { text: 'The obstacle in act two', self: 'Arc villain' },
      { text: 'Not in it', self: 'Background' },
    ],
  },
]

export interface Profile {
  c: number
  f: number
  g: number
  origin: Origin
  drive: Drive
  self: Role
}

const ORIGINS: Origin[] = ['EARNED', 'INHERITED', 'STOLEN', 'GRANTED']
const DRIVES: Drive[] = ['ATTACHMENT', 'DUTY', 'VENGEANCE', 'CURIOSITY', 'RECOGNITION', 'SURVIVAL']

/** Most votes wins. A tie goes to whichever comes first in the list. */
const most = <T,>(votes: T[], ranked: T[]) =>
  ranked.reduce((best, x) => (votes.filter((v) => v === x).length > votes.filter((v) => v === best).length ? x : best))

export function profile(answers: number[]): Profile {
  const picked = QUESTIONS.map((q, i) => q.options[answers[i]])
  const score = (k: 'c' | 'f' | 'g') => picked.reduce((n, o) => Math.max(0, Math.min(100, n + (o[k] ?? 0))), 50)
  return {
    c: score('c'),
    f: score('f'),
    g: score('g'),
    origin: most(picked.flatMap((o) => o.o ?? []), ORIGINS),
    drive: most(picked.flatMap((o) => o.d ?? []), DRIVES),
    self: picked[9].self!,
  }
}

/** First match wins. The cut-offs are tuned so the hero stays rare: see tests/rules.spec.ts. */
export function roleOf({ c, f, g, drive }: Profile): Role {
  if (c >= 64 && g <= 48) return 'Rival'
  if (f >= 62 && g <= 50 && (drive === 'VENGEANCE' || drive === 'RECOGNITION')) return 'Arc villain'
  if (g >= 58 && c >= 58) return 'Mentor'
  if (c <= 48 && g >= 52) return 'Protagonist'
  if (g >= 52) return 'Party member'
  if (c <= 48) return 'Background'
  return f >= 58 ? 'Arc villain' : 'Rival'
}

export const ROLE_LINES: Record<Role, string> = {
  Protagonist: "It's your story. That means you lose first.",
  'Party member': "Take you out and the whole thing falls apart. The poster won't mention it.",
  'Arc villain': 'You had a point. That was the scary part.',
  Background: 'You saw everything and told nobody.',
  Rival: 'Better than the hero for most of the show, and everyone knows it.',
  Mentor: "Everyone's favourite. Check your life insurance.",
}

interface Archetype {
  name: string
  read: string
  sting: string
  watch: string
  why: string
}

type Corner = 'PRIN_SOLO' | 'PRIN_SOC' | 'FLEX_SOLO' | 'FLEX_SOC'

export const ARCHETYPES: Record<Origin, Record<Corner, Archetype>> = {
  EARNED: {
    PRIN_SOLO: {
      name: 'The Grinder',
      read: "You got here by doing the boring part more times than anyone else. You don't trust anything that came easily.",
      sting: "You've been calling it discipline for so long that you haven't noticed you're scared to stop.",
      watch: 'Barakamon',
      why: "A man who only knows how to work gets sent somewhere that work can't help him.",
    },
    PRIN_SOC: {
      name: 'The Standard-Bearer',
      read: 'You put the hours in and you want everyone to come with you. People stand up straighter when you walk in.',
      sting: "You call it high standards. The people who couldn't keep up have another word for it.",
      watch: 'Hinamatsuri',
      why: 'Nobody in it has any standards, and they are all fine.',
    },
    FLEX_SOLO: {
      name: 'The Self-Made Problem',
      read: 'Nobody handed you anything, so you stopped asking. You made your own way in and you keep the map to yourself.',
      sting: 'You got good alone, and now you turn down help before anyone finishes offering it.',
      watch: 'March Comes in Like a Lion',
      why: 'It is about letting people feed you.',
    },
    FLEX_SOC: {
      name: 'The Operator',
      read: "You know what everyone in the room needs and what it'll cost. Things get done around you and nobody can say exactly how.",
      sting: "You'd do anything for your friends, and you know exactly how much each of them owes you.",
      watch: 'A Place Further than the Universe',
      why: 'Four people go to the end of the earth with no angle at all.',
    },
  },
  GRANTED: {
    PRIN_SOLO: {
      name: 'The Reluctant Vessel',
      read: "Something landed on you that you never asked for. You carry it carefully and you don't talk about it.",
      sting: "You tell people it was luck so nobody expects you to do it twice.",
      watch: 'One-Punch Man',
      why: 'He has the gift too. He is mostly worried about the supermarket sale.',
    },
    PRIN_SOC: {
      name: 'The Borrowed Flame',
      read: 'People gather round you and you try to deserve it. You give away most of what you were given.',
      sting: "You're waiting for someone to notice you shouldn't be here, and you're being very nice to them until they do.",
      watch: 'Great Teacher Onizuka',
      why: 'No qualifications, no doubt.',
    },
    FLEX_SOLO: {
      name: 'The Unearned Edge',
      read: "It came easily, so you got bored before you got great. You'd win more if winning interested you.",
      sting: "You've never found out how good you are, and you've made sure nobody can blame you for it.",
      watch: 'Haikyu!!',
      why: 'Watch what it looks like when somebody really wants it.',
    },
    FLEX_SOC: {
      name: 'The Lucky One Everyone Likes',
      read: 'Doors open for you and you hold them for whoever is behind. It works out, usually, and you never quite know why.',
      sting: "Everyone likes you, and almost none of them have ever seen you struggle, because you leave before it starts.",
      watch: 'Hajime no Ippo',
      why: 'Nobody in it wins without the training.',
    },
  },
  INHERITED: {
    PRIN_SOLO: {
      name: 'The Last of the Line',
      read: "You learned it from people who did it properly. If you put it down, nobody picks it up.",
      sting: "You're keeping a promise that nobody alive remembers asking you for.",
      watch: 'Mob Psycho 100',
      why: 'He has the family-sized gift and decides to join a running club.',
    },
    PRIN_SOC: {
      name: 'The Heir Apparent',
      read: 'You were raised for this and you take it seriously. You look after your people the way somebody looked after you.',
      sting: "Everyone is proud of you, and you can't name one thing you'd have picked for yourself.",
      watch: 'Spy x Family',
      why: 'A family where every single person is making it up.',
    },
    FLEX_SOLO: {
      name: 'The Disowned',
      read: "You took what they taught you and left with it. You're nothing like them, and you say so a lot.",
      sting: "You've built your whole life around not being them, so they still decide everything.",
      watch: 'Barakamon',
      why: 'Somebody gets sent away and it turns out to be the good part.',
    },
    FLEX_SOC: {
      name: 'The Family Name',
      read: 'You know how rooms like this work because you grew up in one. You make it look easy and you make sure people see it.',
      sting: "You're charming to everyone, and you've never once wondered if they'd call you back without the name.",
      watch: 'Kaiji',
      why: 'Nobody in it cares who your people are.',
    },
  },
  STOLEN: {
    PRIN_SOLO: {
      name: 'The Copyist',
      read: "You learn by watching, closely, for a long time. By the time you try it, it's nearly perfect.",
      sting: "You can do everyone else's style exactly, and you go quiet when somebody asks what yours is.",
      watch: 'Keep Your Hands Off Eizouken!',
      why: 'Three people make something that has never existed, badly, at full speed.',
    },
    PRIN_SOC: {
      name: 'The Magpie',
      read: 'You pick up the best bit of everyone you meet, and you always say who you got it from. Your friends are your syllabus.',
      sting: "You're a bit of everyone you admire, stuck together, hoping nobody asks which bit is you.",
      watch: 'Megalobox',
      why: 'A man with a borrowed name goes looking for his own.',
    },
    FLEX_SOLO: {
      name: 'The Understudy',
      read: "You've already learned the lead's part. You're just waiting for them to be ill.",
      sting: "You've been ready for years, and you keep calling it patience.",
      watch: 'Ping Pong the Animation',
      why: 'The one everybody overlooks has to decide if he even wants to win.',
    },
    FLEX_SOC: {
      name: 'The Collector',
      read: 'You collect people the way other people collect skills. Whatever happens, you know somebody.',
      sting: "You know a hundred people who'd help you move house, and nobody who knows you're having a bad week.",
      watch: 'Mushishi',
      why: 'One man, no crew, walking.',
    },
  },
}

const DRIVE_LINES: Record<Drive, string> = {
  SURVIVAL: 'What you want is to still be here at the end.',
  DUTY: 'What you want is for the thing you look after to hold.',
  CURIOSITY: 'What you want is to know how it works.',
  VENGEANCE: 'What you want is for somebody to answer for it.',
  RECOGNITION: 'What you want is for them to know it was you.',
  ATTACHMENT: 'What you want is for one person to be alright.',
}

type Test = (p: Profile) => boolean

/** Up to 22 letters each, so they can be read on a phone. */
export const TROPES: [string, Test][] = [
  ['Power Of Friendship', (p) => p.g >= 60],
  ['Trained In A Cave', (p) => p.origin === 'EARNED' && p.g < 50],
  ['Woke Up Strong', (p) => p.origin === 'GRANTED'],
  ['Dead Mentor', (p) => p.drive === 'VENGEANCE' || p.origin === 'INHERITED'],
  ['Refuses To Kill', (p) => p.f <= 42],
  ['Wins By Talking', (p) => p.g >= 58 && p.c <= 55],
  ['Hides The Injury', (p) => p.g <= 48],
  ['Bloodline Reveal', (p) => p.origin === 'INHERITED'],
  ['Copies Your Move', (p) => p.origin === 'STOLEN'],
  ['Loses The First Fight', (p) => p.c <= 48],
  ['Never Loses', (p) => p.c >= 70],
  ['Sacrifice Play', (p) => p.f <= 48 && p.g >= 52],
  ['Was Right All Along', (p) => p.f >= 66],
  ['Trains In Secret', (p) => p.g <= 44],
  ['Shouts The Attack', (p) => p.c >= 55 && p.g >= 50],
  ['Tournament Arc', (p) => p.drive === 'RECOGNITION' || p.c >= 62],
  ['Beach Episode', (p) => p.g >= 55],
  ['Rival Becomes Friend', (p) => p.g >= 54 && p.c >= 50],
  ['Betrays The Party', (p) => p.f >= 68 && p.g <= 50],
  ['Walks Off Alone', (p) => p.g <= 46],
  ['Rain Rematch', (p) => p.drive === 'VENGEANCE' || p.origin === 'EARNED'],
  ['Tragic Flashback', (p) => p.drive === 'VENGEANCE' || p.drive === 'ATTACHMENT'],
  ['Sealed Inner Power', (p) => p.origin === 'GRANTED' || p.c <= 45],
  ['Secretly Royalty', (p) => p.origin === 'INHERITED' && p.f >= 45],
  ['Breaks The Law', (p) => p.f >= 60],
  ['Swears An Oath', (p) => p.f <= 45],
  ['Explains The Plan', (p) => p.drive === 'CURIOSITY' || p.f >= 64],
  ['Reads The Manual', (p) => p.drive === 'CURIOSITY'],
  ['Protects One Person', (p) => p.drive === 'ATTACHMENT'],
  ['Holds The Gate', (p) => p.drive === 'DUTY'],
  ['Runs Away, Comes Back', (p) => p.drive === 'SURVIVAL' || p.c <= 44],
  ['Fakes Their Death', (p) => p.drive === 'SURVIVAL' && p.f >= 50],
  ['Wants The Credit', (p) => p.drive === 'RECOGNITION'],
  ['Has A List Of Names', (p) => p.drive === 'VENGEANCE'],
  ['Cooks For Everyone', (p) => p.g >= 62],
  ['Eats Alone', (p) => p.g <= 42],
  ['Adopts A Stray', (p) => p.g >= 56 && p.f <= 55],
  ['Underestimated', (p) => p.c <= 50],
  ['Holding Back', (p) => p.c >= 64],
  ['One-Hit Win', (p) => p.c >= 72],
  ['Gets Back Up', (p) => p.origin === 'EARNED'],
  ['Bandaged Hands', (p) => p.origin === 'EARNED' && p.c >= 45],
  ['Steals The Technique', (p) => p.origin === 'STOLEN' && p.f >= 50],
  ['Wears A Mask', (p) => p.f >= 58 && p.g <= 52],
  ['Old Family Sword', (p) => p.origin === 'INHERITED'],
  ['Chosen By The Sword', (p) => p.origin === 'GRANTED'],
  ['Hidden Notebook', (p) => p.origin === 'STOLEN' || p.drive === 'CURIOSITY'],
  ['Final Form', (p) => p.c >= 60],
  ['Cries At Graduation', (p) => p.g >= 60 && p.f <= 55],
  ['Takes The Blame', (p) => p.f <= 44],
  ['Makes A Deal', (p) => p.f >= 62],
  ['Switches Sides', (p) => p.f >= 58 && p.g >= 45],
  ['Gives The Big Speech', (p) => p.g >= 58],
  ['Says Three Words', (p) => p.g <= 40],
  ['Sits By The Window', (p) => p.g <= 48 && p.c >= 45],
  ['Comic Relief', (p) => p.c <= 46 && p.g >= 50],
  ['Falls From The Sky', (p) => p.origin === 'GRANTED'],
  ['Double Agent', (p) => p.f >= 70],
  ['Pays The Price', (p) => p.f <= 50 && p.drive !== 'SURVIVAL'],
  ['Late, With Toast', (p) => p.c <= 52 && p.g >= 48],
  ['Laughs First', (p) => p.c >= 56 && p.f >= 55],
  ['Knew The Whole Time', (p) => p.f >= 60 && p.c >= 52],
]

export interface Sheet extends Archetype {
  role: Role
  contradiction: string
  matched: boolean
  read: string
  cells: { label: string; marked: boolean; free?: boolean }[]
}

const said: Record<Role, string> = {
  Protagonist: 'protagonist',
  'Party member': 'party member',
  'Arc villain': 'arc villain',
  Background: 'background',
  Rival: 'rival',
  Mentor: 'mentor',
}

export function sheet(answers: number[]): Sheet {
  const p = profile(answers)
  const role = roleOf(p)
  const corner: Corner = p.f < 50 ? (p.g < 50 ? 'PRIN_SOLO' : 'PRIN_SOC') : p.g < 50 ? 'FLEX_SOLO' : 'FLEX_SOC'
  const type = ARCHETYPES[p.origin][corner]

  const rand = prng(hashString(JSON.stringify([p.c, p.f, p.g, p.origin, p.drive])))
  const hits = shuffle(TROPES.filter(([, test]) => test(p)), rand).slice(0, 12)
  // A quiet profile can hit fewer than 12. The rest of the grid is then things it avoids.
  const misses = shuffle(TROPES.filter(([, test]) => !test(p)), rand).slice(0, 24 - hits.length)
  const cells: Sheet['cells'] = shuffle(
    [...hits.map(([label]) => ({ label, marked: true })), ...misses.map(([label]) => ({ label, marked: false }))],
    rand,
  )
  cells.splice(12, 0, { label: 'Training Arc', marked: true, free: true })

  const matched = p.self === role
  return {
    ...type,
    role,
    matched,
    read: `${type.read} ${DRIVE_LINES[p.drive]}`,
    contradiction: matched
      ? `You said ${said[role]}. The sheet agrees.`
      : `You'd have said ${said[p.self]}. The sheet says ${said[role]}.`,
    cells,
  }
}
