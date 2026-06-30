// בניית רצף הצעדים של נגן האימון מתוך אימון יומי
import type { DayWorkout, PlayerStep, WorkoutBlock } from '@/types'
import { EXERCISE_MAP } from '@/data/exercises'

const GET_READY_SEC = 5
const INTER_SET_REST = 15 // מנוחה בין סטים של אותו תרגיל

interface PhasedBlock {
  block: WorkoutBlock
  phase: 'warmup' | 'main' | 'cooldown'
}

export function buildSteps(workout: DayWorkout): PlayerStep[] {
  const blocks: PhasedBlock[] = [
    ...workout.warmup.map((block) => ({ block, phase: 'warmup' as const })),
    ...workout.main.map((block) => ({ block, phase: 'main' as const })),
    ...workout.cooldown.map((block) => ({ block, phase: 'cooldown' as const })),
  ]

  const steps: PlayerStep[] = [{ kind: 'getready', durationSec: GET_READY_SEC }]

  blocks.forEach(({ block, phase }) => {
    const ex = EXERCISE_MAP[block.exerciseId]
    if (!ex) return
    for (let set = 1; set <= block.sets; set++) {
      steps.push({
        kind: 'exercise',
        phase,
        exercise: ex,
        block,
        setIndex: set,
        totalSets: block.sets,
        durationSec: ex.type === 'reps' ? undefined : block.duration,
        reps: ex.type === 'reps' ? block.reps : undefined,
      })
      const isLastSet = set === block.sets
      const restDur = isLastSet ? block.restAfter : INTER_SET_REST
      if (restDur > 0) {
        steps.push({ kind: 'rest', durationSec: restDur })
      }
    }
  })

  // הסרת מנוחה אחרונה (אין מנוחה אחרי הצעד האחרון)
  while (steps.length && steps[steps.length - 1].kind === 'rest') {
    steps.pop()
  }

  // צירוף "הבא בתור" לכל צעד מנוחה
  for (let i = 0; i < steps.length; i++) {
    if (steps[i].kind === 'rest') {
      const next = steps.slice(i + 1).find((s) => s.kind === 'exercise')
      if (next?.exercise) steps[i].nextExercise = next.exercise
    }
  }

  return steps
}

export function countExerciseSteps(steps: PlayerStep[]): number {
  return steps.filter((s) => s.kind === 'exercise').length
}
