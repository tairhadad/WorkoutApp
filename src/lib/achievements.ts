// תגים/הישגים — נגזרים מהתקדמות וסטריק
import type { ProgressEntry, WeightEntry } from '@/types'
import { computeStats } from './progress'

export interface Badge {
  id: string
  icon: string
  title: string
  desc: string
  earned: boolean
}

export function computeBadges(progress: ProgressEntry[], weights: WeightEntry[]): Badge[] {
  const { completedCount, streak } = computeStats(progress)
  const lostWeight =
    weights.length >= 2 && weights[weights.length - 1].kg < weights[0].kg

  const list: Badge[] = [
    { id: 'first', icon: '🎯', title: 'הצעד הראשון', desc: 'השלמת אימון ראשון', earned: completedCount >= 1 },
    { id: 'streak3', icon: '🔥', title: 'רצף 3', desc: '3 ימים ברצף', earned: streak >= 3 },
    { id: 'week1', icon: '⭐', title: 'שבוע ראשון', desc: '7 אימונים הושלמו', earned: completedCount >= 7 },
    { id: 'streak7', icon: '🔥', title: 'רצף שבוע', desc: '7 ימים ברצף', earned: streak >= 7 },
    { id: 'ten', icon: '💪', title: 'עשירייה', desc: '10 אימונים הושלמו', earned: completedCount >= 10 },
    { id: 'halfway', icon: '🌗', title: 'חצי דרך', desc: '14 אימונים הושלמו', earned: completedCount >= 14 },
    { id: 'lost', icon: '📉', title: 'יורד במשקל', desc: 'ירדת מתחת למשקל ההתחלה', earned: lostWeight },
    { id: 'streak14', icon: '🚀', title: 'רצף שבועיים', desc: '14 ימים ברצף', earned: streak >= 14 },
    { id: 'finisher', icon: '🏆', title: 'סיימת את האתגר!', desc: 'כל 28 הימים', earned: completedCount >= 28 },
  ]
  return list
}
