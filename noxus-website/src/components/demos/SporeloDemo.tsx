import { useState } from 'react'
import './Demos.css'
import { baskets, FIRST_TO, total, winner, type Play, type Team } from '../../lib/score'

const NAMES = ['Bibs', 'Shirts'] as const
const TEAMS: Team[] = [0, 1]

export function SporeloDemo() {
  const [plays, setPlays] = useState<Play[]>([])
  const [ended, setEnded] = useState(false)

  const won = winner(plays)
  const over = ended || won !== null
  const score = [total(plays, 0), total(plays, 1)]
  const last = plays[plays.length - 1]
  const lead = score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1

  return (
    <div className="demo demo--sp" role="group" aria-label="Try a small Sporelo">
      <div>
        <h2>Score the game</h2>
        <p className="demo__lede">First to {FIRST_TO}, win by 2. Tap the points as they go in.</p>
      </div>
      <div>
        <div className="sp__board">
          {TEAMS.map((t) => (
            <div key={t} className={`sp__team ${over && lead === t ? 'is-win' : ''}`}>
              <b>{NAMES[t]}</b>
              {/* Keyed on the play count so the number lands again on every basket. */}
              <span key={last?.team === t ? plays.length : 'still'} className={`sp__num ${last?.team === t && !over ? 'is-hit' : ''}`}>
                {score[t]}
              </span>
              <div className="sp__pts">
                {([1, 2] as const).map((points) => (
                  <button
                    key={points}
                    type="button"
                    className="is-main"
                    disabled={over}
                    aria-label={`${NAMES[t]} plus ${points}`}
                    onClick={() => setPlays([...plays, { team: t, points }])}
                  >
                    +{points}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div role="status">
          {over ? (
            <div className="sp__report">
              <b>
                {lead === null
                  ? `Level at ${score[0]}`
                  : `${NAMES[lead]} win ${Math.max(...score)} to ${Math.min(...score)}`}
              </b>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Baskets</th>
                    <th scope="col">1s</th>
                    <th scope="col">2s</th>
                  </tr>
                </thead>
                <tbody>
                  {TEAMS.map((t) => (
                    <tr key={t}>
                      <td>{NAMES[t]}</td>
                      <td>{baskets(plays, t, 1)}</td>
                      <td>{baskets(plays, t, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ul className="sp__log">
              {plays
                .slice(-3)
                .reverse()
                .map((p, i) => (
                  <li key={plays.length - i}>
                    {NAMES[p.team]} +{p.points}
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div className="sp__acts">
          {over ? (
            <button
              type="button"
              className="is-main"
              onClick={() => {
                setPlays([])
                setEnded(false)
              }}
            >
              New game
            </button>
          ) : (
            <>
              <button type="button" disabled={plays.length === 0} onClick={() => setPlays(plays.slice(0, -1))}>
                Undo
              </button>
              <button type="button" disabled={plays.length === 0} onClick={() => setEnded(true)}>
                End the game
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
