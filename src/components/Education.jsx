import Section from './Section.jsx'
import { education, courses } from '../data/cv.js'

export default function Education() {
  return (
    <Section id="formacao" eyebrow="04 — Formação" title="Formação acadêmica">
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.course} className={e.current ? 'is-current' : undefined}>
            <p className="timeline__period">{e.period}</p>
            <h3 className="timeline__title">{e.course}</h3>
            <p className="timeline__school">{e.school}</p>
          </li>
        ))}
      </ol>

      <h3 className="subhead">Cursos complementares</h3>
      <ul className="courses">
        {courses.map((c) => (
          <li key={c.name}>
            <span className="courses__name">{c.name}</span>
            <span className="courses__org">
              {c.org}
              {c.status && <em className="badge">{c.status}</em>}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
