import { ProjectEntry } from 'noxus-website'

// Real build-log entries (ported from src/data/projects.ts). Featured pins the
// entry first; a stalled entry carries its "What I learned" block.
const athlee = {
  slug: 'athlee',
  name: 'Athlee / AthleHub',
  status: 'building' as const,
  featured: true,
  problem:
    'Pickup sport runs on rumors: courts sit empty while players look for a game, and nobody’s stats survive the night.',
  body: [
    'Athlee is a sports ecosystem for grassroots and community sport, connecting athletes, venues, clubs, and teams. One court video hit 5.6k views with no ads.',
    'AthleHub is the product side: a semi-functional MVP that reached a live test at a real game. Early, but real, and where my building time goes right now.',
  ],
  lastUpdated: '2026-07-02',
}

const quest = {
  slug: '49-project-quest',
  name: 'The 49 Project Quest',
  status: 'stalled' as const,
  problem:
    'A public quest to ship 49 projects across seven passions, tracked with phases, timelines, and a live scoreboard.',
  body: [
    'This was the old version of this site: a scoreboard promising dozens of projects, with phase bars and target dates published before any of the work existed.',
  ],
  learned:
    'The scoreboard collapsed under its own weight: counts contradicted each other, phases never left zero, dates went stale in public. The rule I took away: never publish a number you will not keep true, and lead with the work, not the scoreboard.',
  lastUpdated: '2026-07-02',
}

export const Featured = () => <ProjectEntry project={athlee} />
export const StalledWithLesson = () => <ProjectEntry project={quest} />
