import { projects } from '../data/projects'
import { ProjectEntry } from './ProjectEntry'

// Athlee always first/featured: sort by featured flag rather than trusting
// array order, so a data edit can't silently demote it (SCOPE feature 3).
export function BuildLog() {
  const ordered = [...projects].sort(
    (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
  )
  return (
    <section className="section" aria-labelledby="buildlog-title">
      <p className="section-label">Build log</p>
      <h2 id="buildlog-title">What I'm building, honestly</h2>
      <p>
        Work in progress, shown as it actually is. Unshipped is allowed here.
        Stalled is allowed here. Pretending is not.
      </p>
      {ordered.map((project) => (
        <ProjectEntry key={project.slug} project={project} />
      ))}
    </section>
  )
}
