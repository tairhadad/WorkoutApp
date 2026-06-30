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
    <div className="safe-top px-5 pb-6">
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

      <p className="mt-6 text-center text-xs text-slate-600">אתגר החודש · גרסה 0.2.0</p>
    </div>
  )
}

