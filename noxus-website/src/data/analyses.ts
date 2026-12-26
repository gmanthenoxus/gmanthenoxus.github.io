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
  lane: LaneSlug
  title: string
  dek: string
  date: string // ISO
  repo: string
}

export const shiftPay = {
  meta: {
    slug: 'shift-pay',
    lane: 'tech',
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

// Figures from black-tax-analysis: output/link.csv, sent-by-pension-band.csv and
// countries.csv. The survey figures are quoted from each survey's own page or coverage.
export const blackTax = {
  meta: {
    slug: 'black-tax',
    lane: 'tech',
    title: 'Black tax: who looks after your parents?',
    dek: 'Some people pay for older people through a payslip. Others pay when the phone rings. I checked whether pensions explain who sends money to family.',
    date: '2026-12-26',
    repo: 'https://github.com/gmanthenoxus/black-tax-analysis',
  } satisfies Analysis,

  countries: 104,

  nigeria: { pension: 19.6, sent: 42.0 },
  namibia: { pension: 100, sent: 40.1 },

  // Typical (median) share of adults who sent money, by how many older people get a pension
  bands: [
    { label: 'Under 25%', countries: 36, sent: 29.5, low: 3.3, high: 55.2 },
    { label: '25 to 49%', countries: 12, sent: 18.9, low: 10.5, high: 54.4 },
    { label: '50 to 74%', countries: 12, sent: 16.4, low: 5.0, high: 26.2 },
    { label: '75% or more', countries: 44, sent: 21.7, low: 7.3, high: 41.3 },
  ],

  places: [
    { label: 'Sub-Saharan Africa', sub: 'few pensions', countries: 23, sent: 35.7, highlight: true },
    { label: 'Sub-Saharan Africa', sub: 'most get one', countries: 6, sent: 34.9, highlight: true },
    { label: 'Everywhere else', sub: 'few pensions', countries: 13, sent: 15.9 },
    { label: 'Everywhere else', sub: 'most get one', countries: 38, sent: 20.0 },
  ],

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

export const analyses: Analysis[] = [blackTax.meta, shiftPay.meta]

export const analysisBySlug = (slug: string) => analyses.find((a) => a.slug === slug)
