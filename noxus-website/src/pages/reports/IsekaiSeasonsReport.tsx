import { isekaiSeasons } from '../../data/analyses'
import { byScore, byWait, fragile, headline, level, shelf } from '../../data/isekaiSeasons'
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
const thirdYear = Math.round(((wait(12).isekai_pct - wait(8).isekai_pct) / 100) * isekai.shows)
const choice = (name: string) => fragile.find((f) => f.choice === name)!
const tag = choice('site tag instead of my list')

const choices: [string, string][] = [
  ['as frozen', 'My rules'],
  ['four-year window, premieres to spring 2022', 'Wait four years'],
  ['borderline titles left out', 'Only clear isekai'],
  ['split seasons count as returns', 'Count split seasons'],
  ['game worlds are not isekai', 'No game worlds'],
  ['site tag instead of my list', "Fan sites' tag"],
]

export function IsekaiSeasonsReport() {
  const { meta, sources } = isekaiSeasons

  return (
    <ReportLayout meta={meta} dataNote={`${total.toLocaleString('en-GB')} TV anime, 2010 to 2023`} wide>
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
          {isekai.returned} of {isekai.shows} isekai got a second season within three years. For other TV anime it was{' '}
          {other.returned} of {other.shows.toLocaleString('en-GB')}. The question I started with had it the other way round.
        </p>
        <p>
          {isekai.shows} shows isn't many, so the gap could really be as small as {Math.round(counted.low)} point or as big
          as {Math.round(counted.high)}.
        </p>
        <BarChart
          caption="Share of first seasons that got a second within three years, isekai against other TV anime"
          rows={[
            { label: 'Isekai', value: isekai.pct, highlight: true, range: [isekai.low, isekai.high], tip: `${isekai.returned} of ${isekai.shows} shows` },
            { label: 'Other TV anime', value: other.pct, range: [other.low, other.high], tip: `${other.returned} of ${other.shows} shows` },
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
          When I compare isekai with shows of similar age, score and length, isekai are still{' '}
          {Math.round(matched.gap_points)} points ahead, but by then it could be luck.
        </p>
        <BarChart
          caption="Share of all TV anime that got a second season within three years, by fan score"
          rows={byScore.map((s) => ({
            label: s.score[0].toUpperCase() + s.score.slice(1),
            value: s.all_pct,
            highlight: s.score === '8 or more',
            range: [s.all_low, s.all_high],
            tip: `${s.isekai_returned + s.other_returned} of ${s.all_shows} shows`,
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
        <p>Some took longer than that. Re:Zero and The Rising of the Shield Hero both missed my three-year cut.</p>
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
          I made the list by hand: someone from our world ends up living in another one. Trapped in a game counts. A demon
          lord working in fast food in Tokyo doesn't.
        </p>
        <p>
          Fan sites use the tag more loosely, on {tag.isekai_shows} shows. With their tag the lead drops to about{' '}
          {Math.round(tag.gap_points)} points, which is basically nothing.
        </p>
        <BarChart
          caption="How many percentage points ahead isekai are, under six different sets of rules"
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
          Isekai were ahead every way I counted, but only three of the six are clear of luck. What I can say is that isekai
          don't get dropped more than other anime.
        </SoWhat>
      </Finding>

      <IsekaiShelf />

      <SimilarShows />

      <p>
        Which of the {shelf.length} shouldn't be on my list, and which one still needs a second season? Tell me on LinkedIn.
      </p>

      <ReportCta repo={meta.repo} />

      <Sources sources={sources} repo={meta.repo} steps="from download to chart" />

      <Method>
        <li>
          The shows are Japanese TV anime that started between January 2010 and spring 2023, with 8 or more episodes of at
          least 15 minutes. Only first seasons count. Remakes and follow-ups to older shows are out.
        </li>
        <li>
          A second season means more of the same show on TV, one to three years after the first one started. Films, web-only
          seasons and spin-offs don't count. Neither does a second half that starts within nine months.
        </li>
        <li>
          The anime database links related shows but doesn't say which one is a sequel. I matched them by link and by name,
          then went through the matches and fixed the wrong ones by hand. I checked all {isekai.shows} isekai against a
          second source too.
        </li>
        <li>I set the rules and the isekai list before I worked out any results.</li>
        <li>
          The likely range is a 95% interval. For the gaps, I redrew the shows at random 1,000 times and kept the middle 95%.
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
