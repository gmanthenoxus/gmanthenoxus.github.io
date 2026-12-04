import './LaneWall.css'
import { lanes } from '../data/lanes'
import { LaneMark } from '../ui/Icon'

// The personality core, and the site's main navigation in disguise.
//
// Each tile carries a TRUE one-line status. A lane with nothing built says so on the
// tile rather than borrowing another lane's language: the seven are not equally
// developed and pretending otherwise is the exact dishonesty the last site died of.

export function LaneWall() {
  return (
    <ul className="wall lane-wall">
      {lanes.map((lane) => (
        <li
          key={lane.slug}
          className={`raised raised--tile lane-tile ${lane.featured ? 'lane-tile--wide' : ''}`}
          data-lane={lane.slug}
        >
          <a href={`#/lanes/${lane.slug}`} className="lane-tile__link">
            <LaneMark lane={lane.slug} />
            <span className="lane-tile__foot">
              <span className="lane-tile__name">{lane.name}</span>
              <span className="mono lane-tile__status">{lane.status}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
