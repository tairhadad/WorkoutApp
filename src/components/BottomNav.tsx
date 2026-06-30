import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'אתגר', icon: '🏠' },
  { to: '/progress', label: 'התקדמות', icon: '📈' },
  { to: '/library', label: 'תרגילים', icon: '📚' },
  { to: '/settings', label: 'הגדרות', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom border-t border-ink-700 bg-ink-900/95 backdrop-blur">
      <div className="flex items-stretch justify-around">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs transition ${
                isActive ? 'text-brand' : 'text-slate-400'
              }`
            }
          >
            <span className="text-xl leading-none">{t.icon}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
