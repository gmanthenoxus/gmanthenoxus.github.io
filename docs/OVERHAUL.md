# Overhaul, December 2026

Approved by Moses on 29 December 2026 from the mockups: "I give you permission with the overhaul." Scope below is frozen. New ideas go to Parked.

## How the site fits together

```
                     HOME: the wall
                          |
      +---------+---------+---------+----------+
   Passion   Passion   Passion   ...       Real life
      |
      +-- app  ("play" first, then the story)
      +-- report (one picture, guess first)
      +-- post
      +-- something to make
              |
   each one ends with: what it goes with + its passion + contact
```

| Part | What it does | File |
| --- | --- | --- |
| Links | The one list of everything on the site and what connects to what. Pairs work from both ends | `src/data/links.ts` |
| Wall | Opens a passion in place | `src/components/LaneWall.tsx` |
| Demos | A small playable version of each app | `src/components/demos/` |
| Rules behind the demos | Marking a guess, hours needed, who won | `src/lib/codebreak.ts`, `takehome.ts`, `score.ts` |
| Charts | Posters in the report's colour that draw themselves once | `src/components/report/Charts.tsx` |
| Tests | Sums, links and a browser at phone and desktop size | `tests/` |

To connect two pages, add one line to `pairs`. To add a report, add its data and it appears under its passion by itself. Set `home: 'life'` if it is about work or money.

## In

1. Join up apps, reports, posts, passions and contact.
2. One picture per report, and charts styled and animated to match.
3. A playable piece at the top of each app's page.
4. A home wall that opens in place, with Real life.

## Parked

- Player card and anime character sheet: the drawing code works, the words in them are placeholders and have to be Moses' own.
- Links back from inside Evenweek and Dead or Injured: they live in other repos. Sporelo stays unlinked on purpose, it is its own brand.
- GTA 6 film next to its report: once the film is out.
- Black tax picture: a phone, asking how many people in 100 sent money home. Goes on top of PR 3 once this is in. If this isn't merged by Monday 11 January, black tax ships as it is and the phone comes after.
