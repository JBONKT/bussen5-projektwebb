import { NavLink, Outlet } from 'react-router-dom'
import { META } from '../data/meta'

const LINKS = [
  { to: '/', label: 'Översikt', end: true },
  { to: '/stallverk', label: 'Ställverk' },
  { to: '/objekt', label: 'Objekt' },
  { to: '/fahg', label: 'FA/HG' },
  { to: '/gaplista', label: 'Gaplista' },
  { to: '/app', label: 'App' },
  { to: '/fragor', label: 'Frågor' },
] as const

export function Layout() {
  return (
    <div className="shell">
      <header className="top">
        <div className="brand-block">
          <p className="brand">{META.site}</p>
          <p className="brand-sub">{META.project}</p>
        </div>
        <p className="baseline-pill">{META.baseline}</p>
      </header>

      <nav className="nav" aria-label="Huvudmeny">
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={'end' in l ? l.end : false}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <main className="main">
        <Outlet />
      </main>

      <footer className="foot">
        <span>{META.executor}</span>
        <span>·</span>
        <span>Offline-vänlig läsning via PWA-cache</span>
      </footer>
    </div>
  )
}
