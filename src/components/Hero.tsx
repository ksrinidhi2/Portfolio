import type { MouseEvent } from 'react'
import Portrait from './Portrait'
import { navLinks, type NavLink } from '../navLinks'
import '../styles/hero.css'

type HeroProps = {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, link: NavLink) => void
}

const projectsLink = navLinks.find((link) => link.id === 'projects')!

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <main className="hero" id="home">
      <div className="hero__text">
        <h1 className="hero__name">
          <span className="hero__line">
            <span>Srinidhi</span>
          </span>{' '}
          <span className="hero__line">
            <span>Karanam</span>
          </span>
        </h1>

        <p className="hero__title">Aspiring Software Developer — Building with AI.</p>

        <div className="hero__bottom">
          <p className="hero__intro">
            Turning ideas into interactive, intelligent and meaningful experiences.
          </p>
          <a
            className="hero__cta"
            href={`#${projectsLink.id}`}
            onClick={(event) => onNavigate(event, projectsLink)}
          >
            Explore My Work
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19 19 5M8 5h11v11" />
            </svg>
          </a>
        </div>
      </div>

      <Portrait />
    </main>
  )
}