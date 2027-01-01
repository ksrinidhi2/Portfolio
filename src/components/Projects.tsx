import { useEffect, useRef, useState } from 'react'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  const gridRef = useRef<HTMLUListElement>(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  // Keep the arrow buttons dimmed when there is nothing further to scroll to.
  const updateEdges = () => {
    const grid = gridRef.current
    if (!grid) return
    const max = grid.scrollWidth - grid.clientWidth
    setAtStart(grid.scrollLeft <= 8)
    setAtEnd(grid.scrollLeft >= max - 8)
  }

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [])

  const scrollByCard = (direction: 1 | -1) => {
    const grid = gridRef.current
    if (!grid) return
    const card = grid.querySelector<HTMLElement>('li')
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
    const step = (card?.offsetWidth ?? 320) + gap
    grid.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  // Mouse only: touch and trackpad already scroll natively.
  const onPointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    const grid = gridRef.current
    if (!grid || event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = { active: true, startX: event.clientX, startLeft: grid.scrollLeft, moved: false }
    grid.classList.add('is-dragging')
  }

  const onPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    const grid = gridRef.current
    if (!grid || !drag.current.active) return
    const dx = event.clientX - drag.current.startX
    if (Math.abs(dx) > 5) drag.current.moved = true
    grid.scrollLeft = drag.current.startLeft - dx
  }

  const endDrag = () => {
    drag.current.active = false
    gridRef.current?.classList.remove('is-dragging')
  }

  // A drag should not also open the project link under the pointer.
  const onClickCapture = (event: React.MouseEvent<HTMLUListElement>) => {
    if (drag.current.moved) {
      event.preventDefault()
      event.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <section id="projects" className="projects reveal" aria-labelledby="projects-title">
      <div className="projects__intro">
        <h2 id="projects-title" className="title-xl">
          Selected
          <br />
          Work.
        </h2>
        <p className="projects__lede">A collection of ideas, creativity and code.</p>
        <div className="projects__arrows">
          <button
            type="button"
            className="projects__arrow"
            aria-label="Scroll projects left"
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="projects__arrow"
            aria-label="Scroll projects right"
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
          >
            →
          </button>
        </div>
      </div>

      <ul
        ref={gridRef}
        className="projects__grid"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onScroll={updateEdges}
        onDragStart={(event) => event.preventDefault()}
      >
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
