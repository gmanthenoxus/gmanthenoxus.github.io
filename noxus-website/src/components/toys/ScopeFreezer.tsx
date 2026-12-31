import { useCallback, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import './Toys.css'
import { CARD_URL, CardImage } from './CardImage'
import { drawScopeCard } from '../../cards/scopeCard'
import { add, drop, MAX_FEATURE, MAX_FEATURES, MAX_NAME, tidy, type Feature } from '../../lib/freeze'

type Step = 'list' | 'cut' | 'frozen'

export function ScopeFreezer() {
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [features, setFeatures] = useState<Feature[]>([])
  const [parked, setParked] = useState<Feature[]>([])
  const [step, setStep] = useState<Step>('list')
  const [date, setDate] = useState('')

  const project = tidy(name)
  const kept = features[0]

  const draw = useCallback(
    () =>
      drawScopeCard({ project, kept: kept?.text ?? '', parked: parked.map((p) => p.text), date, url: CARD_URL }),
    [project, kept, parked, date],
  )

  function submit(e: FormEvent) {
    e.preventDefault()
    setFeatures(add(features, text))
    setText('')
  }

  function giveUp(f: Feature) {
    setFeatures(drop(features, f.id))
    setParked([...parked, f])
  }

  function undo() {
    const last = parked[parked.length - 1]
    setParked(parked.slice(0, -1))
    setFeatures([...features, last].sort((a, b) => a.id - b.id))
  }

  const restart = () => {
    setName('')
    setFeatures([])
    setParked([])
    setStep('list')
  }

  const parkedList = parked.length > 0 && (
    <>
      <h4>Parked</h4>
      <ul className="toy__parked">
        {parked.map((p) => (
          <li key={p.id}>{p.text}</li>
        ))}
      </ul>
    </>
  )

  if (step === 'frozen') {
    return (
      <div className="toy" data-lane="tech">
        <h3 tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
          Now go and build it
        </h3>
        <div className="toy__split">
          <div>
            <p className="toy__say">
              {project} does one thing: {kept.text}
            </p>
            {parkedList}
            <div className="toy__acts">
              <button type="button" className="btn" onClick={restart}>
                Freeze another
              </button>
            </div>
          </div>
          <CardImage
            draw={draw}
            label={`Scope card: ${project} does one thing, ${kept.text}. ${parked.length} parked.`}
            file={`${project} scope`}
          />
        </div>
      </div>
    )
  }

  if (step === 'cut') {
    const one = features.length === 1
    return (
      <div className="toy" data-lane="tech">
        <h3 tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
          {one ? 'That one ships' : 'Now lose all but one'}
        </h3>
        <p role="status">{one ? 'Everything else is parked, not gone.' : `${features.length - 1} to go.`}</p>
        <ul className="toy__cut">
          {features.map((f) => (
            <li key={f.id}>
              <span>{f.text}</span>
              {!one && (
                <button type="button" onClick={() => giveUp(f)} aria-label={`Give up ${f.text}`}>
                  <X size={20} strokeWidth={2.6} aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
        {parkedList}
        <div className="toy__acts">
          <button
            type="button"
            className="btn"
            disabled={!one}
            onClick={() => {
              setDate(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))
              setStep('frozen')
            }}
          >
            Freeze it
          </button>
          <button type="button" className="btn" onClick={() => (parked.length > 0 ? undo() : setStep('list'))}>
            {parked.length > 0 ? 'Undo' : 'Back'}
          </button>
        </div>
      </div>
    )
  }

  const full = features.length >= MAX_FEATURES
  return (
    <div className="toy" data-lane="tech">
      <h3>Freeze your idea</h3>
      <p>List everything you want it to do. Then you lose all but one.</p>
      <label className="toy__field">
        <span className="mono">What are you building?</span>
        <input type="text" value={name} maxLength={MAX_NAME} autoComplete="off" onChange={(e) => setName(e.target.value)} />
      </label>
      <form onSubmit={submit}>
        <label className="toy__field">
          <span className="mono">Something it should do</span>
          <input
            type="text"
            value={text}
            maxLength={MAX_FEATURE}
            autoComplete="off"
            disabled={full}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <button type="submit" className="btn" disabled={full || !tidy(text)}>
          {full ? 'Twelve is plenty' : 'Add'}
        </button>
      </form>
      {features.length > 0 && (
        <ul className="toy__cut">
          {features.map((f) => (
            <li key={f.id}>
              <span>{f.text}</span>
              <button
                type="button"
                onClick={() => setFeatures(features.filter((x) => x.id !== f.id))}
                aria-label={`Remove ${f.text}`}
              >
                <X size={20} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="toy__acts">
        <button type="button" className="btn" disabled={!project || features.length < 3} onClick={() => setStep('cut')}>
          Start cutting
        </button>
      </div>
      {features.length < 3 && <p className="toy__hint">Name it and add at least three.</p>}
    </div>
  )
}
