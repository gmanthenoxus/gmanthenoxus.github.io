import { blackTax } from '../../data/analyses'
import { ScatterGroups, StripChart } from '../../components/report/CountryCharts'
import { FamilyHours } from '../../components/report/FamilyHours'
import { HunchTest } from '../../components/report/HunchTest'
import { PhonePeople } from '../../components/report/PhonePeople'
import { countries } from '../../data/blackTaxCountries'
import { Finding, Method, ReportCta, ReportLayout, SoWhat, Sources } from '../../components/report/ReportParts'

const pct = (n: number) => `${Math.round(n)}%`

const incomeGroups = ['Poorest third', 'Middle third', 'Richest third']

const group = (africa: boolean, few: boolean) =>
  countries
    .filter((c) => (c.region === 'africa') === africa && (few ? c.pension < 25 : c.pension >= 75))
    .map((c) => ({ name: c.name, value: c.sent }))

export function BlackTaxReport() {
  const d = blackTax
  const { meta } = d

  return (
    <ReportLayout meta={meta} dataNote="ILO and World Bank data, 104 countries" wide>
      <p>
        Black tax is the money you give family once you start earning. Parents, siblings, a cousin's school fees. The
        name is common in Nigeria and South Africa. The habit is a lot wider.
      </p>
      <p>Black tax is important to me because it affects my family and things I need to do in the future.</p>
      <p>
        My hunch: where fewer older people get a pension, more people send money to family. So I lined up both numbers
        for {d.countries} countries.
      </p>
      <p>Before I show you anything, have a go.</p>

      <PhonePeople asked="Namibia" known="Nigeria" />

      <Finding n={1} title="My hunch was wrong">
        <p>
          At first it looks right. Where under a quarter of older people get a pension, a typical country has{' '}
          {pct(d.sentFewPensions)} of adults sending money. Where three quarters or more do, it's {pct(d.sentMostPensions)}.
        </p>
        <p>
          But countries with few pensions are mostly poorer too. So I split them into three equal groups by income. If I
          was right, the dots would run downhill in every box. They don't in any of them.
        </p>
        <ScatterGroups
          caption="Older people with a pension against adults who sent money to family or friends, in three groups of countries from poorest to richest"
          groups={incomeGroups.map((label, i) => ({
            label,
            link: d.linkByIncome[i],
            dots: countries.filter((c) => c.third === i + 1).map((c) => ({ name: c.name, x: c.pension, y: c.sent })),
          }))}
          xLabel="Older people who get a pension"
          yLabel="Adults who sent money to family or friends"
          note="Each dot is a country. A link of -1 would be a perfect downhill run, 0 is no link, 1 is a perfect uphill run."
        />
        <SoWhat>
          A pension for your parents might not stop the calls. This compares countries, not families, so it can't say why
          any one person sends money.
        </SoWhat>
      </Finding>

      <Finding n={2} title="Where you live matters more">
        <p>
          In Sub-Saharan Africa, about 35% of adults in a typical country send money. That holds where few older people
          get a pension, and where most do. Everywhere else it's 16% and 20%.
        </p>
        <StripChart
          caption="Share of adults who sent money to family or friends in each country, in Sub-Saharan Africa and everywhere else, where under a quarter and where at least three quarters of older people get a pension"
          rowLabel="Where"
          valueLabel="Adults who sent money to family or friends"
          rows={[
            { label: 'Sub-Saharan Africa', sub: 'few pensions', dots: group(true, true), highlight: true },
            { label: 'Sub-Saharan Africa', sub: 'most get one', dots: group(true, false), highlight: true },
            { label: 'Everywhere else', sub: 'few pensions', dots: group(false, true) },
            { label: 'Everywhere else', sub: 'most get one', dots: group(false, false) },
          ]}
          axis={{ min: 0, max: 60, ticks: [0, 20, 40, 60], format: pct }}
        />
        <SoWhat>
          If you send money home, you're far from the only one. Only six African countries here have pensions for most
          older people, so read that row with care.
        </SoWhat>
      </Finding>

      <Finding n={3} title="The UK does it too">
        <p>
          Each of these surveys asked something different, so don't rank them. In all four, plenty of
          people are helping family with money.
        </p>
        <ul className="asked">
          {d.surveys.map((s) => (
            <li key={s.place}>
              <b>{s.share}%</b>
              <span>
                <strong>{s.place}:</strong> {s.asked}
                <small>{s.by}</small>
              </span>
            </li>
          ))}
        </ul>
        <SoWhat>
          In the UK it's about 1 in 6 adults, on top of what already leaves the payslip. If that's you, count it when you
          plan your month.
        </SoWhat>
      </Finding>

      <FamilyHours />

      <HunchTest />

      <p>
        So pensions don't explain it. Habit, distance or who picks up the phone might, but this data can't see those.
      </p>
      <p>Who gets the first call in your family when money runs out? Tell me on LinkedIn.</p>

      <ReportCta repo={meta.repo} />

      <Sources sources={d.sources} repo={meta.repo} steps="from download to the final check" />

      <Method>
        <li>
          Pensions: the share of people over pension age who receive one, from the ILO. I used the newest year for each
          country from 2016 on, mostly 2020 to 2023.
        </li>
        <li>
          Sending money: the share of people aged 15 and over who gave or sent their own money to a relative or friend in
          a different part of the country in the past year. World Bank Global Findex, mostly 2024.
        </li>
        <li>
          That second number stands in for black tax. It includes friends. It misses money sent abroad and cash given to
          someone in the same area. The UK wasn't asked, so it isn't in the {d.countries}.
        </li>
        <li>"Typical" means the median country: half are higher, half are lower.</li>
        <li>
          The link is a rank correlation, from -1 to 1, where 0 means no link. Across the 101 countries with income data
          it's -0.16. After allowing for income it's -0.02. Redrawing the list of countries at random 3,000 times keeps
          that second number between -0.23 and 0.19 in 95% of draws. So a weak link is possible, a strong one isn't
          likely.
        </li>
        <li>
          The three income groups were added while checking the charts. Cutting the countries into halves gives -0.20 and
          0.25, and into quarters -0.01, -0.13, 0.15 and 0.32. A straight line through the poorest third does dip a
          little, about 7 points from no pensions to everyone having one.
        </li>
        <li>
          I checked it a second way on all 104 countries and got -0.12. Shuffling the countries at random gave a link
          that strong about 1 time in 5.
        </li>
        <li>
          I also tried a second question, who people turn to for emergency money. The link looked stronger at first
          (-0.29) and also went once income was allowed for (0.07).
        </li>
        <li>I split the countries by region after seeing the first result, so treat that part as a lead, not proof.</li>
        <li>
          PiggyVest, Old Mutual and Canada Life all sell financial products. The Kenya and UK figures come from news
          coverage of their surveys.
        </li>
        <li>
          In your numbers, National Insurance is counted at your full hourly rate and family money at your take-home rate.
        </li>
      </Method>
    </ReportLayout>
  )
}
