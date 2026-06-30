import { useState } from 'react'
import { EXERCISES } from '@/data/exercises'
import type { Exercise, ExerciseCategory } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'

const CATEGORIES: { id: ExerciseCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'הכל' },
  { id: 'core', label: 'בטן' },
  { id: 'upper', label: 'עליון' },
  { id: 'lower', label: 'תחתון' },
  { id: 'cardio', label: 'קרדיו' },
  { id: 'full', label: 'גוף מלא' },
  { id: 'mobility', label: 'גמישות' },
]

function ExerciseCard({ ex }: { ex: Exercise }) {
  const [open, setOpen] = useState(false)
  const target = ex.type === 'reps' ? `${ex.defaultReps} חזרות` : `${ex.defaultDuration} שניות`
  return (
    <div className="card !p-4">
      <button className="flex w-full items-center justify-between gap-3" onClick={() => setOpen((o) => !o)}>
        <div className="min-w-0 text-right">
          <p className="truncate font-bold">{ex.name.he}</p>
          <p className="truncate text-xs text-slate-400">{ex.muscleGroups.join(' · ')}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="rounded-full bg-plum-700 px-2.5 py-1 text-xs font-bold text-brand-light">{target}</span>
          <span className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
        </div>
      </button>
      {open && (
        <div className="animate-float-in mt-4 space-y-4 border-t border-white/5 pt-4 text-sm">
          <div>
            <p className="mb-1.5 font-extrabold text-brand-light">איך לבצע נכון</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300 marker:text-flame-gold">
              {ex.formTips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1.5 font-extrabold text-amber-400">טעויות נפוצות</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300 marker:text-amber-400/60">
              {ex.commonMistakes.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Library() {
  const [cat, setCat] = useState<ExerciseCategory | 'all'>('all')
  const list = cat === 'all' ? EXERCISES : EXERCISES.filter((e) => e.category === cat)

  return (
    <div className="safe-top px-5 pb-6">
      <div className="flex items-baseline justify-between py-5">
        <h1 className="text-2xl font-black">ספריית תרגילים</h1>
        <span className="text-sm text-slate-500">{list.length} תרגילים</span>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = cat === c.id
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition active:scale-95 ${
                active ? 'text-[#2a0a1a]' : 'bg-ink-800 text-slate-300'
              }`}
              style={active ? { background: FLAME } : undefined}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <div className="space-y-3">
        {list.map((ex) => (
          <ExerciseCard key={ex.id} ex={ex} />
        ))}
      </div>
    </div>
  )
}

