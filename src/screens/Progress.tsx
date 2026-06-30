import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { computeStats } from '@/lib/progress'
import { computeBadges } from '@/lib/achievements'
import WeightChart from '@/components/WeightChart'
import ProgressPhotos from '@/components/ProgressPhotos'
import ProgressRing from '@/components/ProgressRing'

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
        {profile?.startWeightKg && (
          <div className="mb-3 grid grid-cols-3 gap-2 text-center">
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
        )}
        <WeightChart weights={weights} />
        <div className="mt-3 flex gap-2">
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
      </section>

      {/* תגים */}
      <section className="card mb-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">תגים</h2>
          <span className="text-sm text-slate-400">
            {earned}/{badges.length}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center rounded-2xl p-3 text-center transition ${
                b.earned ? 'bg-flame-pink/12 ring-1 ring-flame-pink/40' : 'bg-plum-900 opacity-45'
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

