// Report charts. Hand-rolled SVG, no chart library: the site has three dependencies and
// a chart lib would outweigh the rest of the bundle. Two shapes cover the reports:
//
// RangeChart: one row per item, a line from a low value to a high value, plus an
//   optional reference line (the minimum wage, a 37.5-hour week).
// BarChart:   one signed bar per item from zero.
//
// Both follow the same rules: the highlighted item takes the lane colour, everything
// else is stalled grey, every mark has an ink outline (Titan's physical rule), hovering
// or focusing a row shows its exact numbers, and a "See the numbers" table sits under
// each chart so nothing depends on colour or hover alone.

import { useEffect, useRef, useState, type ReactNode } from 'react'

// The SVG is drawn at the real width of its container, not scaled from a fixed
// viewBox. Scaling a 720px drawing down to a phone shrank 14px labels to about 7px;
// drawing at true size keeps every label at the size it was designed at.
const ROW_H = 46
const PAD_TOP = 34
const PAD_BOTTOM = 34

interface Dims {
  w: number
  labelW: number
  plotR: number
}

export function useDims(): [React.RefObject<HTMLElement>, Dims] {
  const ref = useRef<HTMLElement>(null)
  const [w, setW] = useState(720)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setW(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const labelW = w < 480 ? 128 : 190
  return [ref, { w, labelW, plotR: w - (w < 480 ? 58 : 70) }]
}

interface Axis {
  min: number
  max: number
  ticks: number[]
  format: (n: number) => string
}

const scale = (axis: Axis, d: Dims) => (v: number) =>
  d.labelW + ((v - axis.min) / (axis.max - axis.min)) * (d.plotR - d.labelW)

function Frame({
  rows,
  axis,
  dims,
  frameRef,
  caption,
  children,
  table,
}: {
  rows: number
  axis: Axis
  dims: Dims
  frameRef: React.RefObject<HTMLElement>
  caption: string
  children: ReactNode
  table: ReactNode
}) {
  const h = PAD_TOP + rows * ROW_H + PAD_BOTTOM
  const x = scale(axis, dims)
  return (
    <figure className="rchart" ref={frameRef}>
      <svg width={dims.w} height={h} viewBox={`0 0 ${dims.w} ${h}`} role="img" aria-label={caption}>
        {axis.ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={PAD_TOP - 8} y2={h - PAD_BOTTOM} className="rchart__grid" />
            <text x={x(t)} y={h - PAD_BOTTOM + 22} className="rchart__tick" textAnchor="middle">
              {axis.format(t)}
            </text>
          </g>
        ))}
        {children}
      </svg>
      <details className="rchart__table">
        <summary className="mono">See the numbers</summary>
        {table}
      </details>
    </figure>
  )
}

function Tip({ x, y, text, width }: { x: number; y: number; text: string; width: number }) {
  const w = Math.min(width - 8, Math.max(120, text.length * 7.4 + 20))
  const left = Math.min(Math.max(x - w / 2, 4), width - w - 4)
  return (
    <g className="rchart__tip" pointerEvents="none">
      <rect x={left} y={y - 40} width={w} height={28} rx={6} />
      <text x={left + w / 2} y={y - 21} textAnchor="middle">
        {text}
      </text>
    </g>
  )
}

export interface RangeRow {
  label: string
  from: number
  to: number
  highlight?: boolean
  tip: string
}

export function RangeChart({
  rows,
  axis,
  reference,
  caption,
  fromLabel,
  toLabel,
  valueFormat,
  rowLabel = 'Job',
}: {
  rows: RangeRow[]
  axis: Axis
  reference?: { value: number; label: string }
  caption: string
  fromLabel: string
  toLabel: string
  valueFormat: (n: number) => string
  /** Heading for the first column of the numbers table: what each row is. */
  rowLabel?: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const [ref, dims] = useDims()
  const x = scale(axis, dims)
  const h = PAD_TOP + rows.length * ROW_H + PAD_BOTTOM
  return (
    <Frame
      rows={rows.length}
      axis={axis}
      dims={dims}
      frameRef={ref}
      caption={caption}
      table={
        <table>
          <thead>
            <tr>
              <th>{rowLabel}</th>
              <th>{fromLabel}</th>
              <th>{toLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <td>{r.label}</td>
                <td>{valueFormat(r.from)}</td>
                <td>{valueFormat(r.to)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      {reference && (
        <g>
          <line
            x1={x(reference.value)}
            x2={x(reference.value)}
            y1={PAD_TOP - 14}
            y2={h - PAD_BOTTOM}
            className="rchart__ref"
          />
          <text x={x(reference.value) + 6} y={PAD_TOP - 16} className="rchart__reflabel">
            {reference.label}
          </text>
        </g>
      )}
      {rows.map((r, i) => {
        const y = PAD_TOP + i * ROW_H + ROW_H / 2
        const cls = r.highlight ? 'is-hi' : ''
        return (
          <g
            key={r.label}
            className={`rchart__row ${cls} ${hover === i ? 'is-hover' : ''}`}
            tabIndex={0}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <rect x={0} y={y - ROW_H / 2} width={dims.w} height={ROW_H} className="rchart__hit" />
            <text x={dims.labelW - 12} y={y + 5} textAnchor="end" className="rchart__label">
              {r.label}
            </text>
            <line x1={x(r.from)} x2={x(r.to)} y1={y} y2={y} className="rchart__stem" />
            <circle cx={x(r.from)} cy={y} r={7} className="rchart__from" />
            <circle cx={x(r.to)} cy={y} r={8} className="rchart__to" />
            <text x={x(r.to) + 14} y={y + 5} className="rchart__value">
              {valueFormat(r.to)}
            </text>
          </g>
        )
      })}
      {hover !== null && (
        <Tip x={x(rows[hover].to)} y={PAD_TOP + hover * ROW_H + ROW_H / 2} text={rows[hover].tip} width={dims.w} />
      )}
    </Frame>
  )
}

export interface BarRow {
  label: string
  value: number
  highlight?: boolean
  tip: string
  note?: string
  /** Second line under the label, for rows that need two facts to tell apart. */
  sub?: string
}

export function BarChart({
  rows,
  axis,
  caption,
  valueLabel,
  valueFormat,
  rowLabel = 'Job',
}: {
  rows: BarRow[]
  axis: Axis
  caption: string
  valueLabel: string
  valueFormat: (n: number) => string
  /** Heading for the first column of the numbers table: what each row is. */
  rowLabel?: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const [ref, dims] = useDims()
  const x = scale(axis, dims)
  return (
    <Frame
      rows={rows.length}
      axis={axis}
      dims={dims}
      frameRef={ref}
      caption={caption}
      table={
        <table>
          <thead>
            <tr>
              <th>{rowLabel}</th>
              <th>{valueLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.label}${r.sub ?? ''}`}>
                <td>{r.sub ? `${r.label}, ${r.sub}` : r.label}</td>
                <td>{valueFormat(r.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      <line x1={x(0)} x2={x(0)} y1={PAD_TOP - 8} y2={PAD_TOP + rows.length * ROW_H} className="rchart__zero" />
      {rows.map((r, i) => {
        const y = PAD_TOP + i * ROW_H + ROW_H / 2
        const x0 = x(Math.min(0, r.value))
        const w = Math.abs(x(r.value) - x(0))
        return (
          <g
            key={`${r.label}${r.sub ?? ''}`}
            className={`rchart__row ${r.highlight ? 'is-hi' : ''} ${hover === i ? 'is-hover' : ''}`}
            tabIndex={0}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <rect x={0} y={y - ROW_H / 2} width={dims.w} height={ROW_H} className="rchart__hit" />
            <text x={dims.labelW - 12} y={r.sub ? y - 3 : y + 5} textAnchor="end" className="rchart__label">
              {r.label}
            </text>
            {r.sub && (
              <text x={dims.labelW - 12} y={y + 13} textAnchor="end" className="rchart__sub">
                {r.sub}
              </text>
            )}
            <rect x={x0} y={y - 13} width={w} height={26} rx={4} className="rchart__bar" />
            <text x={Math.max(x(r.value), x(0)) + 10} y={y + 5} className="rchart__value">
              {r.note ?? valueFormat(r.value)}
            </text>
          </g>
        )
      })}
      {hover !== null && (
        <Tip x={x(Math.max(rows[hover].value, 0))} y={PAD_TOP + hover * ROW_H + ROW_H / 2} text={rows[hover].tip} width={dims.w} />
      )}
    </Frame>
  )
}
