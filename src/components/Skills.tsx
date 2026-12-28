import { useState } from 'react'
import { skillGroups } from '../data/skills'
import '../styles/skills.css'

export default function Skills() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section id="skills" className="skills reveal" aria-labelledby="skills-title">
      <div className="skills__intro">
        <h2 id="skills-title" className="title-xl">
          Skills &amp;
          <br />
          Toolkit.
        </h2>
        <p className="skills__lede">Tools I use, technologies I work with, and what I’m currently learning.</p>
        <p className="skills__hint">Select a group to highlight it.</p>
      </div>

      <div className={`skills__groups${selected ? ' has-selection' : ''}`}>
        {skillGroups.map((group) => {
          const active = selected === group.id
          return (
            <button
              key={group.id}
              type="button"
              className="skill-group"
              aria-pressed={active}
              onClick={() => setSelected(active ? null : group.id)}
            >
              <span className="skill-group__title">{group.title}</span>
              <span className="skill-group__badges">
                {group.skills.map((skill) => (
                  <span key={skill.name} className="skill-badge">
                    <span className="badge" style={{ background: skill.color }} aria-hidden="true">
                      {skill.abbr}
                    </span>
                    <span className="badge-label">{skill.name}</span>
                  </span>
                ))}
              </span>
            </button>
          )
        })}
      </div>

      <span className="deco skills__lav" aria-hidden="true" />
    </section>
  )
}
