// תוכנית 28 הימים — נבנית בהדרגתיות: פוקוס מתחלף שבועי, קושי עולה משבוע לשבוע
import type { DayWorkout, WorkoutBlock } from '@/types'
import { EXERCISE_MAP } from './exercises'

export const PROGRAM_LENGTH = 28

type Focus = 'full' | 'core' | 'lower' | 'upper' | 'cardio' | 'mobility'

// סיבוב פוקוס שבועי (7 ימים). היום השביעי = התאוששות פעילה / גמישות.
const WEEK_FOCUS: Focus[] = ['full', 'core', 'lower', 'upper', 'cardio', 'full', 'mobility']

const FOCUS_TITLE: Record<Focus, string> = {
  full: 'גוף מלא',
  core: 'בטן וליבה',
  lower: 'פלג גוף תחתון',
  upper: 'פלג גוף עליון',
  cardio: 'קרדיו ושריפה',
  mobility: 'התאוששות וגמישות',
}

// בחירת תרגילים מרכזיים לפי פוקוס ורמת קושי (1..4)
const MAIN_BY_FOCUS: Record<Focus, Record<number, string[]>> = {
  full: {
    1: ['squats', 'knee-push-ups', 'glute-bridge', 'plank', 'jumping-jacks'],
    2: ['squats', 'push-ups', 'lunges', 'plank', 'mountain-climbers'],
    3: ['jump-squats', 'push-ups', 'lunges', 'side-plank', 'mountain-climbers'],
    4: ['jump-squats', 'diamond-push-ups', 'jumping-lunges', 'side-plank', 'burpees'],
  },
  core: {
    1: ['crunches', 'dead-bug', 'glute-bridge', 'plank'],
    2: ['bicycle-crunches', 'leg-raises', 'russian-twists', 'plank'],
    3: ['v-ups', 'leg-raises', 'russian-twists', 'flutter-kicks', 'side-plank'],
    4: ['v-ups', 'leg-raises', 'mountain-climbers', 'flutter-kicks', 'side-plank'],
  },
  lower: {
    1: ['squats', 'glute-bridge', 'lunges', 'calf-raises'],
    2: ['squats', 'lunges', 'side-lunges', 'wall-sit', 'calf-raises'],
    3: ['jump-squats', 'lunges', 'side-lunges', 'wall-sit'],
    4: ['jump-squats', 'jumping-lunges', 'side-lunges', 'wall-sit'],
  },
  upper: {
    1: ['knee-push-ups', 'incline-push-ups', 'tricep-dips', 'superman'],
    2: ['push-ups', 'tricep-dips', 'pike-push-ups', 'superman'],
    3: ['push-ups', 'diamond-push-ups', 'pike-push-ups', 'tricep-dips'],
    4: ['diamond-push-ups', 'pike-push-ups', 'push-ups', 'tricep-dips'],
  },
  cardio: {
    1: ['jumping-jacks', 'high-knees', 'march-in-place', 'skater-jumps'],
    2: ['jumping-jacks', 'high-knees', 'mountain-climbers', 'skater-jumps'],
    3: ['skater-jumps', 'mountain-climbers', 'jump-squats', 'high-knees'],
    4: ['burpees', 'skater-jumps', 'mountain-climbers', 'jump-squats'],
  },
  mobility: {
    1: ['cat-cow', 'child-pose', 'cobra-stretch', 'hamstring-stretch', 'quad-stretch'],
    2: ['cat-cow', 'child-pose', 'cobra-stretch', 'hamstring-stretch', 'quad-stretch'],
    3: ['cat-cow', 'child-pose', 'cobra-stretch', 'hamstring-stretch', 'quad-stretch'],
    4: ['cat-cow', 'child-pose', 'cobra-stretch', 'hamstring-stretch', 'quad-stretch'],
  },
}

const WARMUP_POOL = ['march-in-place', 'jumping-jacks', 'arm-circles', 'high-knees', 'hip-circles']
const COOLDOWN_POOL = ['child-pose', 'cobra-stretch', 'hamstring-stretch', 'quad-stretch']

function scaleReps(base: number, level: number): number {
  // L1 ≈ 0.95x, L2 ≈ 1.1x, L3 ≈ 1.25x, L4 ≈ 1.4x
  const factor = 0.8 + 0.15 * level
  return Math.max(6, Math.round((base * factor) / 2) * 2)
}

function scaleDuration(base: number, level: number): number {
  const factor = 0.85 + 0.12 * level
  return Math.max(15, Math.round((base * factor) / 5) * 5)
}

function makeBlock(exerciseId: string, sets: number, level: number, restAfter: number): WorkoutBlock {
  const ex = EXERCISE_MAP[exerciseId]
  if (!ex) throw new Error(`Unknown exercise in program: ${exerciseId}`)
  const block: WorkoutBlock = { exerciseId, sets, restAfter }
  if (ex.type === 'reps') {
    block.reps = scaleReps(ex.defaultReps ?? 12, level)
  } else {
    block.duration = scaleDuration(ex.defaultDuration ?? 30, level)
  }
  return block
}

function estimateMinutes(blocks: WorkoutBlock[]): number {
  let sec = 0
  for (const b of blocks) {
    const ex = EXERCISE_MAP[b.exerciseId]
    const work = ex.type === 'reps' ? (b.reps ?? 12) * 3 : b.duration ?? 30
    sec += b.sets * work + b.sets * 8 // 8 שנ' מעבר בין סטים
    sec += b.restAfter
  }
  return Math.max(8, Math.round(sec / 60))
}

function buildDay(day: number): DayWorkout {
  const weekIndex = Math.floor((day - 1) / 7) // 0..3
  const dayInWeek = (day - 1) % 7 // 0..6
  const focus = WEEK_FOCUS[dayInWeek]
  const level = (weekIndex + 1) as 1 | 2 | 3 | 4

  const isRecovery = focus === 'mobility'
  const mainSets = isRecovery ? 1 : level >= 3 ? 3 : 2
  const restMain = isRecovery ? 5 : Math.max(15, 35 - (level - 1) * 5)

  // חימום: 2 תרגילים מתחלפים לפי היום
  const warmup: WorkoutBlock[] = [
    makeBlock(WARMUP_POOL[day % WARMUP_POOL.length], 1, 1, 10),
    makeBlock(WARMUP_POOL[(day + 2) % WARMUP_POOL.length], 1, 1, 10),
  ]

  const mainIds = MAIN_BY_FOCUS[focus][level]
  const main: WorkoutBlock[] = mainIds.map((id, i) =>
    makeBlock(id, isRecovery ? 1 : mainSets, isRecovery ? 1 : level, i === mainIds.length - 1 ? 20 : restMain),
  )

  // שחרור: 2 מתיחות
  const cooldown: WorkoutBlock[] = isRecovery
    ? []
    : [
        makeBlock(COOLDOWN_POOL[day % COOLDOWN_POOL.length], 1, 1, 5),
        makeBlock(COOLDOWN_POOL[(day + 1) % COOLDOWN_POOL.length], 1, 1, 0),
      ]

  const all = [...warmup, ...main, ...cooldown]

  return {
    day,
    title: `יום ${day} · ${FOCUS_TITLE[focus]}`,
    focus: FOCUS_TITLE[focus],
    estimatedMinutes: estimateMinutes(all),
    difficultyLevel: level,
    warmup,
    main,
    cooldown,
  }
}

export const PROGRAM: DayWorkout[] = Array.from({ length: PROGRAM_LENGTH }, (_, i) => buildDay(i + 1))

export function getDayWorkout(day: number): DayWorkout | undefined {
  return PROGRAM[day - 1]
}
