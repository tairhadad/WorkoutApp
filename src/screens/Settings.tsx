import { useStore } from '@/store/useStore'

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative h-7 w-12 rounded-full transition ${on ? 'bg-brand' : 'bg-ink-700'}`}
      role="switch"
      aria-checked={on}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
          on ? 'right-1' : 'right-6'
        }`}
      />
    </button>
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
      <h1 className="py-4 text-2xl font-extrabold">הגדרות</h1>

      <div className="card mb-4 divide-y divide-ink-700">
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-bold">ספירה קולית בעברית</p>
            <p className="text-xs text-slate-400">קול סופר איתך חזרות וזמן</p>
          </div>
          <Toggle on={settings.voiceCountingEnabled} onChange={(v) => updateSettings({ voiceCountingEnabled: v })} />
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-bold">צלילי טיימר</p>
            <p className="text-xs text-slate-400">ביפים בספירה לאחור ובמעברים</p>
          </div>
          <Toggle on={settings.soundEnabled} onChange={(v) => updateSettings({ soundEnabled: v })} />
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-bold">פתיחת יום מיידית</p>
            <p className="text-xs text-slate-400">
              {settings.unlockMode === 'calendar'
                ? 'כבוי — יום נפתח רק ביום קלנדרי חדש'
                : 'דלוק — אפשר לעשות כמה ימים ברצף'}
            </p>
          </div>
          <Toggle
            on={settings.unlockMode === 'immediate'}
            onChange={(v) => updateSettings({ unlockMode: v ? 'immediate' : 'calendar' })}
          />
        </div>
      </div>

      <button className="btn-ghost w-full text-red-400" onClick={confirmReset}>
        איפוס כל הנתונים
      </button>

      <p className="mt-6 text-center text-xs text-slate-600">אתגר החודש · גרסה 0.2.0</p>
    </div>
  )
}
