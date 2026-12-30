import { site } from '../data/site'
import '../styles/contact.css'

export default function Contact() {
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
              <span className="pill-link__mark" aria-hidden="true">in</span>
              LinkedIn
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={site.github} target="_blank" rel="noopener noreferrer">
              <span className="pill-link__mark" aria-hidden="true">GH</span>
              GitHub
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={site.resume} target="_blank" rel="noopener noreferrer">
              <span className="pill-link__mark" aria-hidden="true">PDF</span>
              Resume
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="pill-link" href={`mailto:${site.email}`}>
              <span className="pill-link__mark" aria-hidden="true">@</span>
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="contact__art" aria-hidden="true">
        <span className="contact__circle" />
        <span className="contact__star">✦</span>
        <span className="contact__note">Thanks for visiting!</span>
      </div>
    </section>
  )
}
