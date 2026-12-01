import { Link } from 'react-router-dom'
import { META, PREFERENCES } from '../data/meta'
import { OBJECT_COUNT } from '../data/objects'
import { GAPS } from '../data/gaps'
import { OPEN_QUESTIONS } from '../data/questions'

export function Overview() {
  return (
    <div className="page">
      <section className="hero">
        <h1 className="hero-brand">{META.site}</h1>
        <p className="hero-lead">
          Inventeringsnav för {META.tenant} / {META.owner}. Baseline {META.baseline}; Vanås-utkast
          senare.
        </p>
        <div className="hero-cta">
          <Link className="btn primary" to="/stallverk">
            Öppna ställverksplan
          </Link>
          <Link className="btn ghost" to="/app">
            Starta inventeringsapp
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Lägesbild</h2>
        <p className="muted">
          Hubben samlar Context-dokument och länkar till fältappen. Data sparas lokalt i
          webbläsaren där det behövs (checklistor).
        </p>
        <ul className="stat-list">
          <li>
            <strong>{OBJECT_COUNT}</strong> Bilaga 1-objekt
          </li>
          <li>
            <strong>{GAPS.length}</strong> gap-spår vs plats
          </li>
          <li>
            <strong>{OPEN_QUESTIONS.length}</strong> öppna frågor (ingen inventeringsblocker)
          </li>
        </ul>
      </section>

      <section className="section">
        <h2>Preferenser</h2>
        <ul className="bullet">
          {PREFERENCES.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Genvägar</h2>
        <div className="link-grid">
          <Link to="/objekt">Sodexo 1751-objekt</Link>
          <Link to="/fahg">FA/HG Bilaga 3</Link>
          <Link to="/gaplista">Gaplista</Link>
          <Link to="/fragor">Öppna frågor</Link>
        </div>
      </section>
    </div>
  )
}
