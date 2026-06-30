# משימה ל-Claude Code — הטמעת עיצוב "Plum Sunset" על אתגר 15

> מסמך זה מיועד ל-Claude Code שירוץ מקומית על `C:\Projects\Fitness`.
> מקור האמת לעיצוב: **DESIGN_BRIEF.md** (בשורש הפרויקט). קרא אותו קודם.

## מה לעשות
החלף את התוכן של 11 הקבצים הבאים בדיוק בתוכן שמופיע למטה. כל קובץ מובא במלואו — פשוט שכתב את הקובץ הקיים בתוכן החדש.

## כללי ברזל (חובה)
- **עיצוב/UI בלבד.** אל תיגע בלוגיקה: `src/store/useStore.ts`, `src/data/`, `src/lib/progress.ts`, `src/lib/db.ts`, `src/lib/audio.ts`, `src/types/` — לא משתנים.
- שמור על **RTL**, **mobile-first** ו-`max-w-md`.
- אחרי השינויים הרץ `npm run build` כדי לוודא ש-TypeScript נקי (הפרויקט עם `strict` + `noUnusedLocals`). אסור להשאיר imports/משתנים לא בשימוש.
- אל תשנה את `Workout.tsx` מעבר ל-placeholder המעוצב — נגן האימון המלא הוא Phase 2 (ראה DESIGN_BRIEF.md §8).

## רשימת הקבצים
- `tailwind.config.js`
- `src/index.css`
- `src/components/ProgressRing.tsx`
- `src/components/BottomNav.tsx`
- `src/screens/Home.tsx`
- `src/screens/Onboarding.tsx`
- `src/screens/DayPreview.tsx`
- `src/screens/Progress.tsx`
- `src/screens/Library.tsx`
- `src/screens/Settings.tsx`
- `src/screens/Workout.tsx`

---

## `tailwind.config.js`

~~~~js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // אקסנט אש "Plum Sunset" — זהב → אש → ורוד
        brand: {
          DEFAULT: '#ff6a2e',
          dark: '#e2521f',
          light: '#ff8a4d',
        },
        flame: {
          DEFAULT: '#ff6a2e',
          gold: '#ffc24d',
          pink: '#ff5a8a',
        },
        // רקע שזיף עמוק (מוגדר גם כ-ink לתאימות לאחור)
        plum: {
          950: '#160d1d',
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
          600: '#4d2f54',
        },
        ink: {
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
        },
        // אפורים "מחוממים" כדי שטקסט עמום ישב יפה על שזיף
        slate: {
          100: '#f7eef4',
          200: '#e7dced',
          300: '#cdbcd2',
          400: '#a594ad',
          500: '#86768e',
          600: '#6b5d72',
        },
      },
      fontFamily: {
        sans: ['Heebo', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'float-in': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,90,138,.5), 0 0 18px rgba(255,90,138,.4)' },
          '50%': { boxShadow: '0 0 0 5px rgba(255,90,138,0), 0 0 28px rgba(255,90,138,.65)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.25s ease-out',
        'float-in': 'float-in 0.4s ease-out both',
        'pulse-ring': 'pulse-ring 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

~~~~

## `src/index.css`

~~~~css
@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html,
body,
#root {
  height: 100%;
}

body {
  margin: 0;
  background: #1c1226;
  color: #f7eef4;
  font-family: 'Heebo', system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior-y: none;
}

/* רקע שזיף עם זוהר אש עדין בראש המסך */
#root {
  background:
    radial-gradient(120% 60% at 50% -10%, #2a1830 0%, transparent 55%),
    #1c1226;
}

/* אזור בטוח לטלפונים עם notch */
.safe-top {
  padding-top: env(safe-area-inset-top);
}
.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

@layer components {
  .btn {
    @apply inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold transition active:scale-95;
  }
  .btn-primary {
    @apply btn text-[#2a0a1a];
    background-image: linear-gradient(135deg, #ffc24d, #ff5a8a);
    box-shadow: 0 12px 28px -12px rgba(255, 90, 138, 0.6);
  }
  .btn-primary:hover {
    filter: brightness(1.05);
  }
  .btn-primary:disabled {
    @apply opacity-40;
    box-shadow: none;
  }
  .btn-ghost {
    @apply btn bg-ink-800 text-slate-100 hover:bg-ink-700;
  }
  .card {
    @apply rounded-3xl bg-ink-800 p-5;
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 0 18px 40px -24px rgba(0, 0, 0, 0.7);
  }
}

/* טקסט בגרדיינט אש — לכותרות מודגשות */
.flame-text {
  background-image: linear-gradient(135deg, #ffc24d, #ff5a8a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

~~~~

## `src/components/ProgressRing.tsx`

~~~~tsx
interface Props {
  percent: number
  size?: number
  stroke?: number
  children?: React.ReactNode
}

export default function ProgressRing({ percent, size = 120, stroke = 10, children }: Props) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (Math.min(100, Math.max(0, percent)) / 100) * c
  const gid = `ringGrad-${size}-${stroke}`
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffc24d" />
            <stop offset="55%" stopColor="#ff7a3d" />
            <stop offset="100%" stopColor="#ff5a8a" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#3a2240" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

~~~~

## `src/components/BottomNav.tsx`

~~~~tsx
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

~~~~

## `src/screens/Home.tsx`

~~~~tsx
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
          <h1 className="text-2xl font-black tracking-tight">אתגר 15</h1>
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

~~~~

## `src/screens/Onboarding.tsx`

~~~~tsx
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

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'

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
        <h1 className="text-3xl font-black">
          אתגר <span className="flame-text">15</span>
        </h1>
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

~~~~

## `src/screens/DayPreview.tsx`

~~~~tsx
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

~~~~

## `src/screens/Progress.tsx`

~~~~tsx
import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { computeStats } from '@/lib/progress'
import ProgressRing from '@/components/ProgressRing'

export default function Progress() {
  const progress = useStore((s) => s.progress)
  const weights = useStore((s) => s.weights)
  const profile = useStore((s) => s.profile)
  const addWeight = useStore((s) => s.addWeight)
  const [w, setW] = useState('')

  const stats = computeStats(progress)
  const latest = weights[weights.length - 1]
  const start = weights[0]
  const delta = latest && start ? +(latest.kg - start.kg).toFixed(1) : 0

  function logWeight() {
    const v = Number(w)
    if (v > 0) {
      addWeight(v)
      setW('')
    }
  }

  return (
    <div className="safe-top px-5 pb-8">
      <h1 className="py-5 text-2xl font-black">ההתקדמות שלך</h1>

      {/* כרטיס סיכום עם טבעת */}
      <section className="card mb-6 flex items-center gap-5 bg-gradient-to-b from-plum-700/40 to-ink-800">
        <ProgressRing percent={stats.percent} size={116} stroke={10}>
          <div className="text-2xl font-black leading-none">
            {stats.percent}
            <span className="text-sm">%</span>
          </div>
          <div className="text-[10px] text-slate-400">מהאתגר</div>
        </ProgressRing>
        <div className="flex-1">
          <p className="text-lg font-extrabold">
            {stats.completedCount} <span className="text-slate-400">מתוך {stats.totalDays}</span>
          </p>
          <p className="mb-3 text-xs text-slate-500">אימונים הושלמו</p>
          <div className="flex gap-2">
            <div className="flex-1 rounded-xl bg-plum-700/50 px-3 py-2 text-center">
              <div className="text-lg font-black text-flame-pink">🔥 {stats.streak}</div>
              <div className="text-[10px] text-slate-400">רצף ימים</div>
            </div>
            <div className="flex-1 rounded-xl bg-plum-700/50 px-3 py-2 text-center">
              <div className="text-lg font-black text-brand">{stats.totalMinutes}</div>
              <div className="text-[10px] text-slate-400">דקות אימון</div>
            </div>
          </div>
        </div>
      </section>

      {/* מעקב משקל */}
      <section className="card mb-6">
        <h2 className="mb-4 text-lg font-extrabold">מעקב משקל</h2>
        {profile?.startWeightKg ? (
          <div className="mb-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">התחלה</div>
              <div className="text-xl font-black">{start?.kg}</div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">נוכחי</div>
              <div className="text-xl font-black">{latest?.kg}</div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">שינוי</div>
              <div className={`text-xl font-black ${delta < 0 ? 'text-emerald-400' : delta > 0 ? 'text-flame-pink' : 'text-slate-200'}`}>
                {delta > 0 ? '+' : ''}
                {delta}
              </div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
          </div>
        ) : (
          <p className="mb-5 text-sm text-slate-400">הוסף משקל כדי להתחיל לעקוב 📈</p>
        )}
        <div className="flex gap-2">
          <input
            value={w}
            onChange={(e) => setW(e.target.value.replace(/[^\d.]/g, ''))}
            inputMode="decimal"
            placeholder='משקל היום בק"ג'
            className="flex-1 rounded-2xl border border-white/5 bg-plum-900 px-4 py-3 outline-none ring-flame-pink transition focus:ring-2"
          />
          <button className="btn-primary" onClick={logWeight}>
            שמור
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500">גרף מגמה מלא + תגים + לפני/אחרי יתווספו ב-Phase 4.</p>
      </section>
    </div>
  )
}

~~~~

## `src/screens/Library.tsx`

~~~~tsx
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
    <div className="safe-top px-5 pb-8">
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

~~~~

## `src/screens/Settings.tsx`

~~~~tsx
import { useStore } from '@/store/useStore'

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="relative h-7 w-12 shrink-0 rounded-full transition"
      style={on ? { background: 'linear-gradient(135deg, #ffc24d, #ff5a8a)' } : { background: '#3a2240' }}
      role="switch"
      aria-checked={on}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
          on ? 'right-1' : 'right-6'
        }`}
      />
    </button>
  )
}

function Row({
  title,
  desc,
  on,
  onChange,
}: {
  title: string
  desc: string
  on: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="font-bold">{title}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  )
}

export default function Settings() {
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)
  const resetAll = useStore((s) => s.resetAll)

  function confirmReset() {
    if (confirm('לאפס את כל ההתקדמות והנתונים? פעולה זו בלתי הפיכה.')) {
      resetAll()
      location.href = '/'
    }
  }

  return (
    <div className="safe-top px-5 pb-8">
      <h1 className="py-5 text-2xl font-black">הגדרות</h1>

      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">שמע וקול</p>
      <div className="card mb-5 divide-y divide-white/5 !py-1">
        <Row
          title="ספירה קולית בעברית"
          desc="קול סופר איתך חזרות וזמן"
          on={settings.voiceCountingEnabled}
          onChange={(v) => updateSettings({ voiceCountingEnabled: v })}
        />
        <Row
          title="צלילי טיימר"
          desc="ביפים בספירה לאחור ובמעברים"
          on={settings.soundEnabled}
          onChange={(v) => updateSettings({ soundEnabled: v })}
        />
      </div>

      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">אימון</p>
      <div className="card mb-6 !py-1">
        <Row
          title="פתיחת יום מיידית"
          desc={
            settings.unlockMode === 'calendar'
              ? 'כבוי — יום נפתח רק ביום קלנדרי חדש'
              : 'דלוק — אפשר לעשות כמה ימים ברצף'
          }
          on={settings.unlockMode === 'immediate'}
          onChange={(v) => updateSettings({ unlockMode: v ? 'immediate' : 'calendar' })}
        />
      </div>

      <button
        className="w-full rounded-2xl border border-red-400/20 bg-red-400/10 px-5 py-3.5 font-bold text-red-400 transition active:scale-95"
        onClick={confirmReset}
      >
        איפוס כל הנתונים
      </button>

      <p className="mt-6 text-center text-xs text-slate-600">אתגר 15 · גרסה 0.1.0</p>
    </div>
  )
}

~~~~

## `src/screens/Workout.tsx`

~~~~tsx
import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { useStore } from '@/store/useStore'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'
const WEEK_THEMES = ['יסודות', 'בנייה', 'אתגר', 'שיא']

// placeholder — נגן האימון המלא ייבנה ב-Phase 2 (ראה DESIGN_BRIEF.md §8).
// בינתיים מאפשר לסמן יום כהושלם כדי לבדוק את זרימת הפתיחה.
export default function Workout() {
  const { day } = useParams()
  const navigate = useNavigate()
  const dayNum = Number(day)
  const workout = getDayWorkout(dayNum)
  const markDayComplete = useStore((s) => s.markDayComplete)

  if (!workout) return <div className="p-6 text-center text-slate-400">יום לא נמצא</div>

  const weekTheme = WEEK_THEMES[Math.ceil(dayNum / 7) - 1] ?? ''

  function finish() {
    markDayComplete(dayNum, workout!.estimatedMinutes * 60)
    navigate('/', { replace: true })
  }

  return (
    <div className="safe-top flex min-h-full flex-col items-center justify-center px-6 text-center">
      <div
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-[28px] text-5xl shadow-[0_18px_40px_-14px_rgba(255,90,138,.55)]"
        style={{ background: FLAME }}
      >
        🏗️
      </div>
      <p className="mb-1 text-sm font-bold text-flame-gold">{weekTheme} · יום {dayNum}</p>
      <h1 className="mb-3 text-2xl font-black">{workout.title}</h1>
      <p className="mb-8 max-w-xs text-sm leading-relaxed text-slate-400">
        נגן האימון המודרך — הדגמת תרגיל inline, ספירה קולית, מנוחה ומעברים — ייבנה בשלב הבא (Phase 2).
      </p>
      <button className="btn-primary w-full max-w-xs text-lg" onClick={finish}>
        סמן יום כהושלם (לבדיקה)
      </button>
      <button className="btn-ghost mt-3 w-full max-w-xs" onClick={() => navigate(-1)}>
        חזרה
      </button>
    </div>
  )
}

~~~~

---

*נוצר אוטומטית מתוך הקבצים שעוצבו. כל שינוי עתידי — התיישר לפי DESIGN_BRIEF.md.*
