import { META } from '../data/meta'

export function Inventeringsapp() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Inventeringsapp</h1>
        <p className="muted">
          Separat fältapp (Vite + React) för ställverk, Bilaga 1-objekt, gaplista, foto och export.
          Denna hub länkar — den ersätter inte appen.
        </p>
      </header>

      <section className="section launch">
        <h2>Starta lokalt</h2>
        <ol className="steps">
          <li>
            Öppna terminal i <code>{META.inventeringsappPath}</code>
          </li>
          <li>
            Kör <code>npm install</code> (första gången) och <code>npm run dev</code>
          </li>
          <li>
            Öppna <a href={META.inventeringsappUrl}>{META.inventeringsappUrl}</a> (typisk port
            5173)
          </li>
        </ol>
        <p className="muted small">
          Sibling-sökväg från denna webb: <code>{META.inventeringsappSibling}</code>
        </p>
        <a className="btn primary" href={META.inventeringsappUrl} target="_blank" rel="noreferrer">
          Öppna inventeringsapp
        </a>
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
        <h2>Denna hub vs appen</h2>
        <ul className="bullet">
          <li>Hub: läsa planer, kryssa ställverkschecklista, bläddra 1751/FA/HG offline</li>
          <li>App: fältdata, foto, status, export — körs i {META.inventeringsappSibling}</li>
        </ul>
      </section>
    </div>
  )
}
