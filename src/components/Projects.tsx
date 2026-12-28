import ProjectImage from './ProjectImage'
import { ArrowIcon } from './Icons'
import { projects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects reveal" aria-labelledby="projects-title">
      <div className="projects__intro">
        <h2 id="projects-title" className="title-xl">
          Selected
          <br />
          Work.
        </h2>
        <p className="projects__lede">A collection of ideas, creativity and code.</p>
        <a className="text-link" href={`#case-${projects[0].id}`}>
          Read the case studies
          <ArrowIcon />
        </a>
      </div>

      <ul className="projects__grid">
        {projects.map((project) => (
          <li key={project.id}>
            <a className="project-card" href={`#case-${project.id}`}>
              <ProjectImage
                className="project-card__img"
                src={project.screens[0]?.src}
                alt={project.screens[0]?.alt ?? project.name}
                label={`${project.name} screenshot`}
              />
              <span className="project-card__name">{project.name}</span>
              <span className="project-card__meta">{project.meta}</span>
              <span className="project-card__cta">
                View case study
                <ArrowIcon />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <span className="deco projects__lav" aria-hidden="true" />
      <span className="deco projects__rose" aria-hidden="true" />
    </section>
  )
}
