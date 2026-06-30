import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { WeightEntry } from '@/types'

export default function WeightChart({ weights }: { weights: WeightEntry[] }) {
  if (weights.length < 2) {
    return (
      <p className="py-6 text-center text-sm text-slate-500">
        הוסף עוד מדידת משקל כדי לראות גרף מגמה 📈
      </p>
    )
  }
  const data = weights.map((w) => ({
    label: w.date.slice(5).replace('-', '/'), // mm/dd
    kg: w.kg,
  }))
  const kgs = weights.map((w) => w.kg)
  const min = Math.floor(Math.min(...kgs) - 1)
  const max = Math.ceil(Math.max(...kgs) + 1)

  return (
    <div className="h-44 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis domain={[min, max]} tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9' }}
            labelStyle={{ color: '#94a3b8' }}
            formatter={(v: number) => [`${v} ק"ג`, '']}
          />
          <Line type="monotone" dataKey="kg" stroke="#22c55e" strokeWidth={3} dot={{ r: 3, fill: '#22c55e' }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
