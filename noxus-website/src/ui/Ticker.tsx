import './Ticker.css'

// The first sign the site is alive rather than a static CV. Carries short factual
// strings ONLY, never marketing lines, and every string must stay true for months
// rather than weeks (SITE-PLAN.md section 2).
//
// Under prefers-reduced-motion the animation duration goes to 0s via the token, so the
// strip becomes static text. It still reads, because it never depended on movement.

export function Ticker({ items, lane = 'sports' }: { items: string[]; lane?: string }) {
  if (items.length === 0) return null

  // The list is rendered twice so the -50% translate loops seamlessly. aria-hidden on
  // the duplicate stops a screen reader announcing everything twice.
  return (
    <div className="ticker" data-lane={lane}>
      <div className="ticker__track">
        <TickerRun items={items} />
        <TickerRun items={items} duplicate />
      </div>
    </div>
  )
}

function TickerRun({ items, duplicate }: { items: string[]; duplicate?: boolean }) {
  return (
    <div className="ticker__run" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="ticker__item">
          {item}
          <span className="ticker__sep">/</span>
        </span>
      ))}
    </div>
  )
}
