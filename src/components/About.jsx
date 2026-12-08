import Section from './Section.jsx'
import { about } from '../data/cv.js'

export default function About() {
  return (
    <Section id="sobre" eyebrow="01 — Sobre" title="Do Direito ao Design">
      <div className="about">
        {about.map((p, i) => (
          <p key={i} className={i === 0 ? 'lead' : undefined}>
            {p}
          </p>
        ))}
      </div>
    </Section>
  )
}
