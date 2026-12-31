import { drivingCentres } from '../../data/analyses'
import { ages, centres, fragile, gaps, headline, insideRegions, seventeen, stay } from '../../data/drivingCentres'
import { SwapTwo, YourCentre } from '../../components/report/CentreTools'
import { BarChart } from '../../components/report/Charts'
import { StripChart } from '../../components/report/CountryCharts'
import { Finding, Method, ReportCta, ReportLayout, SoWhat, Sources } from '../../components/report/ReportParts'
import { SwapCrowds } from '../../components/report/SwapCrowds'
import { YearScatter } from '../../components/report/YearScatter'

const pct = (n: number) => `${Math.round(n)}%`
const points = (n: number) => `${Math.round(n)}`
const one = (n: number) => n.toFixed(1)

const allowing: Record<string, string> = {
  nothing: 'As published',
  sex: 'Same men and women',
  first: 'Same first attempts',
  age: 'Same ages',
  all: 'All three',
}

const local = ['Glasgow (Shieldhall)', 'Glasgow (Anniesland)', 'Glasgow (Baillieston)', 'Paisley'].map(
  (name) => centres.find((c) => c.name === name)!,
)
const [shieldhall] = local
const [seventeens, , older] = ages
const main = fragile[0]
const shrinks = fragile.map((f) => f.shrink)

export function DrivingCentresReport() {
  const { meta, sources } = drivingCentres

  return (
    <ReportLayout meta={meta} dataNote={`${(headline.tests / 1e6).toFixed(1)} million tests, April 2025 to March 2026`} wide>
      <p>
        Every year there's a list of the easiest and hardest places to pass your driving test. The lists don't say who was
        taking it. A centre full of 17-year-olds fresh from lessons isn't the same as one full of adults squeezing it in
        after work.
      </p>

      <SwapCrowds />

      <Finding n={1} title="Same mix of people, nearly the same gap">
        <p>
          The gap between a high centre and a low one is {points(headline.gap)} points. Give every centre the same mix of
          ages, men and women, and first attempts, and it's still {points(headline.after)}. The people account for about{' '}
          {Math.round(headline.shrink)}% of it.
        </p>
        <p>
          Age does matter. At 17, {pct(seventeens.men)} of men's tests and {pct(seventeens.women)} of women's are passes.
          From 26 up it's {pct(older.men)} and {pct(older.women)}. But most centres get a similar mix, so it can't explain
          much.
        </p>
        <BarChart
          caption="Gap in pass rates between a high centre and a low one, before and after giving every centre the same people"
          rows={gaps.map((g) => ({
            label: allowing[g.allowing],
            value: g.gap,
            highlight: g.allowing === 'all',
            tip: `${one(g.gap)} points between high and low`,
          }))}
          axis={{ min: 0, max: 20, ticks: [0, 5, 10, 15, 20], format: points }}
          valueLabel="Gap, in points"
          valueFormat={one}
          rowLabel="Centres given"
          note="High means better than 9 in 10 centres. Low means worse than 9 in 10."
        />
        <SoWhat>Two centres with the same mix can still be miles apart. Age, sex and first tries aren't why.</SoWhat>
      </Finding>

      <Finding n={2} title="17-year-olds split the same way">
        <p>
          Take only the 17-year-olds. They pass more often nearly everywhere, but the gap between centres is just as wide:{' '}
          {points(seventeen.gap)} points.
        </p>
        <StripChart
          caption="Pass rate at each test centre, for everyone and for 17-year-olds only"
          rows={[
            { label: 'Everyone', sub: 'all ages', dots: centres.map((c) => ({ name: c.name, value: c.rate })) },
            {
              label: 'Age 17',
              sub: 'only',
              highlight: true,
              dots: centres.flatMap((c) => (c.at17 === null ? [] : [{ name: c.name, value: c.at17 }])),
            },
          ]}
          axis={{ min: 20, max: 90, ticks: [20, 30, 40, 50, 60, 70, 80, 90], format: pct }}
          rowLabel="Who"
          valueLabel="Passed"
          one="test centre"
          many="centres"
          dense
        />
        <SoWhat>If you're 17, the list of high and low centres is still worth knowing.</SoWhat>
      </Finding>

      <Finding n={3} title="It's mostly the same centres every year">
        <p>
          If this was luck, the order would shuffle each year. It doesn't. {pct(stay[0].sameSide)} of centres were on the same
          side of expected as the year before. Go back three years and it's still {pct(stay[2].sameSide)}. A coin toss would
          give you half.
        </p>
        <YearScatter
          caption={`How far each centre was from its expected pass rate, 2024-25 against 2025-26. ${pct(stay[0].sameSide)} of ${stay[0].centres} centres were on the same side both years.`}
          dots={centres.flatMap((c) => (c.lastYear === null ? [] : [{ name: c.name, before: c.lastYear, now: c.left }]))}
          xLabel="Points from expected, 2024-25"
          yLabel="Points from expected, 2025-26"
          note="Each dot is a test centre. In the shaded corners, it was above expected both years or below both years."
        />
        <SoWhat>One bad year can be luck. Low four years in a row isn't.</SoWhat>
      </Finding>

      <Finding n={4} title="A few miles can change it">
        <p>
          It isn't north against south either. {pct(insideRegions)} of what's left is between centres in the same region.
        </p>
        <p>
          Take Glasgow and Paisley. Going by their people, all four centres here should pass{' '}
          {Math.round(Math.min(...local.map((c) => c.expected)))} to {Math.round(Math.max(...local.map((c) => c.expected)))} in
          100. Shieldhall passes {Math.round(shieldhall.rate)}. It was at least 7 points under in each of the last four years.
        </p>
        <BarChart
          caption="Pass rate at Glasgow's three test centres and Paisley, April 2025 to March 2026"
          rows={local.map((c) => ({
            label: c.name.replace(/Glasgow \((.*)\)/, '$1'),
            value: c.rate,
            highlight: c === shieldhall,
            range: [c.rate - c.margin, c.rate + c.margin] as [number, number],
            tip: `Expected ${pct(c.expected)} from its people`,
          }))}
          axis={{ min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60], format: pct }}
          valueLabel="Passed"
          valueFormat={pct}
          rowLabel="Centre"
          note="The thin line on each bar is the likely range."
        />
        <SoWhat>
          This doesn't prove the examiners are harsher. It could be the roads, how many lessons people had, or money. DVSA
          doesn't publish those by centre, so I can't rule any of them out.
        </SoWhat>
      </Finding>

      <YourCentre />

      <SwapTwo />

      <p>Where did you take yours, and was it the roads or the nerves? Tell me on LinkedIn.</p>

      <ReportCta repo={meta.repo} />

      <Sources sources={sources} repo={meta.repo} steps="from download to chart" />

      <Method>
        <li>
          The count covers {headline.centres} centres in Great Britain with 1,000 or more car tests, 99% of all tests taken.
          Cardigan is out because DVSA doesn't publish its ages.
        </li>
        <li>
          Each centre gets an expected pass rate: what it would score if each group of its people passed as often as that
          group does across all the centres. Groups are men and women, each age from 17 to 25, 26 and over, and first attempt
          or not.
        </li>
        <li>
          DVSA never publishes age and first attempt together. They're allowed for separately, then added up, with sex
          counted once.
        </li>
        <li>
          The gap runs from the centre that beats 1 in 10 to the one that beats 9 in 10, with the part that's down to chance
          taken out.
        </li>
        <li>
          The shrink is {Math.round(headline.shrink)}%, and the likely range is {Math.round(headline.shrinkLow)}% to{' '}
          {Math.round(headline.shrinkHigh)}%. Changing the year or the size cut-off moved it between{' '}
          {Math.round(Math.min(...shrinks))}% and {Math.round(Math.max(...shrinks))}%. Counted as variance instead, a
          statistician's way of measuring spread, the people explain {Math.round(main.byVariance)}%, and up to{' '}
          {Math.round(Math.max(...fragile.map((f) => f.byVariance)))}% if you let the smallest centres in.
        </li>
        <li>
          A second method, comparing age groups only inside each centre, gave {Math.round(headline.regression)}%. If the people
          were the only difference, the gap would be about {Math.round(headline.peopleOnly)} points.
        </li>
        <li>
          26 and over is one group, because that's all there is by centre. A centre with more 50-year-olds than another looks
          the same here. The 17-year-olds chart doesn't have that problem.
        </li>
        <li>
          In 2025-26 DVSA hid one or two ages at about 80 centres. Their totals are still there, so those ages are treated as one
          group.
        </li>
        <li>
          I picked the question and signed off the rules before there was a result, including what would prove the hunch
          wrong: people explaining less than a fifth of the gap. That's what happened. Claude, an AI, did the sums and the
          checks.
        </li>
        <li>
          Gaps and pass rates are bars from zero. One dot per centre shows the spread. Two years against each other is a
          scatter, with the same scale both ways.
        </li>
      </Method>
    </ReportLayout>
  )
}
