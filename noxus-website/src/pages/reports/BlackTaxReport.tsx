import { blackTax } from '../../data/analyses'
import { BarChart } from '../../components/report/Charts'
import { FamilyHours } from '../../components/report/FamilyHours'
import { GuessFirst } from '../../components/report/GuessFirst'
import { HunchTest } from '../../components/report/HunchTest'
import { Finding, Method, ReportCta, ReportLayout, SoWhat, Sources } from '../../components/report/ReportParts'

const pct = (n: number) => `${Math.round(n)}%`
const pct1 = (n: number) => `${n.toFixed(1)}%`

export function BlackTaxReport() {
  const d = blackTax
  const { meta, nigeria, namibia } = d

  return (
    <ReportLayout meta={meta} dataNote="ILO and World Bank data, 104 countries">
      <p>
        Black tax is the money you give family once you start earning. Parents, siblings, a cousin's school fees. The
        name is common in Nigeria and South Africa. The habit is a lot wider.
      </p>
      <p>
        My hunch: where fewer older people get a pension, more people send money to family. So I lined up both numbers
        for {d.countries} countries.
      </p>
      <p>Before I show you anything, have a go.</p>

      <GuessFirst
        question={`In Nigeria, about 1 in 5 older people get a pension, and ${pct(nigeria.sent)} of adults sent money to family or friends in the country in the past year. In Namibia, official figures say every older person gets a pension. How many adults there sent money?`}
        min={0}
        max={100}
        step={1}
        start={20}
        answer={namibia.sent}
        format={pct}
        verdict={(guess, answer) => {
          const off = Math.abs(guess - Math.round(answer))
          if (off <= 3) return 'Spot on. The pension changed very little.'
          if (guess < answer) return `You were ${off} points too low. It's nearly the same as Nigeria.`
          return `You were ${off} points too high. It's nearly the same as Nigeria.`
        }}
      >
        <div className="steps">
          {[
            { label: 'Nigeria: get a pension', value: nigeria.pension, plain: true },
            { label: 'Nigeria: sent money', value: nigeria.sent },
            { label: 'Namibia: get a pension', value: namibia.pension, plain: true },
            { label: 'Namibia: sent money', value: namibia.sent },
          ].map((s) => (
            <div className="steps__row" key={s.label}>
              <span>{s.label}</span>
              <span className={`steps__bar ${s.plain ? 'steps__bar--gross' : ''}`} style={{ width: `${s.value}%` }}>
                {pct(s.value)}
              </span>
            </div>
          ))}
        </div>
      </GuessFirst>

      <Finding n={1} title="My hunch was wrong">
        <p>
          At first it looks right. Where under a quarter of older people get a pension, a typical country has 30% of
          adults sending money. Where three quarters or more do, it's 22%.
        </p>
        <p>
          But countries with few pensions are mostly poorer too. Compare countries that are about as rich as each other
          and the link all but disappears.
        </p>
        <BarChart
          caption="Typical share of adults who sent money to family or friends, by how many older people in the country get a pension"
          rowLabel="Older people with a pension"
          rows={d.bands.map((b) => ({
            label: b.label,
            sub: `${b.countries} countries`,
            value: b.sent,
            tip: `Lowest ${pct(b.low)}, highest ${pct(b.high)}`,
          }))}
          axis={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], format: pct }}
          valueLabel="Adults who sent money"
          valueFormat={pct1}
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
        <BarChart
          caption="Typical share of adults who sent money to family or friends, in Sub-Saharan Africa and everywhere else, where under a quarter and where at least three quarters of older people get a pension"
          rowLabel="Where"
          rows={d.places.map((p) => ({
            label: p.label,
            sub: p.sub,
            value: p.sent,
            highlight: p.highlight,
            tip: `${p.countries} countries`,
          }))}
          axis={{ min: 0, max: 40, ticks: [0, 10, 20, 30, 40], format: pct }}
          valueLabel="Adults who sent money"
          valueFormat={pct1}
        />
        <SoWhat>
          If you send money home, you're far from the only one. Only six African countries here have pensions for most
          older people, so read that bar with care.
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
          it's -0.16. After allowing for income it's -0.02.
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
