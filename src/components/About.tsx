import ProjectImage from './ProjectImage'
import { about } from '../data/about'
import { site } from '../data/site'
import '../styles/about.css'

export default function About() {
  return (
    <section id="about" className="about reveal" aria-labelledby="about-title">
      <span className="deco about__lav" aria-hidden="true" />

      <div className="about__top">
        <div className="about__text">
          <h2 id="about-title" className="title-xl about__title">
            Who am I ?
            <svg className="about__scribble" viewBox="0 0 300 24" aria-hidden="true" focusable="false">
              <path d="M4 14C70 6 150 5 296 9" />
            </svg>
          </h2>
          <p className="about__lead">{about.paragraph}</p>
          <p className="about__tagline">{about.tagline}</p>
        </div>

        <figure className="about__photo">
          <ProjectImage
            src={site.aboutPortrait}
            alt="Portrait of Srinidhi Karanam"
            label="Portrait placeholder: add public/images/about-portrait.png"
          />
        </figure>
      </div>

      <div className="about__facts">
        <div>
          <h3>Education</h3>
          {about.education.map((line) => (
            <span key={line} className="about__line">
              {line}
            </span>
          ))}
          {about.scores.map((score) => (
            <span key={score.label} className="about__line">
              <b>{score.label}</b> {score.value}
            </span>
          ))}
        </div>

        <div>
          <h3>Skills</h3>
          <ul className="chips">
            {about.skills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Interests</h3>
          {about.interests.map((interest) => (
            <span key={interest} className="about__line">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
