import type { CSSProperties } from 'react'
import { skillGroups } from '../data/skills'
import '../styles/skills.css'

export default function Skills() {
  return (
    <section id="skills" className="skills reveal" aria-labelledby="skills-title">
      <div className="skills__intro">
        <h2 id="skills-title" className="title-xl">
          Skills &amp;
          <br />
          Toolkit.
        </h2>
        <p className="skills__lede">Tools I use, technologies I work with, and what I’m currently learning.</p>
      </div>

      <div className="skills__groups">
        {skillGroups.map((group, groupIndex) => (
          <div
            key={group.id}
            className="skill-group"
            style={{ '--group-i': groupIndex } as CSSProperties}
          >
            <h3 className="skill-group__title">{group.title}</h3>
            <ul className="skill-group__badges">
              {group.skills.map((skill, skillIndex) => (
                <li
                  key={skill.name}
                  className="skill-badge"
                  style={{ '--badge-i': skillIndex } as CSSProperties}
                >
                  {skill.logo ? (
                    <img className="badge badge--logo" src={skill.logo} alt="" aria-hidden="true" />
                  ) : (
                    <span className="badge" style={{ background: skill.color }} aria-hidden="true">
                      {skill.abbr}
                    </span>
                  )}
                  <span className="badge-label">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <span className="deco skills__lav" aria-hidden="true" />
    </section>
  )
}
