import ProjectImage from './ProjectImage'
import type { Project } from '../data/projects'
import '../styles/projects.css'

export default function CaseStudy({ project }: { project: Project }) {
  const titleId = `case-${project.id}-title`

  return (
    <section id={`case-${project.id}`} className="case reveal" aria-labelledby={titleId}>
      <a className="text-link case__back" href="#projects">
        ← Back to projects
      </a>

      <div className="case__head">
        <div>
          <h2 id={titleId} className="title-xl">
            {project.name}
          </h2>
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
        </div>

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
      </div>

      <dl className="case__facts">
        {project.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
