// Play with it: describe a show, see how often the ones like it came back. It counts real
// shows from the past, so it always says how many it is counting.

import './Seasons.css'
import { useState } from 'react'
import { similar } from '../../data/isekaiSeasons'

const ANY = 'Any'
const scores = ['under 6.5', '6.5 to 7', '7 to 7.5', '7.5 to 8', '8 or more']
const years = ['1990 to 1999', '2000 to 2009', '2010 to 2018', '2019 to 2023']
const kinds = ['Isekai', 'Not isekai']

function Pick({ name, options, value, onPick }: { name: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <fieldset className="you__places">
      <legend>{name}</legend>
      {[ANY, ...options].map((o) => (
        <label key={o}>
          <input type="radio" name={`similar-${name}`} checked={value === o} onChange={() => onPick(o)} />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  )
}

export function SimilarShows() {
  const [kind, setKind] = useState('Isekai')
  const [score, setScore] = useState(ANY)
  const [when, setWhen] = useState(ANY)
  const like = similar.filter(
    (s) =>
      (kind === ANY || s.isekai === (kind === 'Isekai')) &&
      (score === ANY || s.score === score) &&
      (when === ANY || s.years === when),
  )
  const shows = like.reduce((n, s) => n + s.shows, 0)
  const back = like.reduce((n, s) => n + s.returned, 0)

  return (
    <section className="play raised sandbox">
      <span className="play__tag mono">Play with it</span>
      <h3 className="play__title">Build a show, check its odds</h3>
      <p className="play__lede">Pick a type, a fan score and when it started. You get every real show that fits, up to spring 2023.</p>
      <div className="sandbox__grid">
        <div className="similar__picks">
          <Pick name="Type" options={kinds} value={kind} onPick={setKind} />
          <Pick name="Fan score" options={scores} value={score} onPick={setScore} />
          <Pick name="Started" options={years} value={when} onPick={setWhen} />
        </div>
        <div className="sandbox__result" role="status">
          <span className="mono">Came back within three years</span>
          <b className="sandbox__big">
            {back} of {shows}
          </b>
          <div className="sandbox__meter" aria-hidden="true">
            <span style={{ width: `${shows ? (back / shows) * 100 : 0}%` }} />
          </div>
          <p>
            {shows === 0
              ? 'No show fits that. Change one.'
              : shows < 20
                ? 'Too few shows to call it odds.'
                : `About ${Math.round((back / shows) * 100)} in 100.`}
          </p>
        </div>
      </div>
    </section>
  )
}
