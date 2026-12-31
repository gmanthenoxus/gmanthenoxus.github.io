// Analysis pieces. Source of truth for every number is the analysis repo itself
// (SITE-PLAN.md: "The analysis repo's own README"). Figures below are copied from that
// repo's query output, not typed from memory: if the repo changes, this file follows.

import type { LaneSlug } from './lanes'

export interface JobRow {
  job: string
  highlight?: boolean
}

export interface PayRow extends JobRow {
  p10: number // GBP/hr, base pay excl. overtime, full-time
  median: number
}

export interface HoursRow extends JobRow {
  medianBasic: number // basic paid hours a week
  p90Basic: number
  overtimeShare: number // % of weekly pay from overtime
}

export interface GapRow extends JobRow {
  hourly: number // median gross GBP/hr
  weeklyHours: number
  extraHoursToMedian: number
}

export interface Source {
  name: string
  url: string
  note: string
}

export interface Analysis {
  slug: string
  /** the colour the report wears */
  lane: LaneSlug
  /** the passion it is listed under, when that isn't the one it takes its colour from */
  home?: LaneSlug
  title: string
  dek: string
  date: string // ISO
  repo: string
  /** written but not published: no links to it, and the live site has no such page.
      `npm run dev` still opens it. Delete this line to bring a report back. */
  parked?: true
}

export const shiftPay = {
  meta: {
    slug: 'shift-pay',
    lane: 'tech',
    home: 'life',
    title: 'What an extra hour is really worth',
    dek: 'Everyone says pick up more shifts. I work security, so I checked what an extra hour actually puts in your pocket.',
    date: '2026-12-10',
    repo: 'https://github.com/gmanthenoxus/shift-pay-analysis',
  } satisfies Analysis,

  sources: [
    {
      name: 'ONS: Earnings and hours worked, occupation by four-digit SOC (ASHE Table 14), 2026 provisional',
      url: 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/datasets/occupation4digitsoc2010ashetable14/2026provisional',
      note: 'Pay and hours for every job. Open Government Licence.',
    },
    {
      name: 'HMRC: Rates and thresholds for employers 2026 to 2027',
      url: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027',
      note: 'Tax, NI and minimum wage.',
    },
    {
      name: 'GOV.UK: Universal Credit, how your wages affect your payments',
      url: 'https://www.gov.uk/universal-credit/how-your-wages-affect-your-payments',
      note: 'The 55p clawback.',
    },
    {
      name: 'My code and data steps: shift-pay-analysis on GitHub',
      url: 'https://github.com/gmanthenoxus/shift-pay-analysis',
      note: 'Download, clean, query, chart.',
    },
  ] satisfies Source[],

  ukMedianWeek: 811.2, // GBP gross, full-time, April 2026

  guard: { hourly: 15.32, weeklyHours: 41.3, afterTaxNI: 11.03, afterUC: 4.96 },

  pay: [
    { job: 'Care workers', p10: 12.77, median: 13.98 },
    { job: 'Warehouse operatives', p10: 12.73, median: 14.3 },
    { job: 'Security guards', p10: 12.95, median: 15.25, highlight: true },
    { job: 'Healthcare assistants', p10: 13.0, median: 15.42 },
    { job: 'HGV drivers', p10: 14.0, median: 16.93 },
  ] satisfies PayRow[],

  hours: [
    { job: 'Security guards', medianBasic: 40, p90Basic: 55.2, overtimeShare: 3.0, highlight: true },
    { job: 'HGV drivers', medianBasic: 44, p90Basic: 54, overtimeShare: 9.9 },
    { job: 'Care workers', medianBasic: 37.9, p90Basic: 52, overtimeShare: 5.0 },
    { job: 'Healthcare assistants', medianBasic: 37.5, p90Basic: 44, overtimeShare: 3.2 },
    { job: 'Warehouse operatives', medianBasic: 39.5, p90Basic: 43.4, overtimeShare: 4.9 },
  ] satisfies HoursRow[],

  gap: [
    { job: 'Warehouse operatives', hourly: 14.44, weeklyHours: 40, extraHoursToMedian: 16.1 },
    { job: 'Care workers', hourly: 13.97, weeklyHours: 40.1, extraHoursToMedian: 14.7 },
    { job: 'Healthcare assistants', hourly: 15.42, weeklyHours: 37.5, extraHoursToMedian: 13.4 },
    { job: 'Security guards', hourly: 15.32, weeklyHours: 41.3, extraHoursToMedian: 8.3, highlight: true },
    { job: 'HGV drivers', hourly: 17.17, weeklyHours: 47.8, extraHoursToMedian: -2.3 },
  ] satisfies GapRow[],
}

// Figures from black-tax-analysis: output/link.csv, link-by-income.csv,
// sent-by-pension-band.csv and countries.csv. The survey figures are quoted from each survey's own page or coverage.
export const blackTax = {
  meta: {
    slug: 'black-tax',
    lane: 'sports',
    home: 'life',
    title: 'Black tax: who looks after your parents?',
    dek: 'Some people pay for older people through a payslip. Others pay when the phone rings. I checked whether pensions explain who sends money to family.',
    date: '2026-12-31',
    repo: 'https://github.com/gmanthenoxus/black-tax-analysis',
  } satisfies Analysis,

  countries: 104,

  // Typical (median) share of adults who sent money, by how many older people get a pension
  sentFewPensions: 29.5, // under 25%, 36 countries
  sentMostPensions: 21.7, // 75% or more, 44 countries

  // The link inside three equal groups by income, poorest first (output/link-by-income.csv)
  linkByIncome: [0, 0.32, 0.17],

  surveys: [
    { place: 'Nigeria', share: 63, asked: 'of people with an income pay black tax, always or sometimes', by: 'PiggyVest, August 2025' },
    { place: 'Kenya', share: 46, asked: 'of workers support both children and adults, mostly parents', by: 'Old Mutual, late 2025' },
    { place: 'South Africa', share: 43, asked: 'of workers support children plus parents or other older relatives', by: 'Old Mutual, April 2026' },
    { place: 'UK', share: 16, asked: 'of adults help older relatives with money', by: 'Canada Life, November 2026' },
  ],

  sources: [
    {
      name: 'ILO: share of people over pension age who receive a pension (SDG indicator 1.3.1)',
      url: 'https://ilostat.ilo.org/topics/social-protection/',
      note: 'Pensions, newest year for each country. CC BY 4.0.',
    },
    {
      name: 'World Bank: Global Findex Database 2025',
      url: 'https://www.worldbank.org/en/publication/globalfindex',
      note: 'Who sent money to family or friends. CC BY 4.0.',
    },
    {
      name: 'World Bank: GDP per person, adjusted for prices',
      url: 'https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.KD',
      note: 'How rich each country is. CC BY 4.0.',
    },
    { name: 'PiggyVest Savings Report 2025', url: 'https://piggyvest.com/reports/2025', note: 'The Nigeria figure.' },
    {
      name: 'The Star: Old Mutual Financial Wellness Monitor, Kenya',
      url: 'https://www.the-star.co.ke/business/kenya/2026-03-26-high-dependency-ratio-eroding-employed-kenyans-income-study',
      note: 'The Kenya figure.',
    },
    {
      name: 'Old Mutual Savings and Investment Monitor 2026 (PDF, page 12)',
      url: 'https://www.oldmutual.co.za/v3/assets/blt0554f48052bb4620/bltaec7c27a25e6eb8e/6a6b4e01a6d3fae50e267d3e/OMSIM_2026_Report.pdf',
      note: 'The South Africa figure.',
    },
    {
      name: 'The Intermediary: Canada Life on supporting older relatives',
      url: 'https://theintermediary.co.uk/2026/11/nine-million-uk-adults-financially-support-older-relatives-canada-life-finds/',
      note: 'The UK figure.',
    },
    {
      name: 'GOV.UK: National Insurance',
      url: 'https://www.gov.uk/national-insurance',
      note: 'What it counts towards, and the rates.',
    },
    {
      name: 'My code and data steps: black-tax-analysis on GitHub',
      url: 'https://github.com/gmanthenoxus/black-tax-analysis',
      note: 'Download, compare, check.',
    },
  ] satisfies Source[],
}

export const gta6 = {
  meta: {
    slug: 'gta-6',
    lane: 'games',
    title: 'How long do you work to play GTA 6?',
    dek: 'Same console, same game, two minimum wages. I worked out what a PS5 and GTA 6 cost in hours of work in the UK and in Nigeria.',
    date: '2026-12-31',
    repo: 'https://github.com/gmanthenoxus/gta-6-analysis',
    // Moses, 31 Dec 2026: not his pick, so it waits here.
    parked: true,
  } satisfies Analysis,

  sources: [
    {
      name: 'GOV.UK: National Living Wage, April 2026',
      url: 'https://www.gov.uk/government/news/national-living-wage-increases-to-1271-per-hour',
      note: 'UK minimum wage now, £12.71 an hour.',
    },
    {
      name: 'GOV.UK: Minimum wage rates for previous years',
      url: 'https://www.gov.uk/national-minimum-wage-rates/previous-rates',
      note: 'UK minimum wage in 2020.',
    },
    {
      name: 'The Will: Nigeria keeps the ₦70,000 minimum wage until June 2027',
      url: 'https://thewillnews.com/minimum-wage-fg-rejects-nlcs-fresh-review-demand-insists-%E2%82%A670000-stays-until-june-2027/',
      note: 'Nigeria minimum wage now.',
    },
    {
      name: 'Intelpoint: Nigerian minimum wage over time',
      url: 'https://intelpoint.co/blogs/nigerian-minimum-wage-trend',
      note: 'Nigeria minimum wage in 2020.',
    },
    {
      name: 'Sony: PS5 prices from April 2026',
      url: 'https://blog.playstation.com/2026/03/27/new-price-changes-for-ps5-ps5-pro-and-playstation-portal-remote-player/',
      note: 'UK and US console prices now.',
    },
    {
      name: 'Sony: PS5 launch prices, September 2020',
      url: 'https://www.sie.com/corporate/release/2020/200917.html',
      note: 'US console price at launch.',
    },
    {
      name: 'TheSixthAxis: PS5 UK launch price',
      url: 'https://www.thesixthaxis.com/2020/09/16/ps5-price-playstation-5-cost-preorder-games-4k-digital/',
      note: 'UK console price at launch.',
    },
    {
      name: 'PlayStation UK: Grand Theft Auto VI',
      url: 'https://www.playstation.com/en-gb/games/grand-theft-auto-vi/',
      note: 'Game price, £69.99.',
    },
    {
      name: 'PlayStation US: Grand Theft Auto VI',
      url: 'https://www.playstation.com/en-us/games/grand-theft-auto-vi/',
      note: 'Game price, $79.99.',
    },
    {
      name: 'Jumia Nigeria: PS5 Slim listings',
      url: 'https://www.jumia.com.ng/playstation-5-slim-ps5-slim-console-sony-mpg10463906.html',
      note: 'Shop price in Nigeria.',
    },
    {
      name: 'Kara: setting up a gaming station in Nigeria, July 2026',
      url: 'https://blog.kara.com.ng/how-to-set-up-a-gaming-station-in-nigeria-in-2026-equipment-list-costs-and-where-to-buy/',
      note: 'Grey-market console prices and game centre prices.',
    },
    {
      name: 'Nairametrics: naira closes at ₦1,396.50, 24 December 2026',
      url: 'https://nairametrics.com/2026/12/25/naira-records-strongest-christmas-eve-appreciation-in-three-years-closes-at-n1396-50/',
      note: 'Exchange rate now.',
    },
    {
      name: 'World Bank: official exchange rate, Nigeria',
      url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=NG',
      note: 'Exchange rate in 2020.',
    },
    {
      name: 'My sums and data notes: gta-6-analysis on GitHub',
      url: 'https://github.com/gmanthenoxus/gta-6-analysis',
      note: 'Every input, both scripts, every output.',
    },
  ] satisfies Source[],

  // data/inputs.csv
  inputs: {
    ukWageHour: 12.71, // GBP
    ngWageMonth: 70000, // NGN
    ps5Ng: 1099000, // NGN
    gameUs: 79.99, // USD
    fx: 1396.5, // NGN per USD
    centreHigh: 600, // NGN an hour
  },

  // output/film-facts.csv and output/report-facts.csv
  uk: { total: 639.98, hours: 50.35, days: 6.29, gameHours: 5.51, console2020Hours: 51.6, console2026Hours: 44.85 },
  ng: {
    total: 1210706.03,
    gameNaira: 111706.03,
    months: 17.3,
    hours: 2997.94,
    gameMonths: 1.6,
    consoleMonths: 15.7,
    monthsGreyMarket: 12.31,
    monthsUsPrice: 14.56,
    console2020Months: 5.98,
    console2026Months: 12.97,
    wageUsd2020: 83.61,
    wageUsd2026: 50.13,
    centreHours: 2017.84,
    centreYears: 19.4,
  },
  us: { total: 729.98 },
}

export const isekaiSeasons = {
  meta: {
    slug: 'isekai-seasons',
    lane: 'anime',
    title: 'Will your isekai get a second season?',
    dek: '35 years of TV anime, counted to see if isekai get left hanging more than everything else.',
    date: '2026-12-31',
    repo: 'https://github.com/gmanthenoxus/isekai-seasons-analysis',
  } satisfies Analysis,

  // The figures live in data/isekaiSeasons.ts, which the analysis repo writes.
  sources: [
    {
      name: 'anime-offline-database, final release, July 2026',
      url: 'https://github.com/manami-project/anime-offline-database',
      note: 'Every show, its dates, score, tags and related shows. Open Database License.',
    },
    {
      name: 'Wikipedia: Isekai',
      url: 'https://en.wikipedia.org/wiki/Isekai',
      note: "What counts as isekai. Each show's own page was the second check on its season dates.",
    },
    {
      name: 'Anime News Network: The state of isekai anime',
      url: 'https://www.animenewsnetwork.com/feature/2025-01-22/the-state-of-isekai-anime/.219776',
      note: 'How many isekai get made each year, if you want that side of it.',
    },
    {
      name: 'The list, code and data steps: isekai-seasons-analysis on GitHub',
      url: 'https://github.com/gmanthenoxus/isekai-seasons-analysis',
      note: 'Every show, every yes and no, every script.',
    },
  ] satisfies Source[],
}

export const drivingCentres = {
  meta: {
    slug: 'driving-test-centres',
    lane: 'sneakers',
    home: 'life',
    title: 'Is it the driving test centre, or the people who use it?',
    dek: 'Some centres pass far more people than others. I checked how much of that is down to who turns up.',
    date: '2026-12-31',
    repo: 'https://github.com/gmanthenoxus/driving-test-centres-analysis',
  } satisfies Analysis,

  // The figures live in data/drivingCentres.ts, which the analysis repo writes.
  sources: [
    {
      name: 'DVSA: car driving test data by test centre, to March 2026',
      url: 'https://www.gov.uk/government/statistical-data-sets/car-driving-test-data-by-test-centre',
      note: 'Every test and pass by centre, age, sex and first attempt. Tables DRT122A, C, D and F. Open Government Licence v3.0.',
    },
    {
      name: 'The code and data steps: driving-test-centres-analysis on GitHub',
      url: 'https://github.com/gmanthenoxus/driving-test-centres-analysis',
      note: 'Every centre, every script, every check.',
    },
  ] satisfies Source[],
}

// Newest first: Writing and the analysis index list them in this order.
const written: Analysis[] = [drivingCentres.meta, isekaiSeasons.meta, blackTax.meta, gta6.meta, shiftPay.meta]

/** What the site lists. Parked reports are left out. */
export const analyses = written.filter((a) => !a.parked)

export const analysisBySlug = (slug: string) => analyses.find((a) => a.slug === slug)
