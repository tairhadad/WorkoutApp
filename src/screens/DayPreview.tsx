import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { EXERCISE_MAP } from '@/data/exercises'
import { useStore } from '@/store/useStore'
import { getDayStatus } from '@/lib/progress'
import type { WorkoutBlock } from '@/types'

function BlockRow({ block }: { block: WorkoutBlock }) {
  const ex = EXERCISE_MAP[block.exerciseId]
  if (!ex) return null
  const target =
    ex.type === 'reps'
      ? `${block.sets} × ${block.reps} חזרות`
      : `${block.sets} × ${block.duration} שנ'`
  return (
    <li className="flex items-center justify-between rounded-2xl bg-ink-800 px-4 py-3">
      <div>
        <p className="font-bold">{ex.name.he}</p>
        <p className="text-xs text-slate-400">{ex.muscleGroups.join(' · ')}</p>
      </div>
      <span className="text-sm font-semibold text-brand">{target}</span>
    </li>
  )
}

export default function DayPreview() {
  const { day } = useParams()
  const navigate = useNavigate()
  const dayNum = Number(day)
  const workout = getDayWorkout(dayNum)
  const progress = useStore((s) => s.progress)
  const settings = useStore((s) => s.settings)

  if (!workout) {
    return <div className="p-6 text-center text-slate-400">יום לא נמצא</div>
  }

  const status = getDayStatus(dayNum, progress, settings)
  const locked = status === 'locked'
  const all = [...workout.warmup, ...workout.main, ...workout.cooldown]

  return (
    <div className="safe-top px-5 pb-28">
      <header className="flex items-center gap-3 py-4">
        <button className="btn-ghost h-10 w-10 !p-0" onClick={() => navigate(-1)} aria-label="חזרה">
          →
        </button>
        <div>
          <h1 className="text-xl font-extrabold">{workout.title}</h1>
          <p className="text-sm text-slate-400">
            ~{workout.estimatedMinutes} דק' · רמה {workout.difficultyLevel} · {all.length} תרגילים
          </p>
        </div>
      </header>

      <section className="mb-5">
        <h2 className="mb-2 text-sm font-bold text-slate-400">חימום</h2>
        <ul className="space-y-2">
          {workout.warmup.map((b, i) => (
            <BlockRow key={`w${i}`} block={b} />
          ))}
        </ul>
      </section>

      <section className="mb-5">
        <h2 className="mb-2 text-sm font-bold text-slate-400">אימון</h2>
        <ul className="space-y-2">
          {workout.main.map((b, i) => (
            <BlockRow key={`m${i}`} block={b} />
          ))}
        </ul>
      </section>

      {workout.cooldown.length > 0 && (
        <section className="mb-5">
          <h2 className="mb-2 text-sm font-bold text-slate-400">שחרור</h2>
          <ul className="space-y-2">
            {workout.cooldown.map((b, i) => (
              <BlockRow key={`c${i}`} block={b} />
            ))}
          </ul>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md p-4">
        <button
          className="btn-primary w-full text-lg"
          disabled={locked}
          onClick={() => navigate(`/workout/${dayNum}`)}
        >
          {status === 'completed' ? 'התאמן שוב' : locked ? '🔒 נעול' : 'התחל אימון'}
        </button>
      </div>
    </div>
  )
}
