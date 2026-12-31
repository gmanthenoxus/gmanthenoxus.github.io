# Analysis report standard

Agreed with Moses on 10 December 2026. Every analysis piece on `/analysis` follows this. Change it here first, with sign-off, before changing a report.

## Niche

Things that affect me: my own work and life, business lessons from what I'm building, and interesting situations inside my passions. Every report starts with a real personal stake.

## Shape

1. Header: tagline, title, one-line dek, date, data source.
2. Guess first (the hook). The reveal IS the answer: never state the answer anywhere above or beside the guess, or the guess means nothing.
3. A short origin paragraph: why I looked at this.
4. Three to five findings. Each has a heading, a plain paragraph with the numbers, at most one chart, and a "So what" box.
5. What about you: the reader's own numbers.
6. Play with it: a sandbox where the reader changes the rules.
7. A closing line that invites a reply, plus links to LinkedIn and the code.
8. Sources, always visible, never folded: a link to every source dataset or page, plus the GitHub repo with the replication steps.
9. "How I worked this out", folded away. Method and caveats in plain words.

## Writing

- Main text must make sense to a curious 15-year-old. Expert detail goes in the method toggle or "See the numbers".
- Plain swaps by default: median is "typical", 10th percentile is "the lowest-paid 1 in 10", taper is "clawback".
- No working labels (Observed, Inference), no code talk, no reasoning about why a section exists.
- Copy goes through the `noxus-copywriter` seat. No em-dash, no emoji.

## Interactive blocks (src/components/report/)

| Block | Job | File |
| --- | --- | --- |
| Guess first | Hook: reader commits to a number, then sees the real one | The report's own picture (`HourClock.tsx` for shift pay, `SaveUp.tsx` for GTA 6, `PhonePeople.tsx` for black tax, `HundredShows.tsx` for isekai, `SwapCrowds.tsx` for driving tests). They share `Picture.css` for the frame and `lib/reveal.ts` for the timing. `GuessFirst.tsx` for reports that don't have one yet |
| Hours wall | One square per hour, pick a job | `HoursWall.tsx` |
| What about you | Personal: reader's own numbers | `YourNumbers.tsx` (shift-pay specific for now) |
| Play with it | Toy: change the rules, watch the result | `Sandbox.tsx` (shift-pay specific for now) |
| Charts | StripChart and ScatterGroups in `CountryCharts.tsx`. RangeChart, BarChart and LineChart, drawn on first view, hover tips, "See the numbers" table | `Charts.tsx` |

If a topic has no natural sandbox, ship two good interactions rather than a forced third.

## Visuals

**One picture per report, drawn from its subject** (picked by Moses, 29 December 2026). The extra hour is a clock. GTA 6 is a console and a game that colour in as the months of pay arrive. Never reuse one report's picture for another. The picture keeps its shape through the reveal: things fill or change colour, they don't fly apart. The Guess first question is asked on the picture itself, so the reader's guess moves it and the reveal happens to it. It uses the full page width. Its covers and previews show the question, never the answer.

Titan tokens only. The picture may use several passion colours when each one stands for something and is labelled. Every other chart is a poster filled with the report's colour: paper bars with an ink outline, and one accent for the highlighted row only. Bars draw once, when they first come on screen. On a wide screen, findings sit beside their charts. Interactive blocks are raised cards with an anime-pink tag so they read as "touch this".

## Charts

Asked for by Moses, 31 December 2026: standard charts, picked for the question, that can be defended.

| Question | Chart |
| --- | --- |
| Do two numbers move together? | Scatter, one dot per item. If something else could explain it, the same scatter once per group on the same scales (`ScatterGroups`) |
| How do groups compare, and how spread out are they? | One dot per item with the typical one marked (`StripChart`) |
| One amount per item, nothing hidden behind it | Bars from zero (`BarChart`) |
| Is it the same ones year after year? | One dot per item, this year against last, same scale both ways (`YearScatter`) |
| Low to high for each item | Range (`RangeChart`) |
| A share worked out from a sample | Bars from zero with an error bar for the likely range (`BarChart` with `range`) |
| A running total over time | One line per group, named at its end (`LineChart`) |
| A percentage | 100 people |
| Numbers that came from different questions | No chart. A list with each question written out |

Before shipping, check that each chart shows the claim in its heading. A bar of averages can't stand in for the spread, and a claim made "after allowing for" something needs a chart that allows for it. Say how many items are in each group, and put the cuts you didn't show in the method.

## Numbers

Every figure comes from the analysis repo's own output, copied into `src/data/analyses.ts`. If the repo changes, that file follows. No figure typed from memory.

## The repo behind every report

Every analysis has a public GitHub repo, prepared as we go, not after. Minimum:

- `README.md`: the question, what I found (a short table), a link to the live report, sources with links and licences, a `## Reproduce it` section with every command in order and what each one outputs, limits, and the file layout.
- `docs/DATA-NOTES.md`: quirks in the source data and every judgement call, including mistakes found and fixed.
- Raw data gitignored, fetched by a script. Clean data and query outputs committed.

Where the source can't be redistributed or replicated (a private export, a paid dataset), the README says so and links to where to get it.

## LinkedIn

LinkedIn can't run the interactions. Each report becomes a 6 to 8 slide carousel from the same charts, ending with a link to the live page. The Guess first question doubles as a LinkedIn poll.
