import { useMemo, useState } from 'react'
import { BILAGA1_OBJECTS, type ObjectGroup } from '../data/objects'

const GROUPS: Array<ObjectGroup | 'Alla'> = ['Alla', 'LA', 'LV', 'UC', 'Övrigt']

export function Objects() {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('Alla')

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return BILAGA1_OBJECTS.filter((o) => {
      if (group !== 'Alla' && o.group !== group) return false
      if (!needle) return true
      return (
        o.id.toLowerCase().includes(needle) ||
        o.components.toLowerCase().includes(needle) ||
        (o.note?.toLowerCase().includes(needle) ?? false)
      )
    })
  }, [q, group])

  return (
    <div className="page">
      <header className="page-head">
        <h1>Sodexo 1751 — objekt</h1>
        <p className="muted">
          Bilaga 1 objektsförteckning ({BILAGA1_OBJECTS.length} ID). Sök och filtrera offline.
        </p>
      </header>

      <div className="filters">
        <input
          className="search"
          type="search"
          placeholder="Sök ID eller komponent…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Sök objekt"
        />
        <div className="chip-row" role="group" aria-label="Gruppfilter">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              className={group === g ? 'chip active' : 'chip'}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count">{filtered.length} träffar</p>

      <ul className="object-list">
        {filtered.map((o) => (
          <li key={o.id} className="object-card">
            <div className="object-top">
              <strong className="mono">{o.id}</strong>
              <span className="chip quiet">{o.group}</span>
            </div>
            <p>{o.components}</p>
            <p className="muted small">{o.frequency}</p>
            {o.note ? <p className="note">{o.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
