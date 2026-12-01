import { FA_HG_HIGHLIGHTS, FA_HG_NOTE } from '../data/bilaga3'

export function FaHg() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>FA/HG — Bilaga 3</h1>
        <p className="muted">{FA_HG_NOTE}</p>
      </header>

      <div className="legend">
        <span>
          <strong>HV</strong> = hyresvärd / FA
        </span>
        <span>
          <strong>HG</strong> = hyresgäst
        </span>
      </div>

      <ul className="fahg-list">
        {FA_HG_HIGHLIGHTS.map((row) => (
          <li key={row.object} className={row.highlight ? 'fahg-card highlight' : 'fahg-card'}>
            <h2>{row.object}</h2>
            <div className="fahg-grid">
              <span>
                Ägare <strong>{row.owner}</strong>
              </span>
              <span>
                Drift <strong>{row.drift}</strong>
              </span>
              <span>
                Löp. UH <strong>{row.uh}</strong>
              </span>
              <span>
                Utbyte <strong>{row.utbyte}</strong>
              </span>
            </div>
            <p className="note">{row.inventering}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
