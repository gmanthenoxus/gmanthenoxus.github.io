import './LaneNowBlock.css'
import type { LaneNow } from '../data/lanes'
import { Stamp } from '../ui/primitives'

// A snapshot of where Moses is in one lane. Sits under the lane statement, above the
// builds, because "what is he into right now" is what people actually read on a page
// about someone's interests.
//
// Two rules keep this from turning into the thing that killed the last site:
//   1. No targets with numbers. Snapshots only. "Chasing: dunk a basketball" is fine,
//      "Goal: 50 anime this year" with a bar under it is a scoreboard.
//   2. It carries a visible date and warns when stale, same as the home Now block.

const STALE_AFTER_DAYS = 42

export function LaneNowBlock({ now, lane }: { now: LaneNow; lane: string }) {
  const ageDays = Math.floor(
    (Date.now() - new Date(now.updated).getTime()) / 86_400_000,
  )
  if (ageDays > STALE_AFTER_DAYS) {
    console.warn(
      `Lane "${lane}" Right now block is ${ageDays} days old. Update data/lanes.ts or ` +
        'drop the block: a stale snapshot is worse than no snapshot.',
    )
  }

  return (
    <div className="lane-now raised" data-lane={lane}>
      <div className="lane-now__head">
        <span className="mono">Right now</span>
        <Stamp date={now.updated} />
      </div>
      <dl className="lane-now__list">
        {now.items.map((item) => (
          <div key={item.label} className="lane-now__row">
            <dt className="mono">{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
