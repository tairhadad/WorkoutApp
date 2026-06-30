import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { PROGRAM } from '@/data/program'
import {
  computeStats,
  currentDay,
  getDayStatus,
  didWorkoutToday,
  type DayStatus,
} from '@/lib/progress'
import ProgressRing from '@/components/ProgressRing'

const RING_DONE = 'conic-gradient(from -90deg, #ffc24d, #ff5a8a)'
const RING_CURRENT = 'conic-gradient(from -90deg, #ffd24d, #ff7a3d 18%, #ff5a8a)'

const WEEKS: { n: number; theme: string; sub: string }[] = [
  { n: 1, theme: 'יסודות', sub: 'בניית הרגל' },
  { n: 2, theme: 'בנייה', sub: 'עומס עולה' },
  { n: 3, theme: 'אתגר', sub: 'וריאציות קשות' },
  { n: 4, theme: 'שיא', sub: 'הקו האחרון' },
]

function DayRing({
  day,
  status,
  onClick,
}: {
  day: number
  status: DayStatus
  onClick: () => void
}) {
  if (status === 'completed') {
    return (
      <button
        onClick={onClick}
        aria-label={`יום ${day} — הושלם`}
        className="aspect-square w-full rounded-full p-[2.5px] transition active:scale-90"
        style={{ background: RING_DONE }}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full bg-ink-800 text-sm font-extrabold text-flame-pink">
          ✓
        </span>
      </button>
    )
  }
  if (status === 'unlocked') {
    return (
      <button
        onClick={onClick}
        aria-label={`יום ${day} — פתוח`}
        className="aspect-square w-full animate-pulse-ring rounded-full p-[2.5px] transition active:scale-90"
        style={{ background: RING_CURRENT }}
      >
        <span
          className="flex h-full w-full items-center justify-center rounded-full text-base font-black text-[#ffe0ec]"
          style={{ background: '#3a2240' }}
        >
          {day}
        </span>
      </button>
    )
  }
  return (
    <button
      disabled
      aria-label={`יום ${day} — נעול`}
      className="flex aspect-square w-full items-center justify-center rounded-full border-2 border-dashed border-white/10 text-xs font-bold text-slate-600"
    >
      {day}
    </button>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const progress = useStore((s) => s.progress)
  const settings = useStore((s) => s.settings)
  const profile = useStore((s) => s.profile)

  const stats = computeStats(progress)
  const today = currentDay(progress)
  const lockedToday = didWorkoutToday(progress) && settings.unlockMode === 'calendar'

  return (
    <div className="safe-top px-5 pb-8">
      {/* כותרת */}
      <header className="flex items-center justify-between py-5">
        <div>
          <p className="text-sm text-slate-400">היי{profile?.name ? ` ${profile.name}` : ''} 👋</p>
          <h1 className="text-2xl font-black tracking-tight">אתגר החודש</h1>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-flame-pink/25 bg-flame-pink/10 px-3.5 py-2">
          <span className="text-lg">🔥</span>
          <div className="text-center leading-none">
            <div className="text-lg font-black text-flame-pink">{stats.streak}</div>
            <div className="text-[10px] text-slate-400">רצף</div>
          </div>
        </div>
      </header>

      {/* כרטיס התקדמות + CTA */}
      <section className="card mb-8 flex flex-col items-center gap-5 bg-gradient-to-b from-plum-700/40 to-ink-800">
        <ProgressRing percent={stats.percent} size={168} stroke={12}>
          <div className="text-[42px] font-black leading-none">
            {stats.percent}
            <span className="text-xl">%</span>
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {stats.completedCount} / {stats.totalDays} ימים
          </div>
        </ProgressRing>

        {lockedToday ? (
          <div className="w-full rounded-2xl bg-plum-700/60 px-4 py-4 text-center text-sm font-semibold text-slate-200">
            כל הכבוד! התאמנת היום 🎉
            <br />
            <span className="text-slate-400">חזור מחר ליום הבא</span>
          </div>
        ) : (
          <div className="w-full">
            <button
              className="btn-primary w-full text-lg"
              onClick={() => navigate(`/day/${today}`)}
            >
              {stats.completedCount === 0 ? 'התחל את האתגר' : `המשך · יום ${today}`} ←
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              {stats.totalMinutes} דקות אימון · ~15 דק' היום
            </p>
          </div>
        )}
      </section>

      {/* מפת האתגר — לפי שבועות */}
      {WEEKS.map((week) => {
        const days = PROGRAM.filter((d) => Math.ceil(d.day / 7) === week.n)
        if (!days.length) return null
        const statuses = days.map((d) => getDayStatus(d.day, progress, settings))
        const doneCount = statuses.filter((s) => s === 'completed').length
        const allDone = doneCount === days.length
        const hasCurrent = statuses.includes('unlocked')
        const fullyLocked = !allDone && !hasCurrent && doneCount === 0

        return (
          <section key={week.n} className={`mb-7 ${fullyLocked ? 'opacity-55' : ''}`}>
            <div className="mb-3 flex items-end justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-black text-flame-gold">שבוע {week.n}</span>
                <span className="text-lg font-extrabold">{week.theme}</span>
                <span className="text-xs text-slate-500">· {week.sub}</span>
              </div>
              {allDone ? (
                <span className="text-xs font-bold text-emerald-400">הושלם ✓</span>
              ) : hasCurrent ? (
                <span className="text-xs font-bold text-brand-light">
                  פעיל · {doneCount}/{days.length}
                </span>
              ) : fullyLocked ? (
                <span className="text-sm">🔒</span>
              ) : (
                <span className="text-xs text-slate-500">
                  {doneCount}/{days.length}
                </span>
              )}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {days.map((d, i) => (
                <DayRing
                  key={d.day}
                  day={d.day}
                  status={statuses[i]}
                  onClick={() => navigate(`/day/${d.day}`)}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

