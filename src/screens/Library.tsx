import { useState } from 'react'
import { EXERCISES } from '@/data/exercises'
import type { Exercise, ExerciseCategory } from '@/types'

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
  const target =
    ex.type === 'reps' ? `${ex.defaultReps} חזרות` : `${ex.defaultDuration} שניות`
  return (
    <div className="card">
      <button className="flex w-full items-center justify-between" onClick={() => setOpen((o) => !o)}>
        <div className="text-right">
          <p className="font-bold">{ex.name.he}</p>
          <p className="text-xs text-slate-400">
            {ex.muscleGroups.join(' · ')} · {target}
          </p>
        </div>
        <span className="text-slate-500">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="mt-4 space-y-3 border-t border-ink-700 pt-4 text-sm">
          <div>
            <p className="mb-1 font-bold text-brand">איך לבצע נכון</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300">
              {ex.formTips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-bold text-amber-400">טעויות נפוצות</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300">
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
      <h1 className="py-4 text-2xl font-extrabold">ספריית תרגילים</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
              cat === c.id ? 'bg-brand text-ink-900' : 'bg-ink-800 text-slate-300'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {list.map((ex) => (
          <ExerciseCard key={ex.id} ex={ex} />
        ))}
      </div>
    </div>
  )
}
