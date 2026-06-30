import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import type { FitnessLevel, Goal } from '@/types'

const GOALS: { id: Goal; label: string; icon: string }[] = [
  { id: 'lose_weight', label: 'לרזות', icon: '🔥' },
  { id: 'stay_fit', label: 'להישאר בכושר', icon: '💪' },
  { id: 'build_strength', label: 'לבנות כוח', icon: '🏋️' },
  { id: 'tone', label: 'לחטב', icon: '✨' },
]

const LEVELS: { id: FitnessLevel; label: string; desc: string }[] = [
  { id: 'beginner', label: 'מתחיל', desc: 'חוזר לכושר / חדש לגמרי' },
  { id: 'intermediate', label: 'בינוני', desc: 'מתאמן מדי פעם' },
  { id: 'advanced', label: 'מתקדם', desc: 'מתאמן באופן קבוע' },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const completeOnboarding = useStore((s) => s.completeOnboarding)
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState<Goal | null>(null)
  const [level, setLevel] = useState<FitnessLevel | null>(null)
  const [weight, setWeight] = useState('')

  function finish() {
    completeOnboarding({
      name: name.trim() || undefined,
      goal: goal ?? 'stay_fit',
      fitnessLevel: level ?? 'beginner',
      startWeightKg: weight ? Number(weight) : undefined,
      currentWeightKg: weight ? Number(weight) : undefined,
      startDate: new Date().toISOString(),
      units: 'metric',
    })
    navigate('/', { replace: true })
  }

  return (
    <div className="safe-top flex min-h-full flex-col px-6 pb-8">
      <div className="py-6 text-center">
        <div className="mb-2 text-5xl">🏆</div>
        <h1 className="text-2xl font-extrabold">אתגר החודש</h1>
        <p className="text-sm text-slate-400">15 דקות ביום. ללא ציוד. תוצאות אמיתיות.</p>
      </div>

      {/* פסי התקדמות */}
      <div className="mb-6 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-brand' : 'bg-ink-700'}`} />
        ))}
      </div>

      <div className="flex-1">
        {step === 0 && (
          <div className="animate-pop-in">
            <h2 className="mb-4 text-lg font-bold">מה המטרה שלך?</h2>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={`card flex flex-col items-center gap-2 py-6 ${
                    goal === g.id ? 'ring-2 ring-brand' : ''
                  }`}
                >
                  <span className="text-3xl">{g.icon}</span>
                  <span className="font-bold">{g.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-pop-in">
            <h2 className="mb-4 text-lg font-bold">מה רמת הכושר שלך?</h2>
            <div className="space-y-3">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLevel(l.id)}
                  className={`card flex w-full items-center justify-between ${
                    level === l.id ? 'ring-2 ring-brand' : ''
                  }`}
                >
                  <div className="text-right">
                    <p className="font-bold">{l.label}</p>
                    <p className="text-xs text-slate-400">{l.desc}</p>
                  </div>
                  {level === l.id && <span className="text-brand">✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-pop-in space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold">איך קוראים לך? (לא חובה)</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="השם שלך"
                className="w-full rounded-2xl bg-ink-800 px-4 py-3 text-lg outline-none ring-brand focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold">משקל נוכחי בק"ג (לא חובה)</label>
              <input
                value={weight}
                onChange={(e) => setWeight(e.target.value.replace(/[^\d.]/g, ''))}
                inputMode="decimal"
                placeholder="לדוגמה 75"
                className="w-full rounded-2xl bg-ink-800 px-4 py-3 text-lg outline-none ring-brand focus:ring-2"
              />
              <p className="mt-2 text-xs text-slate-500">נשתמש בזה כדי להראות לך התקדמות לאורך הדרך 📈</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-4">
        {step > 0 && (
          <button className="btn-ghost" onClick={() => setStep((s) => s - 1)}>
            הקודם
          </button>
        )}
        {step < 2 ? (
          <button
            className="btn-primary flex-1"
            disabled={(step === 0 && !goal) || (step === 1 && !level)}
            onClick={() => setStep((s) => s + 1)}
          >
            המשך
          </button>
        ) : (
          <button className="btn-primary flex-1" onClick={finish}>
            בואו נתחיל! 🚀
          </button>
        )}
      </div>
    </div>
  )
}
