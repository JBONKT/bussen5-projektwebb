import { STALLVERK_SAFETY, STALLVERK_SECTIONS, KNOWN_IDS } from '../data/stallverkChecklist'
import { useLocalSet } from '../hooks/useLocalSet'

const STORAGE_KEY = 'bussen5-projektwebb-stallverk-checks'

export function Stallverk() {
  const { checked, toggle, clear, size } = useLocalSet(STORAGE_KEY)
  const total = STALLVERK_SECTIONS.reduce((n, s) => n + s.items.length, 0)
  const pct = total ? Math.round((size / total) * 100) : 0

  return (
    <div className="page">
      <header className="page-head">
        <h1>Ställverksplan</h1>
        <p className="muted">
          Interaktiv checklista från stallverk-inventeringsplan. Kryss sparas lokalt. Ingen
          brytning.
        </p>
      </header>

      <div className="progress-wrap" aria-live="polite">
        <div className="progress-meta">
          <span>
            {size}/{total} ({pct}%)
          </span>
          <button type="button" className="text-btn" onClick={clear}>
            Nollställ
          </button>
        </div>
        <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>

      <section className="section safety">
        <h2>Säkerhet</h2>
        <ul className="bullet">
          {STALLVERK_SAFETY.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Kända ID</h2>
        <dl className="id-dl">
          {KNOWN_IDS.map((k) => (
            <div key={k.id}>
              <dt>{k.id}</dt>
              <dd>{k.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      {STALLVERK_SECTIONS.map((section) => {
        const done = section.items.filter((i) => checked.has(i.id)).length
        return (
          <section key={section.id} className="section check-section">
            <div className="section-title-row">
              <h2>{section.title}</h2>
              <span className="chip">
                {done}/{section.items.length}
              </span>
            </div>
            <ul className="check-list">
              {section.items.map((item) => {
                const on = checked.has(item.id)
                return (
                  <li key={item.id}>
                    <label className={on ? 'check-row on' : 'check-row'}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(item.id)}
                      />
                      <span>
                        <span className="check-label">{item.label}</span>
                        {item.hint ? <span className="check-hint">{item.hint}</span> : null}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
