import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'אתגר', icon: '🏠' },
  { to: '/progress', label: 'התקדמות', icon: '📈' },
  { to: '/library', label: 'תרגילים', icon: '📚' },
  { to: '/settings', label: 'הגדרות', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom border-t border-white/5 bg-ink-900/90 backdrop-blur-xl">
      <div className="flex items-stretch justify-around">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-semibold transition ${
                isActive ? 'text-flame-pink' : 'text-slate-500'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute top-0 h-0.5 w-9 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #ffc24d, #ff5a8a)' }}
                  />
                )}
                <span className="text-xl leading-none">{t.icon}</span>
                <span>{t.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

