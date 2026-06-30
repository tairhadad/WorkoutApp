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
          <defs>
            <linearGradient id="weightGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffc24d" />
              <stop offset="100%" stopColor="#ff5a8a" />
            </linearGradient>
          </defs>
          <XAxis dataKey="label" tick={{ fill: '#a594ad', fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis domain={[min, max]} tick={{ fill: '#a594ad', fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={{ background: '#241528', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, color: '#f7eef4' }}
            labelStyle={{ color: '#a594ad' }}
            formatter={(v: number) => [`${v} ק"ג`, '']}
          />
          <Line type="monotone" dataKey="kg" stroke="url(#weightGrad)" strokeWidth={3} dot={{ r: 3, fill: '#ff7a3d' }} activeDot={{ r: 5, fill: '#ff5a8a' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

