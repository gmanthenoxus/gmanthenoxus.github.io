import { useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import './Toys.css'
import {
  CONDITIONS,
  costPerWear,
  CURRENCIES,
  money,
  problem,
  ranked,
  unworn,
  USES,
  type Currency,
  type Pair,
} from '../../lib/wear'

const MAX = 20

export function CostPerWear() {
  const [currency, setCurrency] = useState<Currency>('GBP')
  const [pairs, setPairs] = useState<Pair[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [months, setMonths] = useState('')
  const [use, setUse] = useState<Pair['use']>('daily')
  const [condition, setCondition] = useState<Pair['condition']>('worn')
  const [error, setError] = useState<string | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    const paid = Number(price)
    const age = Number(months)
    const wrong = problem(paid, age)
    setError(wrong)
    if (wrong) return
    const id = Math.max(0, ...pairs.map((p) => p.id)) + 1
    setPairs([...pairs, { id, name: name.trim() || `Pair ${id}`, price: paid, months: age, use, condition }])
    setName('')
    setPrice('')
    setMonths('')
  }

  const table = ranked(pairs)
  const best = table[0]
  const priciest = pairs.reduce<Pair | undefined>((m, p) => (!m || p.price > m.price ? p : m), undefined)
  const sitting = unworn(pairs)

  return (
    <div className="toy" data-lane="sneakers">
      <h3>What does a wear cost you?</h3>
      <p>Add your pairs and see which ones earned their price.</p>
      <div className="toy__split">
        <form onSubmit={submit} noValidate>
          <label className="toy__field">
            <span className="mono">Pair</span>
            <input type="text" value={name} maxLength={30} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          </label>
          <div className="toy__two">
            <label className="toy__field">
              <span className="mono">What you paid</span>
              <input type="number" inputMode="decimal" min="1" step="any" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
            <label className="toy__field">
              <span className="mono">Currency</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
                {Object.entries(CURRENCIES).map(([code, sign]) => (
                  <option key={code} value={code}>
                    {sign} {code}
                  </option>
                ))}
              </select>
            </label>
            <label className="toy__field">
              <span className="mono">Months owned</span>
              <input type="number" inputMode="numeric" min="1" value={months} onChange={(e) => setMonths(e.target.value)} />
            </label>
            <label className="toy__field">
              <span className="mono">Shape they're in</span>
              <select value={condition} onChange={(e) => setCondition(e.target.value as Pair['condition'])}>
                {CONDITIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="toy__field">
            <span className="mono">When you wear them</span>
            <select value={use} onChange={(e) => setUse(e.target.value as Pair['use'])}>
              {USES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn" disabled={pairs.length >= MAX}>
            Add the pair
          </button>
          {error && <p role="alert">{error}</p>}
        </form>

        <div className="toy__panel">
          {best ? (
            <>
              <ol className="toy__rank">
                {table.map((p) => (
                  <li key={p.id}>
                    <span>{p.name}</span>
                    <b>{money(costPerWear(p), currency)}</b>
                    <button type="button" onClick={() => setPairs(pairs.filter((x) => x.id !== p.id))} aria-label={`Remove ${p.name}`}>
                      <X size={18} strokeWidth={2.6} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ol>
              <div role="status">
                {pairs.length > 1 && (
                  <p className="toy__say">
                    {best === priciest
                      ? `Your priciest pair is your cheapest to wear: ${best.name}.`
                      : `Cheapest to wear: ${best.name}.`}
                  </p>
                )}
                {sitting > 0 && <p>{money(sitting, currency)} of it is sitting there like new.</p>}
              </div>
              <p className="toy__hint">
                Wears are a guess from age, use and shape, made the same way for every pair. Trust the order more than the
                price.
              </p>
            </>
          ) : (
            <p>Your pairs land here, best value at the top.</p>
          )}
        </div>
      </div>
    </div>
  )
}
