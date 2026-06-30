// מודל הנתונים המרכזי של "אתגר 15"

export type ExerciseType = 'reps' | 'time' | 'hold'
export type ExerciseCategory = 'core' | 'upper' | 'lower' | 'cardio' | 'full' | 'mobility'

export interface Exercise {
  id: string
  name: { he: string; en: string }
  category: ExerciseCategory
  muscleGroups: string[]
  type: ExerciseType
  /** מספר חזרות ברירת מחדל אם type === 'reps' */
  defaultReps?: number
  /** משך בשניות אם type === 'time' | 'hold' */
  defaultDuration?: number
  /** טיפים לביצוע נכון */
  formTips: string[]
  /** טעויות נפוצות להימנע מהן */
  commonMistakes: string[]
  /** קליפ וידאו (ברירת מחדל) */
  demoVideoUrl?: string
  /** אנימציית Lottie כ-fallback */
  demoAnimation?: string
  level: 1 | 2 | 3
  /** הפניות ל-id של וריאציה קלה/קשה */
  variations?: { easier?: string; harder?: string }
}

export interface WorkoutBlock {
  exerciseId: string
  sets: number
  /** אם התרגיל מסוג 'reps' */
  reps?: number
  /** אם התרגיל מסוג 'time' | 'hold' (שניות) */
  duration?: number
  /** מנוחה בשניות אחרי הבלוק */
  restAfter: number
}

export interface DayWorkout {
  day: number // 1..28
  title: string
  focus: string
  estimatedMinutes: number
  difficultyLevel: 1 | 2 | 3 | 4
  warmup: WorkoutBlock[]
  main: WorkoutBlock[]
  cooldown: WorkoutBlock[]
}

export type Goal = 'lose_weight' | 'stay_fit' | 'build_strength' | 'tone'
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced'

export interface UserProfile {
  name?: string
  goal: Goal
  fitnessLevel: FitnessLevel
  startWeightKg?: number
  currentWeightKg?: number
  heightCm?: number
  startDate: string // ISO
  units: 'metric' | 'imperial'
  reminders?: { enabled: boolean; time: string }
}

export interface ProgressEntry {
  day: number
  completedAt: string // ISO — קובע אם היום הושלם
  actualDurationSec: number
  perceivedEffort?: 1 | 2 | 3 | 4 | 5
}

export interface WeightEntry {
  date: string // ISO (yyyy-mm-dd)
  kg: number
}

export interface PhotoEntry {
  date: string
  blobId: string
}

export interface Settings {
  voiceCountingEnabled: boolean
  soundEnabled: boolean
  voiceLang: 'he' | 'en'
  /** פתיחת היום הבא רק ביום קלנדרי חדש */
  unlockMode: 'calendar' | 'immediate'
}

export interface AppState {
  profile: UserProfile | null
  onboarded: boolean
  progress: ProgressEntry[]
  weights: WeightEntry[]
  photos: PhotoEntry[]
  settings: Settings
}

/** פריט מנורמל בתור ההפעלה של נגן האימון */
export interface PlayerStep {
  kind: 'exercise' | 'rest' | 'getready'
  phase?: 'warmup' | 'main' | 'cooldown'
  exercise?: Exercise
  block?: WorkoutBlock
  setIndex?: number // 1-based
  totalSets?: number
  durationSec?: number // ל-rest / getready / תרגיל על זמן
  reps?: number
  /** התרגיל הבא בתור — לתצוגה מקדימה במסך מנוחה */
  nextExercise?: Exercise
}
