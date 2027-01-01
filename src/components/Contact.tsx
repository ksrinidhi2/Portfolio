import { useState } from 'react'
import { site } from '../data/site'
import '../styles/contact.css'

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
        <span className="contact__circle" aria-hidden="true" />
        <span className="contact__sheet" aria-hidden="true" />
        <span className="contact__tape" aria-hidden="true" />
        <span className="contact__sticky" aria-hidden="true">Let’s build something.</span>
        <button
          type="button"
          className={`contact__note${showEmail ? ' contact__note--email' : ''}`}
          aria-pressed={showEmail}
          onClick={() => setShowEmail((value) => !value)}
        >
          {showEmail ? site.email : 'Thanks for visiting!'}
        </button>
      </div>
    </section>
  )
}
