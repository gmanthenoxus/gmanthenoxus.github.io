# Analysis report standard

Agreed with Moses on 10 December 2026. Every analysis piece on `/analysis` follows this. Change it here first, with sign-off, before changing a report.

## Niche

Things that affect me: my own work and life, business lessons from what I'm building, and interesting situations inside my passions. Every report starts with a real personal stake.

## Shape

1. Header: tagline, title, one-line dek, date, data source.
2. Guess first (the hook), then the short answer in one line.
3. A short origin paragraph: why I looked at this.
4. Three to five findings. Each has a heading, a plain paragraph with the numbers, at most one chart, and a "So what" box.
5. What about you: the reader's own numbers.
6. Play with it: a sandbox where the reader changes the rules.
7. A closing line that invites a reply, plus links to LinkedIn and the code.
8. "How I worked this out", folded away. Method, sources, caveats, link to the repo.

## Writing

- Main text must make sense to a curious 15-year-old. Expert detail goes in the method toggle or "See the numbers".
- Plain swaps by default: median is "typical", 10th percentile is "the lowest-paid 1 in 10", taper is "clawback".
- No working labels (Observed, Inference), no code talk, no reasoning about why a section exists.
- Copy goes through the `noxus-copywriter` seat. No em-dash, no emoji.

## Interactive blocks (src/components/report/)

| Block | Job | File |
| --- | --- | --- |
| Guess first | Hook: reader commits to a number, then sees the real one | `GuessFirst.tsx` |
| What about you | Personal: reader's own numbers | `YourNumbers.tsx` (shift-pay specific for now) |
| Play with it | Toy: change the rules, watch the result | `Sandbox.tsx` (shift-pay specific for now) |
| Charts | RangeChart and BarChart, hover tips, "See the numbers" table | `Charts.tsx` |

If a topic has no natural sandbox, ship two good interactions rather than a forced third.

## Visuals

Titan tokens only. Report takes one lane colour for the header and the highlighted row. Everything else in charts is stalled grey with an ink outline. Interactive blocks are raised cards with an anime-pink tag so they read as "touch this".

## Numbers

Every figure comes from the analysis repo's own output, copied into `src/data/analyses.ts`. If the repo changes, that file follows. No figure typed from memory.

## LinkedIn

LinkedIn can't run the interactions. Each report becomes a 6 to 8 slide carousel from the same charts, ending with a link to the live page. The Guess first question doubles as a LinkedIn poll.
