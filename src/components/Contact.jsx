import Section from './Section.jsx'
import { profile } from '../data/cv.js'

export default function Contact() {
  const links = [
    { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', value: 'in/claracfcfonseca', href: profile.linkedin, external: true },
    ...(profile.showPhone ? [{ label: 'Telefone', value: profile.phone, href: profile.phoneHref }] : []),
  ]

  return (
    <Section id="contato" eyebrow="06 — Contato" title="Vamos conversar?">
      <p className="contact__text">
        Estou em busca de estágio em UX/Product Design. Se quiser trocar uma ideia sobre uma vaga ou
        projeto, é só chamar.
      </p>
      <ul className="contact">
        {links.map((l) => (
          <li key={l.label}>
            <a
              className="contact__link"
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="contact__label">{l.label}</span>
              <span className="contact__value">{l.value}</span>
              <span className="contact__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="contact__location">{profile.location}</p>
    </Section>
  )
}
