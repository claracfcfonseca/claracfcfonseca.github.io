import Section from './Section.jsx'
import { experience } from '../data/cv.js'

export default function Experience() {
  return (
    <Section id="experiencia" eyebrow="03 — Experiência" title="Experiência profissional">
      {experience.map((job) => (
        <article key={job.role} className="job">
          <header className="job__header">
            <h3 className="job__role">{job.role}</h3>
            <p className="job__meta">
              {job.org} · <span>{job.period}</span>
            </p>
          </header>
          <ul className="job__list">
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  )
}
