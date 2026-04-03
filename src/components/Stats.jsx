import { useMemo } from 'react'
import { loadData } from '../utils'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const SHOT_TYPES = [
  { key: 'form', label: 'Form' },
  { key: 'ft', label: 'FT' },
  { key: 'threes', label: '3PT' },
  { key: 'mid', label: 'Mid' },
  { key: 'game', label: 'Game' },
]

export default function Stats({ dark }) {
  const entries = loadData('yw_daily_log', [])
  const nnData = loadData('yw_nn', {})
  const NN_COUNT = 12

  const sorted = useMemo(() => [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-30), [entries])

  const shotData = useMemo(() =>
    sorted.map((e) => {
      const d = { date: e.date.slice(5) }
      SHOT_TYPES.forEach((s) => {
        const v = Number(e.shots?.[s.key])
        d[s.key] = isNaN(v) ? 0 : Math.round((v / 50) * 100)
      })
      return d
    }),
    [sorted]
  )

  const sleepData = useMemo(() => {
    const weeks = {}
    sorted.forEach((e) => {
      const d = new Date(e.date)
      const weekStart = new Date(d)
      weekStart.setDate(d.getDate() - d.getDay())
      const key = weekStart.toISOString().split('T')[0]
      if (!weeks[key]) weeks[key] = []
      if (e.sleep) weeks[key].push(Number(e.sleep))
    })
    return Object.entries(weeks).map(([w, vals]) => ({
      week: w.slice(5),
      avg: +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1),
    }))
  }, [sorted])

  const kneePainData = useMemo(() =>
    sorted.filter((e) => e.kneePain).map((e) => ({ date: e.date.slice(5), pain: e.kneePain })),
    [sorted]
  )

  const suppStreak = useMemo(() => {
    let streak = 0
    const rev = [...entries].sort((a, b) => b.date.localeCompare(a.date))
    for (const e of rev) {
      if (e.supplements) streak++; else break
    }
    return streak
  }, [entries])

  const nnRate = useMemo(() => {
    const days = Object.entries(nnData)
    if (days.length === 0) return 0
    const total = days.reduce((sum, [, checks]) => {
      const done = Object.values(checks).filter(Boolean).length
      return sum + (done / NN_COUNT)
    }, 0)
    return Math.round((total / days.length) * 100)
  }, [nnData])

  const color = dark ? '#fff' : '#000'
  const gridColor = dark ? '#333' : '#e5e5e5'

  if (entries.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-black mb-2">STATS</h2>
        <p className="text-sm opacity-40">Log some daily entries to see your stats here.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-black">STATS</h2>

      <div className="grid grid-cols-2 gap-3">
        <div className={`p-3 rounded border text-center ${dark ? 'border-white/10' : 'border-black/10'}`}>
          <div className="text-2xl font-black">{suppStreak}</div>
          <div className="text-xs opacity-50">Supplement Streak</div>
        </div>
        <div className={`p-3 rounded border text-center ${dark ? 'border-white/10' : 'border-black/10'}`}>
          <div className="text-2xl font-black">{nnRate}%</div>
          <div className="text-xs opacity-50">Non-Neg Rate</div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-black mb-2 opacity-60">SHOOTING % TRENDS</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={shotData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: color }} />
            <YAxis tick={{ fontSize: 10, fill: color }} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: dark ? '#111' : '#fff', border: 'none', fontSize: 12 }} />
            {SHOT_TYPES.map((s, i) => (
              <Line key={s.key} type="monotone" dataKey={s.key} name={s.label}
                stroke={['#fff', '#aaa', '#666', '#999', '#ccc'][i]}
                strokeWidth={2} dot={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="text-sm font-black mb-2 opacity-60">AVG SLEEP / WEEK</h3>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={sleepData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: color }} />
            <YAxis tick={{ fontSize: 10, fill: color }} domain={[0, 12]} />
            <Tooltip contentStyle={{ background: dark ? '#111' : '#fff', border: 'none', fontSize: 12 }} />
            <Bar dataKey="avg" fill={dark ? '#fff' : '#000'} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="text-sm font-black mb-2 opacity-60">KNEE PAIN TREND</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={kneePainData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: color }} />
            <YAxis tick={{ fontSize: 10, fill: color }} domain={[1, 10]} />
            <Tooltip contentStyle={{ background: dark ? '#111' : '#fff', border: 'none', fontSize: 12 }} />
            <Line type="monotone" dataKey="pain" stroke={dark ? '#fff' : '#000'} strokeWidth={2} dot />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
