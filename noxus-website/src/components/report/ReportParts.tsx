// The parts every report shares, in the order docs/REPORT-STANDARD.md lists them. A
// report file supplies its own words, charts and interactions, and uses these for the
// frame, so two reports can't drift apart on the header, the sources or the method.

import './Report.css'
import '../../pages/PostPage.css'
import type { ReactNode } from 'react'
import type { Analysis, Source } from '../../data/analyses'
import { Stamp, Tagline } from '../../ui/primitives'
import { GoesWith } from '../GoesWith'

/** Header plus reading column. `dataNote` is the short "whose data, from when" line.
    `wide` lets a report with its own picture use the full page: findings sit beside their
    charts on a big screen. Reports without one keep the single column. */
export function ReportLayout({
  meta,
  dataNote,
  wide = false,
  children,
}: {
  meta: Analysis
  dataNote: string
  wide?: boolean
  children: ReactNode
}) {
  return (
    <div data-lane={meta.lane}>
      <header className="post-head" data-lane={meta.lane}>
        <div className="wrap">
          <Tagline>Analysis</Tagline>
          <h1>{meta.title}</h1>
          <p className="post-head__dek">{meta.dek}</p>
          <div className="post-head__meta">
            <Stamp date={meta.date} />
            <span className="mono">{dataNote}</span>
          </div>
        </div>
      </header>

      <div className="wrap">
        <article className={`report-body ${wide ? 'report-body--wide' : ''}`}>{children}</article>
        <GoesWith href={`#/analysis/${meta.slug}`} />
      </div>
    </div>
  )
}

export function Finding({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="finding">
      <span className="finding__num">Finding {n}</span>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function SoWhat({ children }: { children: ReactNode }) {
  return (
    <div className="sowhat">
      <b>So what</b>
      {children}
    </div>
  )
}

export function ReportCta({ repo }: { repo: string }) {
  return (
    <div className="report-cta">
      <a className="btn btn--primary" href="https://www.linkedin.com/in/mosesgana01/" target="_blank" rel="noreferrer">
        Tell me on LinkedIn
      </a>
      <a className="btn" href={repo} target="_blank" rel="noreferrer">
        See the code
      </a>
    </div>
  )
}

/** `steps` finishes "Every step is on GitHub, from ...": what the repo actually covers. */
export function Sources({ sources, repo, steps }: { sources: Source[]; repo: string; steps: string }) {
  return (
    <section className="sources">
      <h2>Sources</h2>
      <ul>
        {sources.map((s) => (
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
        <a href={`${repo}#reproduce-it`} target="_blank" rel="noreferrer">
          GitHub
        </a>
        , {steps}.
      </p>
    </section>
  )
}

/** Children are the `<li>` items. */
export function Method({ children }: { children: ReactNode }) {
  return (
    <details className="method">
      <summary>How I worked this out</summary>
      <ul>{children}</ul>
    </details>
  )
}
