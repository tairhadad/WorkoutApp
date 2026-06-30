import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { useStore } from '@/store/useStore'
import { buildSteps, countExerciseSteps } from '@/lib/playerSteps'
import ExerciseDemo from '@/components/ExerciseDemo'
import ExerciseAnimation from '@/components/ExerciseAnimation'
import ProgressRing from '@/components/ProgressRing'
import { finishBeep, goBeep, speak, speakNumber, tickBeep, unlockAudio } from '@/lib/audio'

function fmt(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Workout() {
  const { day } = useParams()
  const navigate = useNavigate()
  const dayNum = Number(day)
  const workout = getDayWorkout(dayNum)
  const settings = useStore((s) => s.settings)
  const markDayComplete = useStore((s) => s.markDayComplete)

  const steps = useMemo(() => (workout ? buildSteps(workout) : []), [workout])
  const totalExercises = useMemo(() => countExerciseSteps(steps), [steps])

  const [idx, setIdx] = useState(0)
  const [running, setRunning] = useState(true)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [effort, setEffort] = useState<number | null>(null)
  const startRef = useRef<number>(Date.now())

  const step = steps[idx]

  // שחרור ה-AudioContext בכניסה לאימון (אחרי מחוות הניווט מהמסך הקודם)
  useEffect(() => {
    unlockAudio()
  }, [])

  const advance = useCallback(() => {
    setIdx((i) => {
      if (i >= steps.length - 1) {
        setFinished(true)
        return i
      }
      return i + 1
    })
  }, [steps.length])

  // אתחול צעד חדש: קביעת טיימר + הכרזה קולית
  useEffect(() => {
    if (!step || finished) return
    setTimeLeft(step.durationSec ?? null)
    if (!settings.voiceCountingEnabled) return
    if (step.kind === 'getready') {
      speak('מתכוננים', settings.voiceLang)
    } else if (step.kind === 'exercise' && step.exercise) {
      const target =
        step.reps != null
          ? `${step.reps} חזרות`
          : `${step.durationSec} שניות`
      speak(`${step.exercise.name.he}, ${target}`, settings.voiceLang)
    } else if (step.kind === 'rest') {
      const next = step.nextExercise ? `. הבא: ${step.nextExercise.name.he}` : ''
      speak(`מנוחה${next}`, settings.voiceLang)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, finished])

  // טיק שנייה
  useEffect(() => {
    if (finished || !running || timeLeft === null) return
    const id = setInterval(() => setTimeLeft((t) => (t === null ? null : t - 1)), 1000)
    return () => clearInterval(id)
  }, [running, finished, timeLeft === null, idx])

  // תגובה לערך הטיימר: ביפים, ספירה קולית, מעבר אוטומטי
  useEffect(() => {
    if (timeLeft === null || finished) return
    if (timeLeft <= 0) {
      if (settings.soundEnabled) goBeep()
      advance()
      return
    }
    if (timeLeft <= 3) {
      if (settings.soundEnabled) tickBeep()
      if (step?.kind === 'getready' && settings.voiceCountingEnabled) {
        speakNumber(timeLeft, settings.voiceLang)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft])

  if (!workout) return <div className="p-6 text-center text-slate-400">יום לא נמצא</div>

  // ===== מסך סיום =====
  if (finished) {
    const elapsed = Math.round((Date.now() - startRef.current) / 1000)
    function done() {
      markDayComplete(dayNum, elapsed, (effort as 1 | 2 | 3 | 4 | 5) ?? undefined)
      if (settings.soundEnabled) finishBeep()
      navigate('/', { replace: true })
    }
    return (
      <div className="safe-top flex min-h-full flex-col items-center justify-center px-6 text-center">
        <div className="mb-3 animate-pop-in text-7xl">🎉</div>
        <h1 className="mb-1 text-3xl font-extrabold">כל הכבוד!</h1>
        <p className="mb-8 text-slate-400">סיימת את {workout.title}</p>
        <div className="mb-8 grid w-full max-w-xs grid-cols-2 gap-3">
          <div className="card text-center">
            <div className="text-3xl font-extrabold text-brand">{fmt(elapsed)}</div>
            <div className="text-xs text-slate-400">זמן אימון</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-extrabold text-brand">{totalExercises}</div>
            <div className="text-xs text-slate-400">תרגילים</div>
          </div>
        </div>
        <p className="mb-2 text-sm text-slate-400">איך הרגשת?</p>
        <div className="mb-8 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setEffort(n)}
              className={`h-11 w-11 rounded-full text-lg transition ${
                effort === n ? 'bg-brand text-ink-900' : 'bg-ink-800'
              }`}
            >
              {['😣', '😅', '🙂', '💪', '🔥'][n - 1]}
            </button>
          ))}
        </div>
        <button className="btn-primary w-full max-w-xs text-lg" onClick={done}>
          סיום ושמירה
        </button>
      </div>
    )
  }

  if (!step) return null

  const isRest = step.kind === 'rest'
  const isGetReady = step.kind === 'getready'
  const isExercise = step.kind === 'exercise'
  const isReps = isExercise && step.reps != null
  const exNumber = steps.slice(0, idx + 1).filter((s) => s.kind === 'exercise').length

  const ringPercent =
    step.durationSec && timeLeft != null ? (timeLeft / step.durationSec) * 100 : 0

  function onPrimary() {
    unlockAudio()
    advance()
  }
  function quit() {
    if (confirm('לצאת מהאימון? ההתקדמות באימון הזה לא תישמר.')) navigate('/', { replace: true })
  }

  return (
    <div className="safe-top flex min-h-full flex-col px-5 pb-6">
      {/* כותרת + פס התקדמות */}
      <header className="flex items-center gap-3 py-3">
        <button className="text-2xl text-slate-400" onClick={quit} aria-label="יציאה">
          ✕
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-800">
          <div
            className="h-full transition-all"
            style={{ width: `${(exNumber / totalExercises) * 100}%`, background: 'linear-gradient(90deg, #ffc24d, #ff5a8a)' }}
          />
        </div>
        <span className="text-sm text-slate-400">
          {Math.min(exNumber, totalExercises)}/{totalExercises}
        </span>
      </header>

      {/* ===== מנוחה ===== */}
      {isRest ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="mb-2 text-lg font-bold text-slate-300">מנוחה</p>
          <ProgressRing percent={ringPercent} size={170} stroke={12}>
            <div className="text-5xl font-extrabold">{timeLeft}</div>
            <div className="text-xs text-slate-400">שניות</div>
          </ProgressRing>
          {step.nextExercise && (
            <div className="mt-8 w-full max-w-xs rounded-3xl bg-ink-800 p-4">
              <p className="mb-2 text-xs text-slate-400">הבא בתור</p>
              <div className="flex items-center gap-3">
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-ink-900">
                  <ExerciseAnimation exerciseId={step.nextExercise.id} />
                </div>
                <p className="text-lg font-bold">{step.nextExercise.name.he}</p>
              </div>
            </div>
          )}
          <div className="mt-8 flex w-full max-w-xs gap-3">
            <button
              className="btn-ghost flex-1"
              onClick={() => setTimeLeft((t) => (t ?? 0) + 20)}
            >
              +20 שנ'
            </button>
            <button className="btn-primary flex-1" onClick={onPrimary}>
              דלג למנוחה ⏭
            </button>
          </div>
        </div>
      ) : (
        /* ===== הכנה / תרגיל ===== */
        <div className="flex flex-1 flex-col">
          {isGetReady ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <p className="mb-4 text-xl font-bold text-slate-300">מתכוננים…</p>
              <div className="text-8xl font-extrabold text-brand">{timeLeft}</div>
              {steps[1]?.exercise && (
                <p className="mt-6 text-slate-400">
                  ראשון: <span className="font-bold text-slate-200">{steps[1].exercise.name.he}</span>
                </p>
              )}
            </div>
          ) : (
            <>
              {/* הדגמה */}
              <div className="relative mt-2 aspect-square w-full overflow-hidden rounded-3xl bg-ink-800">
                <ExerciseDemo exercise={step.exercise!} />
                {(step.totalSets ?? 1) > 1 && (
                  <span className="absolute left-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-sm font-bold">
                    סט {step.setIndex}/{step.totalSets}
                  </span>
                )}
                <span className="absolute right-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs text-slate-300">
                  {step.phase === 'warmup' ? 'חימום' : step.phase === 'cooldown' ? 'שחרור' : 'אימון'}
                </span>
              </div>

              {/* שם + יעד */}
              <div className="mt-5 text-center">
                <h1 className="text-2xl font-extrabold">{step.exercise!.name.he}</h1>
                {isReps ? (
                  <div className="mt-3">
                    <span className="text-6xl font-extrabold text-brand">{step.reps}</span>
                    <span className="mr-2 text-xl text-slate-400">חזרות</span>
                  </div>
                ) : (
                  <div className="mt-3 flex justify-center">
                    <ProgressRing percent={ringPercent} size={120} stroke={10}>
                      <div className="text-3xl font-extrabold">{timeLeft}</div>
                    </ProgressRing>
                  </div>
                )}
              </div>

              {/* טיפ ביצוע */}
              {step.exercise!.formTips[0] && (
                <p className="mx-auto mt-4 max-w-xs text-center text-sm text-slate-400">
                  💡 {step.exercise!.formTips[0]}
                </p>
              )}
            </>
          )}

          {/* בקרות */}
          {!isGetReady && (
            <div className="mt-auto flex items-center gap-3 pt-6">
              <button
                className="btn-ghost"
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx <= 1}
                aria-label="הקודם"
              >
                ⏮
              </button>
              <button className="btn-ghost" onClick={() => setRunning((r) => !r)}>
                {running ? '⏸ השהה' : '▶️ המשך'}
              </button>
              <button className="btn-primary flex-1 text-lg" onClick={onPrimary}>
                {isReps ? 'סיימתי ✓' : 'דלג ⏭'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

