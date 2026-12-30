import { useId, useState } from 'react'
import ProjectImage from './ProjectImage'
import { ArrowIcon } from './Icons'
import type { Project } from '../data/projects'

/** One project card. Its full details open in place, inside the card. */
export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()
  const toggle = () => setOpen((value) => !value)

  return (
    <article className={`project-card${open ? ' is-open' : ''}`}>
      <div className="project-card__media" onClick={toggle}>
        <ProjectImage
          className="project-card__img"
          src={project.screens[0]?.src}
          alt={project.screens[0]?.alt ?? project.name}
          label={`${project.name} screenshot`}
        />
      </div>

      <button
        type="button"
        className="project-card__toggle"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={toggle}
      >
        <span className="project-card__name">{project.name}</span>
        <span className="project-card__meta">{project.meta}</span>
        <span className="project-card__cta">
          {open ? 'Hide details' : 'View details'}
          <ArrowIcon />
        </span>
      </button>

      <div id={detailsId} className="project-card__details" hidden={!open}>
        {project.tagline && <p className="case__tagline">{project.tagline}</p>}
        <p className="case__summary">{project.summary}</p>

        {project.tech.length > 0 && (
          <ul className="chips" aria-label="Tech stack">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="case__media">
          {project.screens.map((screen, index) => (
            <ProjectImage
              key={screen.src}
              className="case__img"
              src={screen.src}
              alt={screen.alt}
              label={`${project.name} screen ${index + 1}`}
            />
          ))}
        </div>

        <dl className="case__facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
