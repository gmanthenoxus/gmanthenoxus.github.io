// Report charts. Hand-rolled SVG, no chart library: the site has three dependencies and
// a chart lib would outweigh the rest of the bundle. Three shapes cover the reports:
//
// RangeChart: one row per item, a line from a low value to a high value, plus an
//   optional reference line (the minimum wage, a 37.5-hour week).
// BarChart:   one signed bar per item from zero, with an optional error bar.
// LineChart:  a running total over time, one line per group.
//
// All follow the same rules: the chart is a poster in the report's colour, every mark is a
// solid block with an ink outline, and only the highlighted row takes the accent. Bars
// grow from their start the first time the chart is on screen. Hovering, focusing or
// tapping a row shows its exact numbers, and a "See the numbers" table sits under each
// chart so nothing depends on colour, movement or hover alone.

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// The SVG is drawn at the real width of its container, not scaled from a fixed
// viewBox. Scaling a 720px drawing down to a phone shrank 14px labels to about 7px;
// drawing at true size keeps every label at the size it was designed at.
const BAR_H = 34
const PAD_TOP = 40
const PAD_BOTTOM = 34

interface Dims {
  w: number
  labelW: number
  plotR: number
  rowH: number
  /** how far below the row's middle the bar sits */
  drop: number
  /** on a phone the label sits above its bar, so the bars get the full width */
  stacked: boolean
}

export function useDims(): [React.RefObject<HTMLDivElement>, Dims] {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(720)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setW(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const stacked = w < 480
  return [
    ref,
    stacked
      ? { w, labelW: 18, plotR: w - 78, rowH: 72, drop: 12, stacked }
      : { w, labelW: 178, plotR: w - 84, rowH: 56, drop: 0, stacked },
  ]
}

/** True once the chart has been on screen, and it stays true. Browsers without
    IntersectionObserver start at true: the numbers always show. */
function useSeen(ref: React.RefObject<HTMLElement>) {
  const [seen, setSeen] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, seen])
  return seen
}

/** Rows follow each other 40ms apart. Five rows are done in under half a second. */
const turn = (i: number) => ({ '--turn': `${i * 40}ms` }) as CSSProperties

export interface Axis {
  min: number
  max: number
  ticks: number[]
  format: (n: number) => string
}

export const scale = (axis: Axis, d: Dims) => (v: number) =>
  d.labelW + ((v - axis.min) / (axis.max - axis.min)) * (d.plotR - d.labelW)

export function Frame({
  rows,
  axis,
  dims,
  frameRef,
  caption,
  children,
  table,
  note,
}: {
  rows: number
  axis: Axis
  dims: Dims
  frameRef: React.RefObject<HTMLDivElement>
  caption: string
  children: ReactNode
  table: ReactNode
  /** how to read the bars, when it isn't just "longer is more" */
  note?: string
}) {
  const h = PAD_TOP + rows * dims.rowH + PAD_BOTTOM
  const x = scale(axis, dims)
  const seen = useSeen(frameRef)
  // Drop every other tick until the labels stop touching.
  let ticks = axis.ticks
  while (ticks.length > 2 && x(ticks[1]) - x(ticks[0]) < 56) ticks = ticks.filter((_, i) => i % 2 === 0)
  return (
    <figure className={`rchart ${seen ? 'is-seen' : ''}`}>
      <div className="rchart__poster">
        <div ref={frameRef}>
          <svg width={dims.w} height={h} viewBox={`0 0 ${dims.w} ${h}`} role="group" aria-label={caption}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={x(t)} x2={x(t)} y1={PAD_TOP - 8} y2={h - PAD_BOTTOM} className="rchart__grid" />
                <text x={x(t)} y={h - PAD_BOTTOM + 22} className="rchart__tick" textAnchor="middle">
                  {axis.format(t)}
                </text>
              </g>
            ))}
            {children}
          </svg>
        </div>
        {note && <figcaption className="rchart__note">{note}</figcaption>}
      </div>
      <details className="rchart__table">
        <summary className="mono">See the numbers</summary>
        {table}
      </details>
    </figure>
  )
}

export function RowLabel({ dims, y, sub, children }: { dims: Dims; y: number; sub?: string; children: ReactNode }) {
  return dims.stacked ? (
    <text x={dims.labelW} y={y - 14} className="rchart__label">
      {children}
      {sub && <tspan className="rchart__sub">, {sub}</tspan>}
    </text>
  ) : (
    <text x={dims.labelW - 12} y={sub ? y - 3 : y + 5} textAnchor="end" className="rchart__label">
      {children}
      {sub && (
        <tspan x={dims.labelW - 12} dy={17} className="rchart__sub">
          {sub}
        </tspan>
      )}
    </text>
  )
}

export function Tip({ x, y, text, width }: { x: number; y: number; text: string; width: number }) {
  const w = Math.min(width - 8, Math.max(120, text.length * 7.6 + 22))
  const left = Math.min(Math.max(x - w / 2, 4), width - w - 4)
  return (
    <g className="rchart__tip" pointerEvents="none" aria-hidden="true">
      <rect x={left} y={y - 50} width={w} height={30} rx={6} />
      <text x={left + w / 2} y={y - 30} textAnchor="middle">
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
  /** `floor` shades everything below the line: nobody can be paid less than it. */
  reference?: { value: number; label: string; floor?: boolean }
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
  const h = PAD_TOP + rows.length * dims.rowH + PAD_BOTTOM
  const hatch = useId()
  return (
    <Frame
      rows={rows.length}
      axis={axis}
      dims={dims}
      frameRef={ref}
      caption={caption}
      note={`Each bar runs from "${fromLabel.toLowerCase()}" to "${toLabel.toLowerCase()}".`}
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
          {reference.floor && (
            <>
              <pattern id={hatch} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" x2="0" y1="0" y2="9" className="rchart__hatch" />
              </pattern>
              <rect
                x={x(axis.min)}
                y={PAD_TOP - 8}
                width={x(reference.value) - x(axis.min)}
                height={rows.length * dims.rowH + 8}
                fill={`url(#${hatch})`}
              />
            </>
          )}
          <line
            x1={x(reference.value)}
            x2={x(reference.value)}
            y1={PAD_TOP - 14}
            y2={h - PAD_BOTTOM}
            className="rchart__ref"
          />
          <text
            x={Math.min(x(reference.value) - 1, dims.w - reference.label.length * 8.2)}
            y={PAD_TOP - 20}
            className="rchart__reflabel"
          >
            {reference.label}
          </text>
        </g>
      )}
      {rows.map((r, i) => {
        const y = PAD_TOP + i * dims.rowH + dims.rowH / 2
        const cls = r.highlight ? 'is-hi' : ''
        return (
          <g
            key={r.label}
            className={`rchart__row ${cls} ${hover === i ? 'is-hover' : ''}`}
            style={turn(i)}
            tabIndex={0}
            role="img"
            aria-label={`${r.label}. ${r.tip}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <rect x={0} y={y - dims.rowH / 2} width={dims.w} height={dims.rowH} className="rchart__hit" />
            <RowLabel dims={dims} y={y}>
              {r.label}
            </RowLabel>
            <rect
              x={x(r.from)}
              y={y + dims.drop - BAR_H / 2}
              width={x(r.to) - x(r.from)}
              height={BAR_H}
              rx={5}
              className="rchart__bar"
            />
            <text x={x(r.to) + 10} y={y + dims.drop + 6} className="rchart__value">
              {valueFormat(r.to)}
            </text>
          </g>
        )
      })}
      {hover !== null && (
        <Tip
          x={x(rows[hover].to)}
          y={PAD_TOP + hover * dims.rowH + dims.rowH / 2}
          text={rows[hover].tip}
          width={dims.w}
        />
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
  /** the likely range around the value, drawn as an error bar */
  range?: [number, number]
  /** A second fact under the label, for rows that need two to tell apart. */
  sub?: string
}

const fullLabel = (r: BarRow) => (r.sub ? `${r.label}, ${r.sub}` : r.label)

export function BarChart({
  rows,
  axis,
  caption,
  valueLabel,
  valueFormat,
  rowLabel = 'Job',
  note,
}: {
  rows: BarRow[]
  axis: Axis
  caption: string
  valueLabel: string
  valueFormat: (n: number) => string
  /** Heading for the first column of the numbers table: what each row is. */
  rowLabel?: string
  note?: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const [ref, dims] = useDims()
  const x = scale(axis, dims)
  const ranged = rows.some((r) => r.range)
  return (
    <Frame
      note={note}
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
              {ranged && <th>Likely range</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={fullLabel(r)}>
                <td>{fullLabel(r)}</td>
                <td>{valueFormat(r.value)}</td>
                {ranged && <td>{r.range && `${valueFormat(r.range[0])} to ${valueFormat(r.range[1])}`}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      <line x1={x(0)} x2={x(0)} y1={PAD_TOP - 8} y2={PAD_TOP + rows.length * dims.rowH} className="rchart__zero" />
      {rows.map((r, i) => {
        const y = PAD_TOP + i * dims.rowH + dims.rowH / 2
        const x0 = x(Math.min(0, r.value))
        const w = Math.abs(x(r.value) - x(0))
        return (
          <g
            key={fullLabel(r)}
            className={`rchart__row ${r.highlight ? 'is-hi' : ''} ${hover === i ? 'is-hover' : ''}`}
            style={turn(i)}
            tabIndex={0}
            role="img"
            aria-label={`${fullLabel(r)}. ${r.tip}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <rect x={0} y={y - dims.rowH / 2} width={dims.w} height={dims.rowH} className="rchart__hit" />
            <RowLabel dims={dims} y={y} sub={r.sub}>
              {r.label}
            </RowLabel>
            <rect
              x={x0}
              y={y + dims.drop - BAR_H / 2}
              width={w}
              height={BAR_H}
              rx={Math.min(5, w / 2)}
              className={`rchart__bar ${r.value < 0 ? 'is-below' : ''}`}
            />
            {r.range &&
              ['rchart__range rchart__range--edge', 'rchart__range'].map((c) => (
                <path
                  key={c}
                  className={c}
                  d={`M${x(r.range![0])} ${y + dims.drop}H${x(r.range![1])}M${x(r.range![0])} ${y + dims.drop - 8}v16M${x(r.range![1])} ${y + dims.drop - 8}v16`}
                />
              ))}
            <text x={Math.max(x(r.range?.[1] ?? r.value), x(0)) + 10} y={y + dims.drop + 6} className="rchart__value">
              {r.note ?? valueFormat(r.value)}
            </text>
          </g>
        )
      })}
      {hover !== null && (
        <Tip
          x={x(Math.max(rows[hover].value, 0))}
          y={PAD_TOP + hover * dims.rowH + dims.rowH / 2}
          text={rows[hover].tip}
          width={dims.w}
        />
      )}
    </Frame>
  )
}

export interface LineSeries {
  label: string
  /** one value per point on the x axis */
  values: number[]
  highlight?: boolean
}

/** A running total over time: one line per group, named at its right-hand end. */
export function LineChart({
  series,
  points,
  xTitle,
  yTicks,
  format,
  caption,
}: {
  series: LineSeries[]
  /** the label under each point; an empty one draws no label */
  points: { name: string; tick: string }[]
  xTitle: string
  yTicks: number[]
  format: (n: number) => string
  caption: string
}) {
  const [at, setAt] = useState<number | null>(null)
  const [ref, dims] = useDims()
  const seen = useSeen(ref)
  const small = dims.w < 480
  const left = 46
  const right = dims.w - (small ? 86 : 120)
  const h = 320
  const top = 24
  const base = h - 54
  const yMax = yTicks[yTicks.length - 1]
  const px = (i: number) => left + (i / (points.length - 1)) * (right - left)
  const py = (v: number) => base - (v / yMax) * (base - top)
  const step = (right - left) / (points.length - 1)
  return (
    <figure className={`rchart ${seen ? 'is-seen' : ''}`}>
      <div className="rchart__poster">
        <div ref={ref}>
          <svg width={dims.w} height={h} viewBox={`0 0 ${dims.w} ${h}`} role="img" aria-label={caption}>
            {yTicks.map((v) => (
              <g key={v}>
                <line x1={left} x2={right} y1={py(v)} y2={py(v)} className={v === 0 ? 'rchart__zero' : 'rchart__grid'} />
                <text x={left - 8} y={py(v) + 4} textAnchor="end" className="rchart__tick">
                  {format(v)}
                </text>
              </g>
            ))}
            {points.map((p, i) => (
              <text key={p.name} x={px(i)} y={base + 20} textAnchor="middle" className="rchart__tick">
                {p.tick}
              </text>
            ))}
            <text x={(left + right) / 2} y={h - 8} textAnchor="middle" className="rchart__tick">
              {xTitle}
            </text>
            {series.map((s) => (
              <g key={s.label} className={`rchart__series ${s.highlight ? 'is-hi' : ''}`}>
                <polyline points={s.values.map((v, i) => `${px(i)},${py(v)}`).join(' ')} className="rchart__lineedge" />
                <polyline points={s.values.map((v, i) => `${px(i)},${py(v)}`).join(' ')} className="rchart__line" />
                <text x={right + 10} y={py(s.values[s.values.length - 1]) - 2} className="rchart__value">
                  {format(s.values[s.values.length - 1])}
                </text>
                <text x={right + 10} y={py(s.values[s.values.length - 1]) + 15} className="rchart__tick">
                  {s.label}
                </text>
              </g>
            ))}
            {at !== null && (
              <g pointerEvents="none">
                <line x1={px(at)} x2={px(at)} y1={top} y2={base} className="rchart__ref" />
                {series.map((s) => (
                  <circle key={s.label} cx={px(at)} cy={py(s.values[at])} r={6} className="rchart__dot" />
                ))}
                <Tip
                  x={px(at)}
                  y={top + 46}
                  width={dims.w}
                  text={`${points[at].name}: ${series.map((s) => `${s.label} ${format(s.values[at])}`).join(', ')}`}
                />
              </g>
            )}
            {points.map((p, i) => (
              <rect
                key={p.name}
                x={px(i) - step / 2}
                y={top}
                width={step}
                height={base - top}
                className="rchart__hit"
                onMouseEnter={() => setAt(i)}
                onMouseLeave={() => setAt(null)}
                onClick={() => setAt(i)}
              />
            ))}
          </svg>
        </div>
      </div>
      <details className="rchart__table">
        <summary className="mono">See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th>{xTitle}</th>
              {series.map((s) => (
                <th key={s.label}>{s.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {points.map((p, i) => (
              <tr key={p.name}>
                <td>{p.name}</td>
                {series.map((s) => (
                  <td key={s.label}>{format(s.values[i])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
