import { isekaiSeasons } from '../../data/analyses'
import { byEra, byScore, byWait, fragile, headline, level, shelf } from '../../data/isekaiSeasons'
import { BarChart, LineChart } from '../../components/report/Charts'
import { GuessFirst } from '../../components/report/GuessFirst'
import { HundredShows } from '../../components/report/HundredShows'
import { IsekaiShelf } from '../../components/report/IsekaiShelf'
import { Finding, Method, ReportCta, ReportLayout, SoWhat, Sources } from '../../components/report/ReportParts'
import { SimilarShows } from '../../components/report/SimilarShows'

const pct = (n: number) => `${Math.round(n)}%`
const points = (n: number) => `${n > 0 ? '+' : ''}${Math.round(n)}`

const [isekai, other] = headline
const [counted, , , matched] = level
const total = isekai.shows + other.shows
const wait = (seasons: number) => byWait.find((w) => w.seasons_after === seasons)!
const thirdYear = wait(12).isekai_returned - wait(8).isekai_returned
const choice = (name: string) => fragile.find((f) => f.choice === name)!
const tag = choice('site tag instead of this list')
const first = choice('first list, 2010 to spring 2023')
const clear = fragile.filter((f) => f.low > 0).length
const noughties = byEra.find((e) => e.years === '2000 to 2009')!

const choices: [string, string][] = [
  ['main rules', 'Main rules'],
  ['four years instead of three', 'Wait four years'],
  ['borderline titles left out', 'Only clear isekai'],
  ['split seasons count as returns', 'Count split seasons'],
  ['game worlds are not isekai', 'No game worlds'],
  ['site tag instead of this list', "Fan sites' tag"],
  ['first list, 2010 to spring 2023', 'First list'],
]

export function IsekaiSeasonsReport() {
  const { meta, sources } = isekaiSeasons

  return (
    <ReportLayout meta={meta} dataNote={`${total.toLocaleString('en-GB')} TV anime, 1990 to 2025`} wide>
      <p>
        I've watched anime every day since high school, and isekai is my genre. Someone from our world wakes up in
        another one, twelve episodes go by, and then you wait. I wanted to know if isekai get left hanging more than
        everything else.
      </p>

      <GuessFirst
        question="Out of 100 isekai, how many got a second season within three years?"
        min={0}
        max={100}
        step={1}
        start={50}
        answer={Math.round(isekai.pct)}
        format={(n) => `${n} in 100`}
        verdict={(g, a) =>
          Math.abs(g - a) <= 3
            ? 'You know your isekai. Now look at everything else.'
            : g > a
              ? `Fewer than you thought. It's still more than other anime.`
              : `More than you thought, and more than other anime.`
        }
      >
        <HundredShows
          rows={[
            { label: 'Isekai', filled: Math.round(isekai.pct), highlight: true },
            { label: 'Other TV anime', filled: Math.round(other.pct) },
          ]}
        />
      </GuessFirst>

      <Finding n={1} title="Isekai came back more often">
        <p>
          {pct(isekai.pct)} of isekai got a second season within three years. For other TV anime it was {pct(other.pct)}. The
          question I started with had it the other way round.
        </p>
        <p>
          That's {isekai.returned} of {isekai.shows} isekai so far, allowing for the newer ones that haven't had three years yet.
          It's a small group, so the real gap could be almost nothing, or as big as {Math.round(counted.high)} points.
        </p>
        <BarChart
          caption="Share of first seasons that got a second within three years, isekai against other TV anime"
          rows={[
            { label: 'Isekai', value: isekai.pct, highlight: true, range: [isekai.low, isekai.high], tip: `${isekai.returned} of ${isekai.shows} shows so far` },
            { label: 'Other TV anime', value: other.pct, range: [other.low, other.high], tip: `${other.returned} of ${other.shows} shows so far` },
          ]}
          axis={{ min: 0, max: 50, ticks: [0, 10, 20, 30, 40, 50], format: pct }}
          valueLabel="Came back"
          valueFormat={pct}
          rowLabel="Type"
          note="The thin line on each bar is the likely range. Fewer shows, longer line."
        />
        <SoWhat>
          Most shows of any kind don't come back in three years. If you finish one and want more, start the manga or the
          novel.
        </SoWhat>
      </Finding>

      <Finding n={2} title="High scores come back, isekai or not">
        <p>
          Shows that fans score under 6.5 came back {pct(byScore[0].all_pct)} of the time. At 8 or more it was{' '}
          {pct(byScore[4].all_pct)}. That's a much bigger gap than isekai against the rest.
        </p>
        <p>
          Next to shows of similar age, score and length, isekai are still{' '}
          {Math.round(matched.gap_points)} points ahead, but by then it could be luck.
        </p>
        <BarChart
          caption="Share of all TV anime that got a second season within three years, by fan score"
          rows={byScore.map((s) => ({
            label: s.score[0].toUpperCase() + s.score.slice(1),
            value: s.all_pct,
            highlight: s.score === '8 or more',
            range: [s.all_low, s.all_high],
            tip: `${s.isekai_returned + s.other_returned} of ${s.all_shows} shows so far`,
          }))}
          axis={{ min: 0, max: 50, ticks: [0, 10, 20, 30, 40, 50], format: pct }}
          valueLabel="Came back"
          valueFormat={pct}
          rowLabel="Fan score"
          note="All shows, isekai and the rest together."
        />
        <SoWhat>
          Want to know if your show has a chance? Check its score before its genre. The scores are from today though, and a
          good second season may have pulled the first one up.
        </SoWhat>
      </Finding>

      <Finding n={3} title="Isekai make you wait for it">
        <p>
          Two years after the first season, isekai and the rest are close: {pct(wait(8).isekai_pct)} against{' '}
          {pct(wait(8).other_pct)}. The third year is where isekai pull away and reach {pct(wait(12).isekai_pct)}. That's{' '}
          {thirdYear} shows, so call it a pattern, not a rule.
        </p>
        <p>Some took longer than that. Re:Zero and The Rising of the Shield Hero both missed the three-year cut.</p>
        <LineChart
          caption={`Running share of shows with a second season. After two years, isekai ${pct(wait(8).isekai_pct)} and others ${pct(wait(8).other_pct)}. After three years, isekai ${pct(wait(12).isekai_pct)} and others ${pct(wait(12).other_pct)}.`}
          points={byWait.map((w) => ({
            name: `${w.seasons_after * 3} months`,
            tick: w.seasons_after % 4 === 0 ? String(w.seasons_after / 4) : '',
          }))}
          xTitle="Years since the first season"
          yTicks={[0, 10, 20, 30]}
          format={pct}
          series={[
            { label: 'Isekai', values: byWait.map((w) => w.isekai_pct), highlight: true },
            { label: 'Others', values: byWait.map((w) => w.other_pct) },
          ]}
        />
        <SoWhat>Two quiet years doesn't mean your isekai is done. Give it a third.</SoWhat>
      </Finding>

      <Finding n={4} title="It depends what you call isekai">
        <p>
          The rule: someone from our world ends up living in another one. Trapped in a game counts. A demon lord
          working in fast food in Tokyo doesn't. Claude, an AI, sorted the shows by that rule.
        </p>
        <p>
          Fan sites use the tag more loosely, on {tag.isekai_shows} shows. With their tag the lead drops to about{' '}
          {Math.round(tag.gap_points)} points. Count only the clear isekai and it's{' '}
          {Math.round(choice('borderline titles left out').gap_points)}.
        </p>
        <p>
          It depends when you look, too. In the 2000s it went the other way: {noughties.isekai_returned} of{' '}
          {noughties.isekai_shows} isekai came back, against {pct(noughties.other_pct)} of the rest.
        </p>
        <BarChart
          caption="How many percentage points ahead isekai are, under seven different sets of rules"
          rows={choices.map(([key, label], i) => {
            const f = choice(key)
            return {
              label,
              value: f.gap_points,
              highlight: i === 0,
              range: [f.low, f.high] as [number, number],
              tip: `Isekai ${pct(f.isekai_pct)}, others ${pct(f.other_pct)}`,
            }
          })}
          axis={{ min: -10, max: 30, ticks: [-10, 0, 10, 20, 30], format: points }}
          valueLabel="Isekai lead, in points"
          valueFormat={points}
          rowLabel="Rules"
          note="If the thin line crosses zero, the lead could be luck."
        />
        <SoWhat>
          Isekai were ahead under all {fragile.length} sets of rules, and {clear} of them are clear of luck, some only just.
          What I can say is that isekai don't get dropped more than other anime.
        </SoWhat>
      </Finding>

      <IsekaiShelf />

      <SimilarShows />

      <p>
        Which of the {shelf.length} shouldn't be on the list, and which one still needs a second season? Tell me on LinkedIn.
      </p>

      <ReportCta repo={meta.repo} />

      <Sources sources={sources} repo={meta.repo} steps="from download to chart" />

      <Method>
        <li>
          The shows are Japanese TV anime that started between January 1990 and spring 2025, with 8 or more episodes of at
          least 15 minutes. Only first seasons count. Remakes and follow-ups to older shows are out.
        </li>
        <li>
          A second season means more of the same show on TV, one to three years after the first one started. Films, web-only
          seasons and spin-offs don't count. Neither does a second half that starts within nine months.
        </li>
        <li>
          The anime database links related shows but doesn't say which one is a sequel. Claude matched them by link and by
          name, read through the matches and corrected the wrong ones. It looked up all {isekai.shows} isekai in a
          second source too.
        </li>
        <li>
          Shows from after spring 2023 haven't had three full years yet. They count for the time they've had, then drop out
          of the sum. It's called a Kaplan-Meier estimate, and it's why {isekai.returned} of {isekai.shows} comes out as{' '}
          {pct(isekai.pct)}. The show builder leaves those newer shows out.
        </li>
        <li>
          I picked the question and signed off the rules before there were any results. Claude did the sorting and the sums.
          The first list stopped at {first.isekai_shows} isekai, from 2010 to
          spring 2023, and the lead was {Math.round(first.gap_points)} points. I asked for a longer list after seeing that, with
          the same rules. Both are in the last chart.
        </li>
        <li>
          The likely range is a 95% interval. For the gaps, the shows were redrawn at random 1,000 times and the middle 95% kept.
        </li>
        <li>
          The bars are shares of a whole, so they start at zero. The waiting chart is a running total, so it's a line. The
          last chart shows gaps, so zero sits in the middle and means no difference.
        </li>
        <li>
          This shows what goes together. It doesn't show that being an isekai gets a show renewed. The data stops on 4 July
          2026, so later seasons aren't in it.
        </li>
      </Method>
    </ReportLayout>
  )
}
