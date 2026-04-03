import { useState, useEffect } from 'react'
import { todayStr, loadData, saveData } from '../utils'

const ITEMS = [
  '8.5 hours of sleep',
  '80-100 oz water',
  'Sea salt in first glass of water',
  'HistaRelief supplement',
  'Quercetin + Bromelain supplement',
  'Drink spearmint tea',
  'Wash face + skincare routine',
  'Legs up the wall (10 min)',
  '200+ shots',
  'Film study (30 min)',
  'Physiological sighs / box breathing',
  'Track everything in Daily Log',
]

export default function NonNegotiables({ dark }) {
  const today = todayStr()
  const [allDays, setAllDays] = useState(() => loadData('yw_nn', {}))
  const checked = allDays[today] || {}

  useEffect(() => { saveData('yw_nn', allDays) }, [allDays])

  const toggle = (idx) => {
    setAllDays((prev) => ({
      ...prev,
      [today]: { ...prev[today], [idx]: !prev[today]?.[idx] },
    }))
  }

  const done = ITEMS.filter((_, i) => checked[i]).length
  const pct = Math.round((done / ITEMS.length) * 100)

  return (
    <div>
      <h2 className="text-lg font-black mb-1">NON-NEGOTIABLES</h2>
      <p className="text-xs opacity-50 mb-3">{today}</p>

      <div className="mb-4">
        <div className="flex justify-between text-sm font-bold mb-1">
          <span>{done}/{ITEMS.length}</span>
          <span>{pct}%</span>
        </div>
        <div className={`w-full h-3 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-black/10'}`}>
          <div
            className={`h-full rounded-full transition-all duration-500 ${dark ? 'bg-white' : 'bg-black'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {pct === 100 && (
        <div className={`mb-4 p-4 rounded-lg text-center font-black ${dark ? 'bg-white/10' : 'bg-black/5'}`}>
          🏀 ALL NON-NEGOTIABLES COMPLETE! D1 MENTALITY. 🏀
        </div>
      )}

      <div className="space-y-2">
        {ITEMS.map((item, i) => (
          <button key={i} onClick={() => toggle(i)}
            className={`w-full flex items-center gap-3 p-3 rounded border text-left text-sm transition-colors ${
              checked[i]
                ? dark ? 'border-white/20 bg-white/5' : 'border-black/20 bg-black/5'
                : dark ? 'border-white/10' : 'border-black/10'
            }`}>
            <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-xs ${
              checked[i]
                ? dark ? 'bg-white text-black border-white' : 'bg-black text-white border-black'
                : dark ? 'border-white/30' : 'border-black/30'
            }`}>
              {checked[i] && '✓'}
            </span>
            <span className={checked[i] ? 'line-through opacity-50' : ''}>{item}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
