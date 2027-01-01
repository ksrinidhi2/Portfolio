import { useState } from 'react'
import { site } from '../data/site'
import '../styles/contact.css'

/** A four-point sparkle, drawn in a flat colour. */
function Sparkle({
  className,
  size,
  color = 'var(--navy)',
}: {
  className: string
  size: number
  color?: string
}) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ color }}>
      <path
        d="M12 0 C12.6 7.4 16.6 11.4 24 12 C16.6 12.6 12.6 16.6 12 24 C11.4 16.6 7.4 12.6 0 12 C7.4 11.4 11.4 7.4 12 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Contact() {
  const [showEmail, setShowEmail] = useState(false)

  return (
    <section id="contact" className="contact reveal" aria-labelledby="contact-title">
      <div className="contact__copy">
        <h2 id="contact-title" className="title-xl">
          Let’s Connect!
          <span className="contact__asterisk" aria-hidden="true">✱</span>
        </h2>
        <p className="contact__lede">
          Have a project in mind, or just want to say hi?
          <br />
          Feel free to reach out.
        </p>

        <ul className="contact__links">
          <li>
            <a className="pill-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <img className="pill-link__icon" src="/logos/linkedin.svg" alt="" aria-hidden="true" />
              LinkedIn
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={site.github} target="_blank" rel="noopener noreferrer">
              <img className="pill-link__icon" src="/logos/github.svg" alt="" aria-hidden="true" />
              GitHub
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={site.resume} target="_blank" rel="noopener noreferrer">
              <img className="pill-link__icon" src="/logos/pdf.svg" alt="" aria-hidden="true" />
              Resume
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={`mailto:${site.email}`}>
              <img className="pill-link__icon" src="/logos/gmail.svg" alt="" aria-hidden="true" />
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="contact__art">
        <span className="contact__grid contact__grid--top" aria-hidden="true" />
        <span className="contact__grid contact__grid--bottom" aria-hidden="true" />
        <span className="contact__circle" aria-hidden="true" />
        <span className="contact__sheet" aria-hidden="true" />
        <span className="contact__tape" aria-hidden="true" />
        <span className="contact__sticky" aria-hidden="true">Let’s build something.</span>

        <svg className="contact__doodle" viewBox="0 0 488 290" aria-hidden="true">
          <path d="M 472 70 C 430 76, 392 104, 356 114 C 330 122, 310 112, 316 96 C 322 80, 346 82, 354 100 C 362 118, 330 140, 300 140 C 230 150, 120 200, 18 255" />
          <path className="contact__doodle-head" d="M 30 254.3 L 18 255 L 25.2 245.4" />
        </svg>

        <Sparkle className="contact__sparkle contact__sparkle--a" size={30} />
        <Sparkle className="contact__sparkle contact__sparkle--b" size={20} />
        <Sparkle className="contact__sparkle contact__sparkle--c" size={18} />
        <Sparkle className="contact__sparkle contact__sparkle--d" size={22} color="var(--rose-deep)" />
        <Sparkle className="contact__star-sticker" size={34} color="var(--rose)" />

        <button
          type="button"
          className={`contact__note${showEmail ? ' contact__note--email' : ''}`}
          aria-pressed={showEmail}
          onClick={() => setShowEmail((value) => !value)}
        >
          {showEmail ? site.email : 'Thanks for visiting!'}
          <span className="contact__underline" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
