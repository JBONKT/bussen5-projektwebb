import { Link } from 'react-router-dom'

export function Inventeringsapp() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Inventeringsapp</h1>
        <p className="muted">
          Fältappen för ställverk, Bilaga 1-objekt, gaplista, foto och export körs i samma projekt
          under <code>/falt</code>. Hubben och fältvyn delar origin, så lokal data stannar i den
          här webbläsaren.
        </p>
      </header>

      <section className="section launch">
        <h2>Öppna fältvyn</h2>
        <p className="muted">
          På telefon: öppna samma Vite-URL som hubben (Network-adressen) och gå till fältvyn.
          Data sparas lokalt även utan HauHau-bryggan.
        </p>
        <Link className="btn primary" to="/falt">
          Öppna fältinventering
        </Link>
      </section>

      <section className="section">
        <h2>Flöden i appen</h2>
        <ul className="bullet">
          <li>
            <strong>Ställverk</strong> — HT 070636, T1–T3, truckladd, elrum
          </li>
          <li>
            <strong>Objektinventering</strong> — Bilaga 1-ID (LA/LV/UC …)
          </li>
          <li>
            <strong>Gaplista</strong> — saknas i Bilaga 1
          </li>
          <li>
            <strong>Export</strong> — CSV / JSON-backup
          </li>
        </ul>
      </section>

      <section className="section">
        <h2>Hub vs fältvy</h2>
        <ul className="bullet">
          <li>Hub: läsa planer, kryssa ställverkschecklista, bläddra 1751/FA/HG offline</li>
          <li>Fältvy: fältdata, foto, status, export — samma app, route <code>/falt</code></li>
        </ul>
      </section>
    </div>
  )
}
