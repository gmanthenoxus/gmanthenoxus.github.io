import { gta6 } from '../../data/analyses'
import { BarChart } from '../../components/report/Charts'
import { GuessFirst } from '../../components/report/GuessFirst'
import { Finding, Method, ReportCta, ReportLayout, SoWhat, Sources } from '../../components/report/ReportParts'
import { WageSandbox } from '../../components/report/WageSandbox'
import { YourWorkTime } from '../../components/report/YourWorkTime'
import { gbp } from '../../lib/takehome'
import { count, naira, usd } from '../../lib/worktime'

export function Gta6Report() {
  const { meta, inputs, uk, ng, sources } = gta6

  return (
    <ReportLayout meta={meta} dataNote="Prices checked 26 December 2026">
      <p>
        I took the legal minimum wage in the UK and in Nigeria, then the price of a PS5 and GTA 6 in each. In the UK
        that's {gbp(inputs.ukWageHour)} an hour. In Nigeria it's {naira(inputs.ngWageMonth)} a month.
      </p>

      <GuessFirst
        question="You're on Nigeria's minimum wage and you save every naira. How many months until you can buy a PS5 and GTA 6?"
        min={0}
        max={24}
        step={0.5}
        start={4}
        answer={ng.months}
        format={(n) => count(n, 'month')}
        verdict={(guess, answer) => {
          const off = Math.abs(guess - answer)
          if (off <= 1) return "Spot on. You've either saved for one or you know the prices."
          if (guess < answer) return `You were ${count(off, 'month')} short.`
          return `You were ${count(off, 'month')} over. Still nearly a year and a half.`
        }}
      >
        <div className="steps">
          {[
            { label: 'The PS5', value: ng.consoleMonths },
            { label: 'GTA 6', value: ng.gameMonths },
          ].map((s) => (
            <div className="steps__row" key={s.label}>
              <span>{s.label}</span>
              <span className="steps__bar" style={{ width: `${(s.value / ng.months) * 100}%`, minWidth: '7rem' }}>
                {count(s.value, 'month')}
              </span>
            </div>
          ))}
        </div>
      </GuessFirst>

      <Finding n={1} title="Six days or seventeen months">
        <p>
          On the UK minimum wage, a PS5 and GTA 6 take {Math.round(uk.hours)} hours of work. That's just over six
          8-hour days. In Nigeria the same two things take {count(ng.months, 'month')}, or about{' '}
          {count(ng.hours, 'hour')} at 40 hours a week.
        </p>
        <BarChart
          caption="Hours of work on the minimum wage to buy a PS5 and GTA 6, in the UK and in Nigeria"
          rows={[
            { label: 'UK', value: uk.hours, tip: `${gbp(uk.total)} at ${gbp(inputs.ukWageHour)} an hour` },
            {
              label: 'Nigeria',
              value: ng.hours,
              highlight: true,
              tip: `${naira(ng.total)} at ${naira(inputs.ngWageMonth)} a month`,
            },
          ]}
          axis={{ min: 0, max: 3500, ticks: [0, 1000, 2000, 3000], format: (n) => n.toLocaleString('en-GB') }}
          valueLabel="Hours of work"
          valueFormat={(n) => `${Math.round(n).toLocaleString('en-GB')} hrs`}
          rowLabel="Country"
        />
        <SoWhat>
          A price tag only tells you half of it. Divide it by what an hour of your work pays and you get the real one.
        </SoWhat>
      </Finding>

      <Finding n={2} title="The console is the wall">
        <p>
          The game alone is {count(ng.gameMonths, 'month')} of work in Nigeria. The PS5 is the other{' '}
          {count(ng.consoleMonths, 'month')}. The cheapest PS5 Slim I found on Jumia was {naira(inputs.ps5Ng)}.
        </p>
        <p>
          A cheaper console helps, up to a point. With the cheapest unofficial import I could find a price for, it's
          still {count(ng.monthsGreyMarket, 'month')}. At the US price, {count(ng.monthsUsPrice, 'month')}.
        </p>
        <BarChart
          caption="Months of work on Nigeria's minimum wage to buy a PS5 and GTA 6, by where the console comes from"
          rows={[
            { label: 'Cheapest import', value: ng.monthsGreyMarket, tip: 'Console ₦750,000, July 2026' },
            { label: 'US price', value: ng.monthsUsPrice, tip: 'Console $649.99, official rate' },
            { label: 'Jumia', value: ng.months, highlight: true, tip: `Console ${naira(inputs.ps5Ng)}` },
          ]}
          axis={{ min: 0, max: 21, ticks: [0, 6, 12, 18], format: (n) => `${n}` }}
          valueLabel="Months of work"
          valueFormat={(n) => `${n.toFixed(1)} mo`}
          rowLabel="Console"
        />
        <SoWhat>
          Shopping around saves five months. It doesn't get you under a year.
        </SoWhat>
      </Finding>

      <Finding n={3} title="It got easier here and harder there">
        <p>
          In 2020 a new PS5 took {Math.round(uk.console2020Hours)} hours on the UK minimum wage. Now it takes{' '}
          {Math.round(uk.console2026Hours)}, even after the price went up.
        </p>
        <p>
          Nigeria's minimum wage more than doubled in that time, from ₦30,000 to ₦70,000 a month. The naira fell
          faster. In dollars, the wage went from {usd(ng.wageUsd2020)} to {usd(ng.wageUsd2026)}, so a PS5 at the US
          price went from {Math.round(ng.console2020Months)} months of work to {Math.round(ng.console2026Months)}.
        </p>
        <BarChart
          caption="Months of work on Nigeria's minimum wage to buy a PS5 at the US price, 2020 and 2026"
          rows={[
            { label: '2020', value: ng.console2020Months, tip: '$499.99 at ₦358.81 to the dollar' },
            {
              label: '2026',
              value: ng.console2026Months,
              highlight: true,
              tip: '$649.99 at ₦1,396.50 to the dollar',
            },
          ]}
          axis={{ min: 0, max: 16, ticks: [0, 4, 8, 12], format: (n) => `${n}` }}
          valueLabel="Months of work"
          valueFormat={(n) => `${n.toFixed(1)} mo`}
          rowLabel="Year"
        />
        <SoWhat>
          A pay rise only counts if it beats the price of what you're buying. Check yours against something you
          actually want.
        </SoWhat>
      </Finding>

      <Finding n={4} title="So you pay by the hour">
        <p>
          Game centres in Nigeria charge ₦300 to ₦600 an hour. Even at {naira(inputs.centreHigh)}, the price of the
          PS5 and the game buys about {count(Math.round(ng.centreHours / 10) * 10, 'hour')} of play. At two hours a
          week, that's {Math.round(ng.centreYears)} years.
        </p>
        <SoWhat>If you only play a couple of hours a week, renting the seat beats owning the console.</SoWhat>
      </Finding>

      <YourWorkTime />

      <WageSandbox />

      <p>How many hours did your last console cost you? Work it out and tell me on LinkedIn.</p>

      <ReportCta repo={meta.repo} />

      <Sources sources={sources} repo={meta.repo} steps="from the prices to the final sums" />

      <Method>
        <li>Hours of work means the price divided by the legal minimum wage, before tax, with nothing spent on food or rent.</li>
        <li>Many people in Nigeria earn less than the legal minimum, so their wait is longer.</li>
        <li>
          Nigeria's minimum wage is set by the month. I turned it into hours at 40 a week, which is about 173 a month.
        </li>
        <li>
          The PS5 in Nigeria is the cheapest PS5 Slim 1TB listed on Jumia. The older, larger PS5 was there for
          ₦999,000, which would make it 15.9 months.
        </li>
        <li>
          There's no PlayStation Store for Nigeria, so the game is the US price of {usd(inputs.gameUs)} at the official
          exchange rate: {naira(ng.gameNaira)}. Bank and card charges would add to that.
        </li>
        <li>
          The cheapest import price is from July 2026 and the seller guide doesn't say if the console is new.
        </li>
        <li>
          For 2020 I used the US price in Nigeria too, because I couldn't find a reliable shop price. Shops charged
          more. The UK wage for 2020 is the rate for age 25 and over. Today's is for 21 and over.
        </li>
        <li>Shop prices and the exchange rate move every day. These are from 26 December 2026.</li>
      </Method>
    </ReportLayout>
  )
}
