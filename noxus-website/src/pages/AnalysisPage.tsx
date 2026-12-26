import { BlackTaxReport } from './reports/BlackTaxReport'
import { Gta6Report } from './reports/Gta6Report'
import { ShiftPayReport } from './reports/ShiftPayReport'

// Picks a report by slug. Each report is its own file in ./reports, built from the
// shared parts in components/report. Adding one takes three things: its data in
// data/analyses.ts, its file in ./reports, and a line here.

const reports = new Map<string, () => JSX.Element>([
  ['black-tax', BlackTaxReport],
  ['gta-6', Gta6Report],
  ['shift-pay', ShiftPayReport],
])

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
