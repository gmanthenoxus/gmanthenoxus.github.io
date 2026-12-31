import { BlackTaxReport } from './reports/BlackTaxReport'
import { DrivingCentresReport } from './reports/DrivingCentresReport'
import { Gta6Report } from './reports/Gta6Report'
import { IsekaiSeasonsReport } from './reports/IsekaiSeasonsReport'
import { ShiftPayReport } from './reports/ShiftPayReport'

// Picks a report by slug. Each report is its own file in ./reports, built from the
// shared parts in components/report. Adding one takes three things: its data in
// data/analyses.ts, its file in ./reports, and a line here.

const reports = new Map<string, () => JSX.Element>([
  ['driving-test-centres', DrivingCentresReport],
  ['isekai-seasons', IsekaiSeasonsReport],
  ['black-tax', BlackTaxReport],
  ['shift-pay', ShiftPayReport],
])

// Parked reports open while developing and are left out of the published site.
if (import.meta.env.DEV) reports.set('gta-6', Gta6Report)

export function AnalysisPage({ slug }: { slug: string }) {
  const Report = reports.get(slug)
  if (!Report) {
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

  return <Report />
}
