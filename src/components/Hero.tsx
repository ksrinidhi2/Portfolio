import ProjectImage from './ProjectImage'
import { ArrowIcon } from './Icons'
import { site } from '../data/site'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero__name">
        <span>Srinidhi</span>
        <span>Karanam.</span>
        <span className="hero__asterisk" aria-hidden="true">✱</span>
      </h1>

      <div className="hero__text">
        <p className="hero__role">{site.title}</p>
        <p className="hero__intro">{site.intro}</p>
        <a className="btn" href="#projects">
          Explore My Work
          <ArrowIcon />
        </a>
      </div>

      <div className="hero__art-wrap">
        <span className="deco hero__deco-lav" aria-hidden="true" />
        <span className="deco hero__deco-rose" aria-hidden="true" />
        <span className="deco hero__deco-star" aria-hidden="true">✦</span>
        <ProjectImage
          className="hero__art"
          src={site.coverIllustration || undefined}
          alt="Illustration of Srinidhi Karanam"
          label="Cover illustration placeholder"
        />
      </div>

      <a className="hero__scroll" href="#about">
        ↓ Scroll to explore
      </a>
    </section>
  )
}
