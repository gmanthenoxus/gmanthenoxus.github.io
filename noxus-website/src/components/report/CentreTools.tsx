// What about you: look up one test centre. Play with it: swap the crowds of two centres.
// "Expected" is what a centre would get if its mix of ages, sexes and first attempts passed
// at the national rate for each group. Swapping keeps what is left over at the centre and
// brings in the other crowd's expected rate.

import { useState } from 'react'
import { centres } from '../../data/drivingCentres'
import './SwapCrowds.css'

const regions = [...new Set(centres.map((c) => c.region))].sort()
const find = (name: string) => centres.find((c) => c.name === name)!

function Pick({ label, value, onPick }: { label: string; value: string; onPick: (v: string) => void }) {
  return (
    <label className="centre__pick">
      <span>{label}</span>
      <select value={value} onChange={(e) => onPick(e.target.value)}>
        {regions.map((r) => (
          <optgroup key={r} label={r}>
            {centres
              .filter((c) => c.region === r)
              .map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}

export function YourCentre() {
  const [name, setName] = useState('Paisley')
  const c = find(name)
  const gap = Math.round(Math.abs(c.left))
  const near = Math.abs(c.left) <= c.margin || gap === 0
  return (
    <section className="play raised centre">
      <span className="play__tag mono">What about you</span>
      <h3 className="play__title">Look up your test centre</h3>
      <Pick label="Test centre" value={name} onPick={setName} />
      <div className="you__out" role="status">
        <div>
          <span className="mono">Passed</span>
          <b>{Math.round(c.rate)}%</b>
        </div>
        <div>
          <span className="mono">Expected from its people</span>
          <b>{Math.round(c.expected)}%</b>
        </div>
        <div>
          <span className="mono">Passed, age 17</span>
          <b>{c.at17 === null ? 'Not published' : `${Math.round(c.at17)}%`}</b>
        </div>
      </div>
      <p className="centre__say">
        {near
          ? 'About what you’d expect from the people who test there.'
          : `${gap} ${gap === 1 ? 'point' : 'points'} ${c.left > 0 ? 'above' : 'below'} what you’d expect from the people who test there.`}
      </p>
    </section>
  )
}

export function SwapTwo() {
  const [a, setA] = useState('Wolverhampton')
  const [b, setB] = useState('Melton Mowbray')
  const [ca, cb] = [find(a), find(b)]
  const after = (home: typeof ca, crowd: typeof ca) => Math.round(crowd.expected + home.left)
  return (
    <section className="play raised sandbox">
      <span className="play__tag mono">Play with it</span>
      <h3 className="play__title">Swap the crowds</h3>
      <p className="play__lede">Pick two centres. Everyone from one takes their test at the other.</p>
      <div className="sandbox__grid">
        <div className="centre__picks">
          <Pick label="First centre" value={a} onPick={setA} />
          <Pick label="Second centre" value={b} onPick={setB} />
        </div>
        <div className="sandbox__result" role="status">
          <div className="swap__out">
            {[
              [ca, cb],
              [cb, ca],
            ].map(([home, crowd], i) => (
              <div key={i}>
                <b>{home.name}</b>
                <span className="sandbox__big">
                  {Math.round(home.rate)}% to {after(home, crowd)}%
                </span>
              </div>
            ))}
          </div>
          <p>
            They were {Math.abs(Math.round(ca.rate) - Math.round(cb.rate))} points apart. Now it's{' '}
            {Math.abs(after(ca, cb) - after(cb, ca))}.
          </p>
        </div>
      </div>
    </section>
  )
}
