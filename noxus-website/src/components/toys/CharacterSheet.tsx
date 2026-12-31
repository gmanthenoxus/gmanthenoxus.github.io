import { useCallback, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import './Toys.css'
import { CARD_URL, CardImage, landed } from './CardImage'
import { Figure } from './Figure'
import { drawCharacterSheet } from '../../cards/characterSheetCard'
import { QUESTIONS, ROLE_LINES, sheet, type Role } from '../../lib/sheet'

// Whose shadow stands behind each question. All six turn up, so it never hints at the answer.
const SHADOWS: Role[] = ['Protagonist', 'Rival', 'Party member', 'Arc villain', 'Mentor', 'Background']

export function CharacterSheet() {
  const [answers, setAnswers] = useState<number[]>([])
  const at = answers.length
  const result = useMemo(() => (at === QUESTIONS.length ? sheet(answers) : null), [answers, at])

  const draw = useCallback(
    () =>
      drawCharacterSheet({
        archetype: result?.name ?? '',
        role: result?.role ?? 'Background',
        beats: result?.beats ?? [],
        url: CARD_URL,
      }),
    [result],
  )

  // Each new question takes the focus, so a keyboard or screen reader carries on from it.
  const focus = (el: HTMLElement | null) => el?.focus({ preventScroll: true })

  if (result) {
    return (
      <div className="toy" data-lane="anime">
        <div className="toy__result">
          <CardImage
            draw={draw}
            label={`Character card: ${result.name}, ${result.role}. ${result.beats.join(', ')}.`}
            file={result.name}
          />
          <div>
            <h3 tabIndex={-1} ref={landed}>
              {result.name}
            </h3>
            <p className="toy__say">{result.contradiction}</p>
            <p>{ROLE_LINES[result.role]}</p>
            <p>
              {result.read} {result.sting}
            </p>
            <div className="toy__panel">
              <p className="mono">Watch this</p>
              <h4>{result.watch}</h4>
              <p>{result.why}</p>
            </div>
            <div className="toy__acts">
              <button type="button" className="btn" onClick={() => setAnswers([])}>
                Do it again
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const { q, options } = QUESTIONS[at]
  return (
    <div className="toy" data-lane="anime">
      <h3>Who are you in the anime?</h3>
      <div className="toy__bar">
        <button
          type="button"
          className="toy__back"
          aria-label="Back"
          disabled={at === 0}
          onClick={() => setAnswers(answers.slice(0, -1))}
        >
          <ArrowLeft size={22} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <span className="toy__pips" aria-hidden="true">
          {QUESTIONS.map((x, i) => (
            <i key={x.q} className={i <= at ? 'is-on' : ''} />
          ))}
        </span>
        <span className="mono">
          {at + 1} of {QUESTIONS.length}
        </span>
      </div>
      <div className="toy__quiz">
        <div className="toy__scene">
          <h4 key={at} className="toy__bubble" tabIndex={-1} ref={at > 0 ? focus : undefined}>
            {q}
          </h4>
          <Figure role={SHADOWS[at % SHADOWS.length]} />
        </div>
        <div key={at} className="toy__options">
          {options.map((o, i) => (
            <button key={o.text} type="button" onClick={() => setAnswers([...answers, i])}>
              {o.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
