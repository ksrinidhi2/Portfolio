import ProjectImage from './ProjectImage'
import { ArrowIcon } from './Icons'
import type { Project } from '../data/projects'

/** One project card. Clicking it opens that project's own page. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a className="project-card" href={`#/work/${project.id}`}>
      <ProjectImage
        className="project-card__img"
        src={project.screens[0]?.src}
        alt={project.screens[0]?.alt ?? project.name}
        label={`${project.name} screenshot`}
      />
      <span className="project-card__name">{project.name}</span>
      <span className="project-card__meta">{project.meta}</span>
      <span className="project-card__cta">
        View details
        <ArrowIcon />
      </span>
    </a>
  )
}
