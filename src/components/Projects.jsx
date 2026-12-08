import Section from './Section.jsx'
import { projects } from '../data/cv.js'

export default function Projects() {
  return (
    <Section id="projetos" eyebrow="02 — Projetos" title="Estudos de caso">
      <ul className="projects">
        {projects.map((p, i) => {
          const Wrapper = p.href ? 'a' : 'div'
          return (
            <li key={i}>
              <Wrapper
                className={`card ${p.placeholder ? 'card--placeholder' : ''}`}
                {...(p.href ? { href: p.href } : {})}
              >
                <div className="card__thumb" aria-hidden="true">
                  {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span>{String(i + 1).padStart(2, '0')}</span>}
                </div>
                <div className="card__body">
                  <span className="tag">{p.tag}</span>
                  <h3 className="card__title">{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </Wrapper>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
