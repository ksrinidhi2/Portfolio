import ProjectImage from './ProjectImage'
import type { Project } from '../data/projects'
import '../styles/projects.css'

/** A full page for one project, opened from its card on the Projects section. */
export default function ProjectPage({ project }: { project: Project | undefined }) {
  if (!project) {
    return (
      <section className="case-page">
        <a className="text-link" href="#projects">
          ← Back to projects
        </a>
        <h1 className="title-xl">Project not found.</h1>
      </section>
    )
  }

  return (
    <section className="case-page" aria-labelledby="case-title">
      <a className="text-link" href="#projects">
        ← Back to projects
      </a>

      <div className="case__head">
        <div>
          <h1 id="case-title" className="title-xl">
            {project.name}
          </h1>
          {project.tagline && <p className="case__tagline">{project.tagline}</p>}
          <p className="case__summary">{project.summary}</p>
          {(project.liveUrl || project.repoUrl) && (
            <div className="case__links">
              {project.liveUrl && (
                <a className="case__link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo
                  <span className="visually-hidden"> (opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              )}
              {project.repoUrl && (
                <a className="case__link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  GitHub repo
                  <span className="visually-hidden"> (opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              )}
            </div>
          )}
          {project.tech.length > 0 && (
            <ul className="chips" aria-label="Tech stack">
              {project.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          )}
        <dl className="case__facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        </div>

        <div className={`case__media case__media--${project.layout ?? 'row'}`}>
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

    </section>
  )
}
