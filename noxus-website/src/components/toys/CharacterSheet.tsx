import { useCallback, useMemo, useState } from 'react'
import './Toys.css'
import { CARD_URL, CardImage } from './CardImage'
import { drawCharacterSheet } from '../../cards/characterSheetCard'
import { QUESTIONS, ROLE_LINES, sheet } from '../../lib/sheet'

export function CharacterSheet() {
  const [answers, setAnswers] = useState<number[]>([])
  const at = answers.length
  const result = useMemo(() => (at === QUESTIONS.length ? sheet(answers) : null), [answers, at])

  const draw = useCallback(
    () =>
      drawCharacterSheet({
        archetype: result?.name ?? '',
        role: result?.role ?? '',
        contradiction: result?.contradiction ?? '',
        tropes: result?.cells ?? [],
        url: CARD_URL,
      }),
    [result],
  )

  // Each new question takes the focus, so a keyboard or screen reader carries on from it.
  const focus = (el: HTMLElement | null) => el?.focus({ preventScroll: true })

  if (result) {
    return (
      <div className="toy" data-lane="anime">
        <h3 tabIndex={-1} ref={focus}>
          {result.name}
        </h3>
        <div className="toy__split">
          <div>
            <p className="toy__say">{result.contradiction}</p>
            <p>{ROLE_LINES[result.role]}</p>
            <p>{result.read}</p>
            <p>{result.sting}</p>
            <h4>Watch {result.watch}</h4>
            <p>{result.why}</p>
            <div className="toy__acts">
              <button type="button" className="btn" onClick={() => setAnswers([])}>
                Do it again
              </button>
            </div>
          </div>
          <CardImage draw={draw} label={`Character sheet: ${result.name}, ${result.role}`} file={result.name} />
        </div>
      </div>
    )
  }

  const { q, options } = QUESTIONS[at]
  return (
    <div className="toy" data-lane="anime">
      <h3>Who are you in the anime?</h3>
      <p className="mono toy__step">
        {at + 1} of {QUESTIONS.length}
      </p>
      <div key={at} className="toy__q">
        <h4 tabIndex={-1} ref={at > 0 ? focus : undefined}>
          {q}
        </h4>
        <div className="toy__options">
          {options.map((o, i) => (
            <button key={o.text} type="button" onClick={() => setAnswers([...answers, i])}>
              {o.text}
            </button>
          ))}
        </div>
      </div>
      {/* Always there, so the buttons don't shift under a thumb between questions. */}
      <div className="toy__acts">
        <button type="button" className="btn" disabled={at === 0} onClick={() => setAnswers(answers.slice(0, -1))}>
          Back
        </button>
      </div>
    </div>
  )
}
