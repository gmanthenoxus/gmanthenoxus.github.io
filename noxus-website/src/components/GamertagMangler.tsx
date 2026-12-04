import { useMemo, useState } from 'react'
import './GamertagMangler.css'
import { mangle } from '../lib/mangle'

// The games lane's interaction. Moses' own name story turned into a tool.
//
// Deliberately does NOT check availability anywhere: that needs a server, and this site
// does not have one. Saying so on the page is better than a checker that lies.

export function GamertagMangler() {
  const [word, setWord] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const results = useMemo(() => mangle(word), [word])
  const tooShort = word.trim().length > 0 && results.length === 0

  async function copy(handle: string) {
    try {
      await navigator.clipboard.writeText(handle)
      setCopied(handle)
      window.setTimeout(() => setCopied(null), 1600)
    } catch {
      // Clipboard can be refused by permissions or an insecure context. Say nothing
      // rather than firing an error at someone who just wanted a name.
    }
  }

  return (
    <div className="mangler" data-lane="games">
      <div className="mangler__head">
        <h3>Make a handle</h3>
        <p>
          Noxus came from "noxious". Too long, and it means something bad, so I cut it
          down. Put a word in and see what falls out.
        </p>
      </div>

      <label className="mangler__field">
        <span className="mono">Your word</span>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="noxious"
          maxLength={20}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="mangler-hint"
        />
      </label>

      <p id="mangler-hint" className="mono mangler__hint">
        Letters only. Nothing is saved or sent.
      </p>

      {tooShort && <p className="mangler__empty">Give it at least two letters.</p>}

      {results.length > 0 && (
        <ul className="mangler__list">
          {results.map((r) => (
            <li key={r.handle}>
              <button
                type="button"
                className="mangler__item"
                onClick={() => copy(r.handle)}
                title="Copy"
              >
                <span className="mangler__handle">{r.handle}</span>
                <span className="mangler__rule">{r.rule}</span>
                <span className="mono mangler__copy" aria-live="polite">
                  {copied === r.handle ? 'Copied' : 'Copy'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {results.length > 0 && (
        <p className="mono mangler__foot">
          Not checked against any platform. That would need a server, and this site does
          not have one.
        </p>
      )}
    </div>
  )
}
