import type { Thing } from '../data/links'

// One look for every link to something on the site: what it is, its name, what you get.

export function ThingList({ things }: { things: Thing[] }) {
  return (
    <ul className="things">
      {things.map((t) => (
        <li key={t.href}>
          <a className="raised thing" href={t.href} data-lane={t.lane}>
            <span className="mono thing__kind">{t.kind}</span>
            <b>{t.title}</b>
            <span className="thing__line">{t.line}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
