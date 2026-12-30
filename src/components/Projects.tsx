import ProjectCard from './ProjectCard'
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
      </div>

      <ul className="projects__grid">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className="reveal projects__item"
            style={{ transitionDelay: `${index * 0.35}s` }}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <span className="deco projects__lav" aria-hidden="true" />
      <span className="deco projects__rose" aria-hidden="true" />
    </section>
  )
}
