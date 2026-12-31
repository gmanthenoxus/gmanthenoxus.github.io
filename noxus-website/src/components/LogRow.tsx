import { useId, useState } from 'react'
import './LogRow.css'
import type { Project } from '../data/projects'
import { Badge, Stamp } from '../ui/primitives'
import { ChevronDown } from '../ui/Icon'

// A build-log entry. Expand is one of the three motion moves in the system.
//
// The stalled variant REQUIRES a "what I learned" block: the type makes `learned`
// optional because shipped entries do not have one, so this component enforces it at
// runtime instead. A stalled thing without a lesson is just a gap, and quietly deleting
// failures is how a build log turns into a brochure.

export function LogRow({ project, defaultOpen = false }: { project: Project; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const bodyId = useId()

  if (project.status === 'stalled' && !project.learned) {
    throw new Error(
      `Build log: "${project.name}" is stalled but has no "learned" block. ` +
        'Stalled entries must carry their lesson (SITE-PLAN.md, build log section).',
    )
  }

  return (
    <article className={`raised log-row ${open ? 'is-open' : ''}`}>
      <h3 className="log-row__headwrap">
        <button
          type="button"
          className="log-row__head"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((v) => !v)}
        >
          <Badge status={project.status} />
          <span className="log-row__name">{project.name}</span>
          <Stamp date={project.lastUpdated} />
          <span className="log-row__caret">
            <ChevronDown size={18} strokeWidth={3} aria-hidden="true" />
          </span>
        </button>
      </h3>

      <div className="log-row__body" id={bodyId} hidden={!open}>
        <p className="log-row__problem">{project.problem}</p>
        {project.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}

        {project.learned && (
          <div className="log-row__learned">
            <b className="mono">What I learned</b>
            {project.learned}
          </div>
        )}

        {project.liveUrl && (
          <p style={{ marginTop: '14px' }}>
            <a className="btn btn--play" href={`#/builds/${project.slug}`}>
              Try it here
            </a>{' '}
            <a className="btn" href={project.liveUrl}>
              Open {project.name}
            </a>
          </p>
        )}
      </div>
    </article>
  )
}
