import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { computeStats } from '@/lib/progress'
import { computeBadges } from '@/lib/achievements'
import WeightChart from '@/components/WeightChart'
import ProgressPhotos from '@/components/ProgressPhotos'

export default function Progress() {
  const progress = useStore((s) => s.progress)
  const weights = useStore((s) => s.weights)
  const profile = useStore((s) => s.profile)
  const addWeight = useStore((s) => s.addWeight)
  const [w, setW] = useState('')

  const stats = computeStats(progress)
  const badges = computeBadges(progress, weights)
  const earned = badges.filter((b) => b.earned).length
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
    <div className="safe-top px-5 pb-6">
      <h1 className="py-4 text-2xl font-extrabold">ההתקדמות שלך</h1>

      <div className="mb-6 grid grid-cols-2 gap-3">
        <div className="card text-center">
          <div className="text-3xl font-extrabold text-brand">{stats.completedCount}</div>
          <div className="text-xs text-slate-400">אימונים הושלמו</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-extrabold text-brand">🔥 {stats.streak}</div>
          <div className="text-xs text-slate-400">רצף ימים</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-extrabold text-brand">{stats.totalMinutes}</div>
          <div className="text-xs text-slate-400">דקות אימון</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-extrabold text-brand">{stats.percent}%</div>
          <div className="text-xs text-slate-400">מהאתגר</div>
        </div>
      </div>

      {/* מעקב משקל */}
      <section className="card mb-6">
        <h2 className="mb-3 text-lg font-bold">מעקב משקל</h2>
        {profile?.startWeightKg && (
          <div className="mb-3 flex items-center justify-around text-center">
            <div>
              <div className="text-xs text-slate-400">התחלה</div>
              <div className="text-xl font-bold">{start?.kg}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">נוכחי</div>
              <div className="text-xl font-bold">{latest?.kg}</div>
            </div>
            <div>
              <div className="text-xs text-slate-400">שינוי</div>
              <div className={`text-xl font-bold ${delta < 0 ? 'text-brand' : 'text-slate-200'}`}>
                {delta > 0 ? '+' : ''}
                {delta}
              </div>
            </div>
          </div>
        )}
        <WeightChart weights={weights} />
        <div className="mt-3 flex gap-2">
          <input
            value={w}
            onChange={(e) => setW(e.target.value.replace(/[^\d.]/g, ''))}
            inputMode="decimal"
            placeholder='משקל היום בק"ג'
            className="flex-1 rounded-2xl bg-ink-900 px-4 py-3 outline-none ring-brand focus:ring-2"
          />
          <button className="btn-primary" onClick={logWeight}>
            שמור
          </button>
        </div>
      </section>

      {/* תגים */}
      <section className="card mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">תגים</h2>
          <span className="text-sm text-slate-400">
            {earned}/{badges.length}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center rounded-2xl p-3 text-center ${
                b.earned ? 'bg-brand/15 ring-1 ring-brand/50' : 'bg-ink-900 opacity-50'
              }`}
            >
              <span className="text-3xl">{b.earned ? b.icon : '🔒'}</span>
              <span className="mt-1 text-xs font-bold">{b.title}</span>
              <span className="mt-0.5 text-[10px] leading-tight text-slate-400">{b.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <ProgressPhotos />
    </div>
  )
}
