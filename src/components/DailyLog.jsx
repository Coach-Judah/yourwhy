import { useState, useEffect } from 'react'
import { todayStr, loadData, saveData } from '../utils'

const SHOT_TYPES = [
  { key: 'form', label: 'Form Shots' },
  { key: 'ft', label: 'Free Throws' },
  { key: 'threes', label: 'Threes' },
  { key: 'mid', label: 'Mid-Range' },
  { key: 'game', label: 'Game Situation' },
]

const emptyEntry = () => ({
  date: todayStr(),
  shots: { form: '', ft: '', threes: '', mid: '', game: '' },
  kneePain: 1,
  sleep: '',
  water: '',
  supplements: false,
  skincare: false,
  spearmintTea: false,
  notes: '',
})

export default function DailyLog({ dark }) {
  const [entry, setEntry] = useState(emptyEntry)
  const [entries, setEntries] = useState(() => loadData('yw_daily_log', []))

  useEffect(() => { saveData('yw_daily_log', entries) }, [entries])

  const updateShot = (key, val) => {
    const v = val === '' ? '' : Math.max(0, Math.min(50, Number(val)))
    setEntry((e) => ({ ...e, shots: { ...e.shots, [key]: v } }))
  }

  const save = () => {
    const updated = entries.filter((e) => e.date !== entry.date)
    setEntries([entry, ...updated])
    setEntry(emptyEntry())
  }

  const pct = (made) => {
    if (made === '' || made === undefined) return '-'
    return `${Math.round((Number(made) / 50) * 100)}%`
  }

  const inp = `w-full px-3 py-2 rounded border text-sm ${dark ? 'bg-black border-white/20 text-white' : 'bg-white border-black/20 text-black'}`

  return (
    <div>
      <h2 className="text-lg font-black mb-3">DAILY LOG</h2>

      <div className="space-y-3">
        <input type="date" value={entry.date} onChange={(e) => setEntry((p) => ({ ...p, date: e.target.value }))} className={inp} />

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide opacity-60">Shot Counts (out of 50)</p>
          {SHOT_TYPES.map((s) => (
            <div key={s.key} className="flex items-center gap-2">
              <label className="text-sm w-28 text-left">{s.label}</label>
              <input
                type="number" min="0" max="50" placeholder="0"
                value={entry.shots[s.key]}
                onChange={(e) => updateShot(s.key, e.target.value)}
                className={`${inp} flex-1`}
              />
              <span className="text-sm font-bold w-12 text-right">{pct(entry.shots[s.key])}</span>
            </div>
          ))}
        </div>

        <div>
          <label className="text-sm font-bold block mb-1">Knee Pain: {entry.kneePain}/10</label>
          <input type="range" min="1" max="10" value={entry.kneePain}
            onChange={(e) => setEntry((p) => ({ ...p, kneePain: Number(e.target.value) }))}
            className="w-full" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs font-bold block mb-1">Sleep (hrs)</label>
            <input type="number" min="0" max="24" step="0.5" value={entry.sleep}
              onChange={(e) => setEntry((p) => ({ ...p, sleep: e.target.value }))}
              className={inp} placeholder="8" />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">Water (oz)</label>
            <input type="number" min="0" value={entry.water}
              onChange={(e) => setEntry((p) => ({ ...p, water: e.target.value }))}
              className={inp} placeholder="80" />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {[
            ['supplements', 'Supplements'],
            ['skincare', 'Skincare'],
            ['spearmintTea', 'Spearmint Tea'],
          ].map(([key, label]) => (
            <button key={key}
              onClick={() => setEntry((p) => ({ ...p, [key]: !p[key] }))}
              className={`px-3 py-1.5 rounded-full text-sm font-bold border transition-colors ${
                entry[key]
                  ? dark ? 'bg-white text-black border-white' : 'bg-black text-white border-black'
                  : dark ? 'border-white/20 text-white/60' : 'border-black/20 text-black/60'
              }`}
            >
              {entry[key] ? '✓ ' : ''}{label}
            </button>
          ))}
        </div>

        <textarea
          placeholder="Notes..."
          value={entry.notes}
          onChange={(e) => setEntry((p) => ({ ...p, notes: e.target.value }))}
          className={`${inp} h-20 resize-none`}
        />

        <button onClick={save} className={`w-full py-3 rounded font-black text-sm ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
          SAVE ENTRY
        </button>
      </div>

      {entries.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-black mb-3 opacity-60">HISTORY</h3>
          <div className="space-y-3">
            {entries.map((e) => (
              <div key={e.date} className={`p-3 rounded border text-left text-sm ${dark ? 'border-white/10' : 'border-black/10'}`}>
                <div className="font-bold mb-1">{e.date}</div>
                <div className="text-xs opacity-70">
                  {SHOT_TYPES.map((s) => `${s.label}: ${e.shots[s.key] ?? '-'}/50`).join(' | ')}
                </div>
                <div className="text-xs opacity-70 mt-1">
                  Knee: {e.kneePain}/10 | Sleep: {e.sleep}h | Water: {e.water}oz
                  {e.supplements && ' | Supps ✓'}{e.skincare && ' | Skin ✓'}{e.spearmintTea && ' | Tea ✓'}
                </div>
                {e.notes && <div className="text-xs mt-1 italic opacity-60">{e.notes}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
