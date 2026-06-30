import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { PROGRAM } from '@/data/program'
import { computeStats, currentDay, getDayStatus, didWorkoutToday } from '@/lib/progress'
import ProgressRing from '@/components/ProgressRing'

export default function Home() {
  const navigate = useNavigate()
  const progress = useStore((s) => s.progress)
  const settings = useStore((s) => s.settings)
  const profile = useStore((s) => s.profile)

  const stats = computeStats(progress)
  const today = currentDay(progress)
  const lockedToday = didWorkoutToday(progress) && settings.unlockMode === 'calendar'

  return (
    <div className="safe-top px-5 pb-6">
      {/* כותרת */}
      <header className="flex items-center justify-between py-4">
        <div>
          <p className="text-sm text-slate-400">היי{profile?.name ? ` ${profile.name}` : ''} 👋</p>
          <h1 className="text-2xl font-extrabold">אתגר החודש</h1>
        </div>
        <div className="rounded-2xl bg-ink-800 px-3 py-2 text-center">
          <div className="text-xl font-extrabold text-brand">🔥 {stats.streak}</div>
          <div className="text-[11px] text-slate-400">רצף</div>
        </div>
      </header>

      {/* כרטיס התקדמות + CTA */}
      <section className="card mb-6 flex items-center gap-5">
        <ProgressRing percent={stats.percent}>
          <div className="text-2xl font-extrabold">{stats.percent}%</div>
          <div className="text-[11px] text-slate-400">הושלם</div>
        </ProgressRing>
        <div className="flex-1">
          <p className="mb-1 text-sm text-slate-300">
            {stats.completedCount} מתוך {stats.totalDays} אימונים
          </p>
          <p className="mb-3 text-xs text-slate-500">{stats.totalMinutes} דקות אימון בסך הכל</p>
          {lockedToday ? (
            <div className="rounded-xl bg-ink-700 px-4 py-3 text-center text-sm text-slate-300">
              כל הכבוד! התאמנת היום 🎉<br />חזור מחר ליום הבא
            </div>
          ) : (
            <button className="btn-primary w-full" onClick={() => navigate(`/day/${today}`)}>
              {stats.completedCount === 0 ? 'התחל את האתגר' : `המשך · יום ${today}`}
            </button>
          )}
        </div>
      </section>

      {/* מפת הימים */}
      <h2 className="mb-3 text-lg font-bold">מפת האתגר</h2>
      <div className="grid grid-cols-4 gap-3">
        {PROGRAM.map((d) => {
          const status = getDayStatus(d.day, progress, settings)
          const isCompleted = status === 'completed'
          const isUnlocked = status === 'unlocked'
          return (
            <button
              key={d.day}
              disabled={status === 'locked'}
              onClick={() => navigate(`/day/${d.day}`)}
              className={[
                'relative flex aspect-square flex-col items-center justify-center rounded-2xl text-center transition',
                isCompleted && 'bg-brand/20 ring-2 ring-brand',
                isUnlocked && 'animate-pop-in bg-ink-700 ring-2 ring-brand-light',
                status === 'locked' && 'bg-ink-800/60 opacity-60',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <span className="text-[11px] text-slate-400">יום</span>
              <span className="text-lg font-extrabold">{d.day}</span>
              <span className="mt-0.5 text-base leading-none">
                {isCompleted ? '✅' : isUnlocked ? '▶️' : '🔒'}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
