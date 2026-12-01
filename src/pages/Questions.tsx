import { OPEN_QUESTIONS } from '../data/questions'

export function Questions() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Öppna frågor</h1>
        <p className="muted">
          Från Linus-brief + inventeringsplaner. Ingen punkt blockerar okulär inventering.
        </p>
      </header>

      <ul className="q-list">
        {OPEN_QUESTIONS.map((q) => (
          <li key={q.id} className="q-card">
            <div className="q-top">
              <h2>{q.title}</h2>
              <span className={q.blocksInventory ? 'chip warn' : 'chip ok'}>
                {q.blocksInventory ? 'Blockerar' : 'Blockerar ej'}
              </span>
            </div>
            <p>{q.detail}</p>
            <p className="muted small">Källa: {q.source}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
