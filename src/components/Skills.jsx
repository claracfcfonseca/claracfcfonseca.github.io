import Section from './Section.jsx'
import { skills } from '../data/cv.js'

export default function Skills() {
  return (
    <Section id="competencias" eyebrow="05 — Competências" title="O que eu trago">
      <ul className="chips">
        {skills.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
    </Section>
  )
}
