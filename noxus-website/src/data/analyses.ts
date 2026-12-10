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

export const analyses: Analysis[] = [shiftPay.meta]

export const analysisBySlug = (slug: string) => analyses.find((a) => a.slug === slug)
