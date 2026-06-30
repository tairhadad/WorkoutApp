// לוגיקת פתיחת ימים, סטריק והתקדמות
import type { ProgressEntry, Settings } from '@/types'
import { PROGRAM_LENGTH } from '@/data/program'

export type DayStatus = 'completed' | 'unlocked' | 'locked'

function dateKey(iso: string): string {
  return iso.slice(0, 10)
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

/** היום הנוכחי באתגר = מספר הימים שהושלמו + 1 */
export function currentDay(progress: ProgressEntry[]): number {
  const completed = progress.length
  return Math.min(completed + 1, PROGRAM_LENGTH)
}

/** האם המשתמש כבר התאמן היום (קלנדרי) */
export function didWorkoutToday(progress: ProgressEntry[]): boolean {
  const t = todayKey()
  return progress.some((p) => dateKey(p.completedAt) === t)
}

export function isDayCompleted(day: number, progress: ProgressEntry[]): boolean {
  return progress.some((p) => p.day === day)
}

export function getDayStatus(
  day: number,
  progress: ProgressEntry[],
  settings: Settings,
): DayStatus {
  if (isDayCompleted(day, progress)) return 'completed'

  const next = currentDay(progress)
  if (day !== next) return 'locked'

  // היום הבא בתור
  if (settings.unlockMode === 'immediate') return 'unlocked'

  // מצב קלנדרי: היום הראשון תמיד פתוח; אחרת — רק אם לא התאמנו עדיין היום
  if (progress.length === 0) return 'unlocked'
  return didWorkoutToday(progress) ? 'locked' : 'unlocked'
}

/** סטריק = רצף ימים קלנדריים עוקבים עם השלמה, עד היום/אתמול */
export function currentStreak(progress: ProgressEntry[]): number {
  if (progress.length === 0) return 0
  const days = new Set(progress.map((p) => dateKey(p.completedAt)))
  let streak = 0
  const d = new Date()
  // אם לא התאמנו היום, מתחילים לספור מאתמול (הסטריק עדיין בתוקף)
  if (!days.has(d.toISOString().slice(0, 10))) {
    d.setDate(d.getDate() - 1)
  }
  while (days.has(d.toISOString().slice(0, 10))) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

export interface ProgressStats {
  completedCount: number
  totalDays: number
  percent: number
  streak: number
  totalMinutes: number
}

export function computeStats(progress: ProgressEntry[]): ProgressStats {
  const completedCount = progress.length
  const totalSec = progress.reduce((s, p) => s + p.actualDurationSec, 0)
  return {
    completedCount,
    totalDays: PROGRAM_LENGTH,
    percent: Math.round((completedCount / PROGRAM_LENGTH) * 100),
    streak: currentStreak(progress),
    totalMinutes: Math.round(totalSec / 60),
  }
}
