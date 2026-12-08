import { profile } from '../data/cv.js'

export default function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="container hero__grid">
        <figure className="hero__photo">
          <img
            src={profile.photo}
            alt={`Foto de ${profile.name}, sorrindo`}
            width="480"
            height="480"
            fetchpriority="high"
          />
        </figure>

        <div className="hero__text">
          <p className="hero__roles">
            {profile.roles.map((r, i) => (
              <span key={r}>
                {r}
                {i < profile.roles.length - 1 && <span aria-hidden="true"> · </span>}
              </span>
            ))}
          </p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__headline">{profile.headline}</p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projetos">
              Ver projetos
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Entrar em contato
            </a>
          </div>
          <p className="hero__status">
            <span className="dot" aria-hidden="true" /> Disponível para estágio · {profile.location}
          </p>
        </div>
      </div>
    </section>
  )
}
