import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GAPS,
  GAP_CATEGORY_LABEL,
  GAP_SEVERITY_LABEL,
  PARALLEL_TRACKS,
  SEVERITY_ORDER,
  type GapCategory,
  type GapItem,
  type GapSeverity,
} from '../data/gaps'
import { OBJECT_COUNT } from '../data/objects'
import { useLocalSet } from '../hooks/useLocalSet'

const STORAGE_KEY = 'bussen5-projektwebb-gap-tracked'
const FILTERS: Array<'Alla' | GapSeverity | GapCategory> = [
  'Alla',
  'critical',
  'high',
  'medium',
  'info',
  'el',
  'kyla',
  'plats',
  'dokument',
]

function filterLabel(f: (typeof FILTERS)[number]): string {
  if (f === 'Alla') return 'Alla'
  if (f in GAP_SEVERITY_LABEL) return GAP_SEVERITY_LABEL[f as GapSeverity]
  return GAP_CATEGORY_LABEL[f as GapCategory]
}

function sortGaps(a: GapItem, b: GapItem): number {
  return SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity)
}

export function Gaps() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Alla')
  const { checked, toggle, clear, size } = useLocalSet(STORAGE_KEY)

  const filtered = useMemo(() => {
    const list = GAPS.filter((g) => {
      if (filter === 'Alla') return true
      if (filter in GAP_SEVERITY_LABEL) return g.severity === filter
      return g.category === filter
    })
    return [...list].sort(sortGaps)
  }, [filter])

  const bySeverity = useMemo(() => {
    const map = Object.fromEntries(SEVERITY_ORDER.map((s) => [s, 0])) as Record<
      GapSeverity,
      number
    >
    for (const g of GAPS) map[g.severity] += 1
    return map
  }, [])

  const criticalOpen = GAPS.filter((g) => g.severity === 'critical' && !checked.has(g.id)).length
  const trackedPct = GAPS.length ? Math.round((size / GAPS.length) * 100) : 0

  return (
    <div className="page">
      <header className="page-head">
        <h1>Gaplista</h1>
        <p className="muted">
          Diskrepans mellan <strong>plats / Bilaga 3</strong> och{' '}
          <strong>Bilaga 1</strong> ({OBJECT_COUNT} ID). Inventera parallellt — blockera inte
          fältdata.
        </p>
      </header>

      <section className="section gap-summary" aria-label="Sammanfattning">
        <div className="gap-summary-grid">
          <div className="gap-stat">
            <span className="gap-stat-value">{GAPS.length}</span>
            <span className="gap-stat-label">gap-spår</span>
          </div>
          <div className="gap-stat">
            <span className="gap-stat-value warn-text">{bySeverity.critical}</span>
            <span className="gap-stat-label">kritiska</span>
          </div>
          <div className="gap-stat">
            <span className="gap-stat-value">{OBJECT_COUNT}</span>
            <span className="gap-stat-label">Bilaga 1-ID</span>
          </div>
          <div className="gap-stat">
            <span className="gap-stat-value ok-text">{size}</span>
            <span className="gap-stat-label">markerade i fält</span>
          </div>
        </div>

        <div className="progress-wrap gap-progress" aria-live="polite">
          <div className="progress-meta">
            <span>
              Fältspårning {size}/{GAPS.length} ({trackedPct}%)
              {criticalOpen > 0 ? (
                <span className="progress-warn"> · {criticalOpen} kritiska kvar</span>
              ) : null}
            </span>
            <button type="button" className="text-btn" onClick={clear}>
              Nollställ
            </button>
          </div>
          <div
            className="progress-bar"
            role="progressbar"
            aria-valuenow={trackedPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${trackedPct}%` }} />
          </div>
        </div>

        <div className="severity-bars" aria-hidden="true">
          {SEVERITY_ORDER.map((s) => (
            <div key={s} className={`severity-bar-seg sev-${s}`} title={GAP_SEVERITY_LABEL[s]}>
              <span className="severity-bar-count">{bySeverity[s]}</span>
              <span className="severity-bar-name">{GAP_SEVERITY_LABEL[s]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section compare-legend">
        <h2>Hur gapet läses</h2>
        <div className="compare-legend-row">
<div className="compare-pill bilaga">
            <span className="compare-pill-k">Bilaga 1</span>
            <span>Avtalslista — {OBJECT_COUNT} ID (LA/LV/UC…)</span>
          </div>
          <span className="compare-vs" aria-hidden="true">
            ≠
          </span>
          <div className="compare-pill site">
            <span className="compare-pill-k">Plats / Bilaga 3</span>
            <span>Finns i fastigheten eller ansvarsmatris</span>
          </div>
        </div>
        <p className="muted small">
          Varje kort visar skillnaden sida vid sida. Relaterade Bilaga 1-ID ska kryssas parallellt —
          de fyller inte gapet.
        </p>
      </section>

      <div className="filters">
        <div className="chip-row" role="group" aria-label="Filtrera gap">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? 'chip active' : 'chip'}
              onClick={() => setFilter(f)}
            >
              {filterLabel(f)}
            </button>
          ))}
        </div>
        <p className="result-count">
          {filtered.length} av {GAPS.length} gap
        </p>
      </div>

      <ul className="gap-list">
        {filtered.map((g) => {
          const on = checked.has(g.id)
          return (
            <li
              key={g.id}
              className={`gap-card sev-border-${g.severity}${on ? ' tracked' : ''}`}
            >
              <div className="gap-card-top">
                <div className="gap-card-titles">
                  <h2>{g.title}</h2>
                  <div className="chip-row gap-tags">
                    <span className={`chip quiet sev-chip sev-${g.severity}`}>
                      {GAP_SEVERITY_LABEL[g.severity]}
                    </span>
                    <span className="chip quiet">{GAP_CATEGORY_LABEL[g.category]}</span>
                    <span className="chip quiet">{g.tag}</span>
                  </div>
                </div>
                <label className={on ? 'gap-track on' : 'gap-track'}>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(g.id)}
                    aria-label={`Markera ${g.title} som spårad i fält`}
                  />
                  <span>{on ? 'Spårad' : 'Markera'}</span>
                </label>
              </div>

              <p className="gap-why">{g.why}</p>

              <div className="gap-compare" role="group" aria-label="Jämförelse Bilaga 1 och plats">
                <div className="gap-compare-col bilaga">
                  <p className="gap-compare-h">Bilaga 1</p>
                  <p>{g.bilaga1}</p>
                </div>
                <div className="gap-compare-col site">
                  <p className="gap-compare-h">Plats / Bilaga 3</p>
                  <p>{g.onSite}</p>
                </div>
              </div>

              <dl className="mini-dl gap-meta">
                <div>
                  <dt>FA/HG</dt>
                  <dd>
                    <span className="fa-hg-badge">{g.faHg}</span>
                  </dd>
                </div>
                <div>
                  <dt>Föreslagna fält-ID</dt>
                  <dd className="id-token-row">
                    {g.fieldIds.length ? (
                      g.fieldIds.map((id) => (
                        <code key={id} className="id-token">
                          {id}
                        </code>
                      ))
                    ) : (
                      <span className="muted">—</span>
                    )}
                  </dd>
                </div>
                {g.relatedBilaga1Ids?.length ? (
                  <div>
                    <dt>Relaterade Bilaga 1 (parallellt)</dt>
                    <dd className="id-token-row">
                      {g.relatedBilaga1Ids.map((id) => (
                        <code key={id} className="id-token related">
                          {id}
                        </code>
                      ))}
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt>Åtgärd</dt>
                  <dd>{g.action}</dd>
                </div>
              </dl>
            </li>
          )
        })}
      </ul>

      <section className="section parallel-section">
        <h2>Parallellt Bilaga 1-kryss</h2>
        <p className="muted small">
          Dessa ID finns i avtalslistan — kryssa dem i{' '}
          <Link to="/objekt">objektvyn</Link> / inventeringsappen samtidigt som gap spåras.
        </p>
        <ul className="parallel-list">
          {PARALLEL_TRACKS.map((t) => (
            <li key={t.id} className="parallel-card">
              <strong>{t.title}</strong>
              <div className="id-token-row">
                {t.ids.map((id) => (
                  <code key={id} className="id-token related">
                    {id}
                  </code>
                ))}
              </div>
              <p className="muted small">{t.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="muted">
        Registrera gap i <Link to="/app">inventeringsappen</Link> (modul Gaplista) när du är i fält.
        Markering här är lokal checklista — inte export.
      </p>
    </div>
  )
}
