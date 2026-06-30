import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import type { FitnessLevel, Goal } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'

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
      <div className="py-7 text-center">
        <div
          className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-[26px] text-4xl shadow-[0_16px_36px_-12px_rgba(255,90,138,.55)]"
          style={{ background: FLAME }}
        >
          🏆
        </div>
        <h1 className="text-3xl font-black">אתגר החודש</h1>
        <p className="mt-1.5 text-sm text-slate-400">15 דקות ביום · ללא ציוד · תוצאות אמיתיות</p>
      </div>

      {/* פסי התקדמות */}
      <div className="mb-7 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all ${i <= step ? '' : 'bg-ink-700'}`}
            style={i <= step ? { background: FLAME } : undefined}
          />
        ))}
      </div>

      <div className="flex-1">
        {step === 0 && (
          <div className="animate-float-in">
            <h2 className="mb-5 text-xl font-extrabold">מה המטרה שלך?</h2>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map((g) => {
                const active = goal === g.id
                return (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`card flex flex-col items-center gap-3 py-7 transition ${
                      active ? 'ring-2 ring-flame-pink' : ''
                    }`}
                  >
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl transition"
                      style={active ? { background: FLAME } : { background: '#3a2240' }}
                    >
                      {g.icon}
                    </span>
                    <span className="font-bold">{g.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-float-in">
            <h2 className="mb-5 text-xl font-extrabold">מה רמת הכושר שלך?</h2>
            <div className="space-y-3">
              {LEVELS.map((l) => {
                const active = level === l.id
                return (
                  <button
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`card flex w-full items-center justify-between transition ${
                      active ? 'ring-2 ring-flame-pink' : ''
                    }`}
                  >
                    <div className="text-right">
                      <p className="text-lg font-bold">{l.label}</p>
                      <p className="text-xs text-slate-400">{l.desc}</p>
                    </div>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-black transition ${
                        active ? 'text-[#2a0a1a]' : 'text-slate-500'
                      }`}
                      style={active ? { background: FLAME } : { background: '#3a2240' }}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-float-in space-y-5">
            <h2 className="text-xl font-extrabold">קצת עליך</h2>
            <div>
              <label className="mb-2 block text-sm font-bold">איך קוראים לך? (לא חובה)</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="השם שלך"
                className="w-full rounded-2xl border border-white/5 bg-ink-800 px-4 py-3.5 text-lg outline-none ring-flame-pink transition focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold">משקל נוכחי בק"ג (לא חובה)</label>
              <input
                value={weight}
                onChange={(e) => setWeight(e.target.value.replace(/[^\d.]/g, ''))}
                inputMode="decimal"
                placeholder="לדוגמה 75"
                className="w-full rounded-2xl border border-white/5 bg-ink-800 px-4 py-3.5 text-lg outline-none ring-flame-pink transition focus:ring-2"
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

