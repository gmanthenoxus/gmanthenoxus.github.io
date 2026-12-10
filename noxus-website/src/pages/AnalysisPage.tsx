import '../components/report/Report.css'
import '../pages/PostPage.css'
import { analysisBySlug, shiftPay } from '../data/analyses'
import { RangeChart, BarChart } from '../components/report/Charts'
import { GuessFirst } from '../components/report/GuessFirst'
import { YourNumbers } from '../components/report/YourNumbers'
import { Sandbox } from '../components/report/Sandbox'
import { NLW_2026, gbp } from '../lib/takehome'
import { Stamp, Tagline } from '../ui/primitives'

// An analysis report. Every report follows the same shape (docs: report standard):
// answer in the first lines, three to five findings with one chart and a "so what"
// each, then "What about you", "Play with it", and the method folded away at the end.
// Only one report exists, so it is laid out directly here. When the second one lands,
// the shared shape moves into a data-driven layout rather than being guessed at now.

export function AnalysisPage({ slug }: { slug: string }) {
  const meta = analysisBySlug(slug)
  if (!meta || meta.slug !== 'shift-pay') {
    return (
      <div className="wrap">
        <section className="section" style={{ borderTop: 0 }}>
          <h2>No analysis called "{slug}"</h2>
          <p style={{ marginTop: 18 }}>
            <a className="btn btn--primary" href="#/analysis">
              All analysis
            </a>
          </p>
        </section>
      </div>
    )
  }

  const d = shiftPay
  const g = d.guard

  return (
    <div data-lane={meta.lane}>
      <header className="post-head" data-lane={meta.lane}>
        <div className="wrap">
          <Tagline>Analysis</Tagline>
          <h1>{meta.title}</h1>
          <p className="post-head__dek">{meta.dek}</p>
          <div className="post-head__meta">
            <Stamp date={meta.date} />
            <span className="mono">ONS pay data, April 2026</span>
          </div>
        </div>
      </header>

      <div className="wrap">
        <article className="report-body">
          <p>
            I work security. When money is tight, the advice is always the same: pick up more shifts. I wanted to know
            what that advice is actually worth, so I went through the government's 2026 pay survey for security guards
            and four other shift jobs.
          </p>
          <p>Before I show you anything, have a go.</p>

          <GuessFirst
            question={`A security guard on Universal Credit picks up one extra hour at ${gbp(g.hourly)}. How much do they actually keep?`}
            min={0}
            max={g.hourly}
            step={0.01}
            start={10}
            answer={g.afterUC}
            format={gbp}
            verdict={(guess, answer) => {
              const off = Math.abs(guess - answer)
              if (off <= 0.5) return 'Spot on. You have either done this maths before or lived it.'
              if (guess > answer)
                return `You were ${gbp(off)} too generous. Tax, NI and the UC clawback take more than most people expect.`
              return `You were ${gbp(off)} too low. Bleak instincts, but not quite that bleak.`
            }}
          >
            <div className="steps">
              {[
                { label: 'Gross pay for the hour', value: g.hourly, gross: true },
                { label: 'After tax and NI', value: g.afterTaxNI },
                { label: 'After the UC clawback', value: g.afterUC },
              ].map((s) => (
                <div className="steps__row" key={s.label}>
                  <span>{s.label}</span>
                  <span
                    className={`steps__bar ${s.gross ? 'steps__bar--gross' : ''}`}
                    style={{ width: `${(s.value / g.hourly) * 100}%` }}
                  >
                    {gbp(s.value)}
                  </span>
                </div>
              ))}
            </div>
          </GuessFirst>

          <section className="finding">
            <span className="finding__num">Finding 1</span>
            <h2>The floor is right there</h2>
            <p>
              In four of these five jobs, the lowest-paid 1 in 10 earn within 30p of the minimum wage. For guards
              it's {gbp(12.95)}, just 24p above it. A typical guard gets {gbp(15.25)}.
            </p>
            <RangeChart
              caption="Hourly pay before overtime, lowest-paid 1 in 10 to typical, for five shift jobs, against the minimum wage"
              rows={d.pay.map((r) => ({
                label: r.job,
                from: r.p10,
                to: r.median,
                highlight: r.highlight,
                tip: `Lowest 1 in 10 ${gbp(r.p10)}, typical ${gbp(r.median)}`,
              }))}
              axis={{ min: 12, max: 17.5, ticks: [12, 13, 14, 15, 16, 17], format: (n) => `£${n}` }}
              reference={{ value: NLW_2026, label: `Minimum wage ${gbp(NLW_2026)}` }}
              fromLabel="Lowest-paid 1 in 10"
              toLabel="Typical"
              valueFormat={gbp}
            />
            <div className="sowhat">
              <b>So what</b>
              Starting pay in these jobs barely moves off the legal minimum. Know that before you sit down to talk
              about your rate.
            </div>
          </section>

          <section className="finding">
            <span className="finding__num">Finding 2</span>
            <h2>The long weeks aren't overtime</h2>
            <p>
              1 in 10 full-time guards are contracted for 55 hours or more a week, the most of any job here. Overtime
              is only 3% of guard pay, and it adds 7p an hour. The long hours are mostly paid at the normal rate.
            </p>
            <RangeChart
              caption="Contracted hours a week, typical to the longest 1 in 10, for five shift jobs, against a 37.5-hour week"
              rows={d.hours.map((r) => ({
                label: r.job,
                from: r.medianBasic,
                to: r.p90Basic,
                highlight: r.highlight,
                tip: `Typical ${r.medianBasic} hrs, longest 1 in 10 ${r.p90Basic} hrs, overtime ${r.overtimeShare}% of pay`,
              }))}
              axis={{ min: 35, max: 58, ticks: [35, 40, 45, 50, 55], format: (n) => `${n} hrs` }}
              reference={{ value: 37.5, label: '37.5-hour week' }}
              fromLabel="Typical hours"
              toLabel="Longest 1 in 10"
              valueFormat={(n) => `${n} hrs`}
            />
            <div className="sowhat">
              <b>So what</b>
              Before you chase more hours, check how they're paid. A premium hour and a flat hour look the same on the
              rota and very different on the payslip.
            </div>
          </section>

          <section className="finding">
            <span className="finding__num">Finding 3</span>
            <h2>Two thirds of the hour, gone</h2>
            <p>
              Out of {gbp(g.hourly)}, tax and NI take {gbp(g.hourly - g.afterTaxNI)}. If you're on Universal Credit,
              the clawback takes another {gbp(g.afterTaxNI - g.afterUC)}. You keep {gbp(g.afterUC)} for an hour of
              your life.
            </p>
            <div className="sowhat">
              <b>So what</b>
              On UC, an extra hour is the slowest way up. Count the real number before you say yes to the shift.
            </div>
          </section>

          <section className="finding">
            <span className="finding__num">Finding 4</span>
            <h2>How far from a typical week</h2>
            <p>
              The UK's typical full-time week pays £811 before tax. A guard needs about 8 more hours on top of the 41
              they already do to get there. Care and warehouse workers need 15 to 16 more.
            </p>
            <BarChart
              caption="Extra hours a week each job needs, at its typical rate, to match the UK's typical full-time week"
              rows={d.gap.map((r) => ({
                label: r.job,
                value: r.extraHoursToMedian,
                highlight: r.highlight,
                tip: `${gbp(r.hourly)}/hr, ${r.weeklyHours} hrs now`,
                note:
                  r.extraHoursToMedian < 0
                    ? `Already there, on ${Math.round(r.weeklyHours)}-hour weeks`
                    : `+${r.extraHoursToMedian} hrs`,
              }))}
              axis={{ min: -4, max: 22, ticks: [0, 5, 10, 15, 20], format: (n) => `${n}` }}
              valueLabel="Extra hours a week"
              valueFormat={(n) => `${n} hrs`}
            />
            <div className="sowhat">
              <b>So what</b>
              For most of these jobs, typical pay means a 55-hour week. That's not a side quest. That's a second job.
            </div>
          </section>

          <YourNumbers defaultHourly={g.hourly} defaultHours={40} />

          <Sandbox hourly={g.hourly} weeklyHours={g.weeklyHours} />

          <p>
            I'm not saying never take the extra shift. Sometimes you need it. I'm saying know the real number first.
            That's why I built <a href="#/builds/evenweek">Evenweek</a>.
          </p>
          <p>Most hours you've done in one week? Tell me on LinkedIn. I'll go first.</p>

          <div className="report-cta">
            <a className="btn btn--primary" href="https://www.linkedin.com/in/mosesgana01/" target="_blank" rel="noreferrer">
              Tell me on LinkedIn
            </a>
            <a className="btn" href={meta.repo} target="_blank" rel="noreferrer">
              See the code
            </a>
          </div>

          <section className="sources">
            <h2>Sources</h2>
            <ul>
              {d.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                  <span>{s.note}</span>
                </li>
              ))}
            </ul>
            <p>
              Want to check my working or run it yourself? Every step is on{' '}
              <a href={`${meta.repo}#reproduce-it`} target="_blank" rel="noreferrer">
                GitHub
              </a>
              , from download to chart.
            </p>
          </section>

          <details className="method">
            <summary>How I worked this out</summary>
            <ul>
              <li>
                Pay and hours come from the ONS Annual Survey of Hours and Earnings, 2026 provisional, Table 14.
                Full-time employees, April 2026.
              </li>
              <li>"Typical" means the median: half earn more, half earn less.</li>
              <li>
                Tax and NI use the 2026/27 rules for England, Wales and NI. The UC clawback is 55p per £1, for
                someone already earning above their work allowance. Pension and student loan are left out.
              </li>
              <li>
                ONS works out overtime medians only across people who did overtime, so overtime's share of pay uses
                averages instead. The guard overtime figures have a wider margin of error than the rest.
              </li>
              <li>
                Public ONS tables don't split out night or weekend premiums, so those sit inside normal pay here.
              </li>
              <li>
                Every number, query and chart is on{' '}
                <a href={meta.repo} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                .
              </li>
            </ul>
          </details>
        </article>
      </div>
    </div>
  )
}
