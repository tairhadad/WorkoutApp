import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { EXERCISE_MAP } from '@/data/exercises'
import { useStore } from '@/store/useStore'
import { getDayStatus } from '@/lib/progress'
import type { WorkoutBlock } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'
const WEEK_THEMES = ['יסודות', 'בנייה', 'אתגר', 'שיא']

function BlockRow({ block, index }: { block: WorkoutBlock; index: number }) {
  const ex = EXERCISE_MAP[block.exerciseId]
  if (!ex) return null
  const isReps = ex.type === 'reps'
  const target = isReps ? `${block.sets} × ${block.reps}` : `${block.sets} × ${block.duration} שנ'`
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-white/5 bg-ink-800 px-3.5 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-plum-700 text-sm font-black text-slate-300">
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold">{ex.name.he}</p>
        <p className="truncate text-xs text-slate-400">{ex.muscleGroups.join(' · ')}</p>
      </div>
      <div className="shrink-0 text-left">
        <div className="text-sm font-extrabold text-brand-light">{target}</div>
        <div className="text-[11px] text-slate-500">{isReps ? 'חזרות' : 'זמן'}</div>
      </div>
    </li>
  )
}

function Section({ label, blocks, startIndex }: { label: string; blocks: WorkoutBlock[]; startIndex: number }) {
  if (!blocks.length) return null
  return (
    <section className="mb-6">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-flame-gold" />
        <h2 className="text-sm font-extrabold text-slate-300">{label}</h2>
        <span className="text-xs text-slate-500">· {blocks.length}</span>
      </div>
      <ul className="space-y-2">
        {blocks.map((b, i) => (
          <BlockRow key={`${label}${i}`} block={b} index={startIndex + i + 1} />
        ))}
      </ul>
    </section>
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
  const completed = status === 'completed'
  const all = [...workout.warmup, ...workout.main, ...workout.cooldown]
  const weekTheme = WEEK_THEMES[Math.ceil(dayNum / 7) - 1] ?? ''
  const mainStart = workout.warmup.length
  const cooldownStart = workout.warmup.length + workout.main.length

  return (
    <div className="safe-top px-5 pb-28">
      <header className="flex items-center gap-3 py-4">
        <button
          className="btn-ghost h-10 w-10 shrink-0 !p-0 text-lg"
          onClick={() => navigate(-1)}
          aria-label="חזרה"
        >
          →
        </button>
        <div
          className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl text-[#2a0a1a] shadow-[0_10px_24px_-10px_rgba(255,90,138,.6)]"
          style={{ background: FLAME }}
        >
          <span className="text-[10px] font-bold leading-none opacity-70">יום</span>
          <span className="text-xl font-black leading-tight">{dayNum}</span>
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-black">{workout.title}</h1>
          <p className="truncate text-sm text-slate-400">
            {weekTheme && <span className="font-bold text-flame-gold">{weekTheme}</span>}
            {weekTheme && ' · '}~{workout.estimatedMinutes} דק' · {all.length} תרגילים
          </p>
        </div>
      </header>

      {completed && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300">
          <span>✓</span> השלמת את האימון הזה — כל הכבוד!
        </div>
      )}

      <Section label="חימום" blocks={workout.warmup} startIndex={0} />
      <Section label="אימון" blocks={workout.main} startIndex={mainStart} />
      <Section label="שחרור" blocks={workout.cooldown} startIndex={cooldownStart} />

      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md bg-gradient-to-t from-ink-900 via-ink-900/95 to-transparent p-4 pt-8">
        <button
          className="btn-primary w-full text-lg"
          disabled={locked}
          onClick={() => navigate(`/workout/${dayNum}`)}
        >
          {completed ? 'התאמן שוב' : locked ? '🔒 נעול' : 'התחל אימון ←'}
        </button>
      </div>
    </div>
  )
}

