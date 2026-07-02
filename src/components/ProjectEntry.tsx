import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/projects'
import { StatusPill } from './StatusPill'
import { Stamp } from './Stamp'
import './ProjectEntry.css'

// Scroll reveal is scoped to build-log entries only (ARCHITECTURE motion
// rule); the CSS side no-ops under prefers-reduced-motion.
function useReveal() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

export function ProjectEntry({ project }: { project: Project }) {
  const { ref, visible } = useReveal()
  return (
    <article
      ref={ref}
      className={`project-entry reveal${visible ? ' is-visible' : ''}${
        project.featured ? ' project-entry--featured' : ''
      }`}
    >
      <div className="project-entry__head">
        <h3>{project.name}</h3>
        <StatusPill status={project.status} />
      </div>
      <p className="project-entry__problem">{project.problem}</p>
      {project.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {project.learned && (
        <div className="project-entry__learned">
          <h4>What I learned</h4>
          <p>{project.learned}</p>
        </div>
      )}
      <Stamp date={project.lastUpdated} />
    </article>
  )
}
