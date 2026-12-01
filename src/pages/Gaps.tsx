import { Link } from 'react-router-dom'
import { GAPS } from '../data/gaps'

export function Gaps() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Gaplista</h1>
        <p className="muted">
          Finns på plats / i Bilaga 3 men saknas bland Bilaga 1:s 42 ID. Inventera parallellt —
          blockera inte fältdata.
        </p>
      </header>

      <ul className="gap-list">
        {GAPS.map((g) => (
          <li key={g.id} className="gap-card">
            <h2>{g.title}</h2>
            <p>{g.why}</p>
            <dl className="mini-dl">
              <div>
                <dt>FA/HG</dt>
                <dd>{g.faHg}</dd>
              </div>
              <div>
                <dt>Fält-ID</dt>
                <dd className="mono">{g.fieldIds}</dd>
              </div>
              <div>
                <dt>Åtgärd</dt>
                <dd>{g.action}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <p className="muted">
        Registrera gap i{' '}
        <Link to="/app">inventeringsappen</Link> (modul Gaplista) när du är i fält.
      </p>
    </div>
  )
}
