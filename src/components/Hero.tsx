import { ArrowIcon } from './Icons'
import IdCard from './IdCard'
import { useTypewriter } from '../hooks/useTypewriter'
import { site } from '../data/site'
import '../styles/hero.css'
import '../styles/hero-type.css'

const typedWords = ['use', 'enjoy', 'understand'] as const

export default function Hero() {
  const word = useTypewriter(typedWords)

  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero__name">
        <span>Srinidhi</span>
        <span>Karanam.</span>
        <span className="hero__asterisk" aria-hidden="true">✱</span>
      </h1>

      <div className="hero__text">
        <p className="hero__role">{site.title}</p>
        <p className="hero__typing">
          Turning ideas into experiences people{' '}
          <span className="hero__word" aria-hidden="true">{word}</span>
          <span className="hero__caret" aria-hidden="true" />
        </p>

        <div className="hero__buttons">
          <a className="hero__pill hero__pill--solid" href="#projects">
            View work
            <ArrowIcon />
          </a>
          <a className="hero__pill" href="#about">
            About me
          </a>
        </div>
        <p className="hero__caption">Drag the card · Click to flip</p>
      </div>

      <div className="hero__art-wrap">
        <span className="deco hero__deco-lav" aria-hidden="true" />
        <span className="deco hero__deco-rose" aria-hidden="true" />
        <span className="deco hero__deco-star" aria-hidden="true">✦</span>
        <IdCard />
      </div>

      <a className="hero__scroll" href="#about">
        ↓ Scroll to explore
      </a>
    </section>
  )
}
