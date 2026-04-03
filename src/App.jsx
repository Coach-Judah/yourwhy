import { useState, useEffect } from 'react'
import DailyLog from './components/DailyLog'
import FilmRoom from './components/FilmRoom'
import NonNegotiables from './components/NonNegotiables'
import Motivation from './components/Motivation'
import Calendar from './components/Calendar'
import Stats from './components/Stats'
import { loadData, saveData, exportAllData } from './utils'

const tabs = [
  { id: 'log', label: 'Log', icon: '📋' },
  { id: 'film', label: 'Film', icon: '🎬' },
  { id: 'nn', label: 'Daily', icon: '✅' },
  { id: 'motivation', label: 'Why', icon: '🔥' },
  { id: 'calendar', label: 'Cal', icon: '📅' },
  { id: 'stats', label: 'Stats', icon: '📊' },
]

export default function App() {
  const [tab, setTab] = useState('log')
  const [dark, setDark] = useState(() => loadData('yw_dark', false))

  useEffect(() => {
    saveData('yw_dark', dark)
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className={`min-h-screen pb-20 ${dark ? 'dark bg-black text-white' : 'bg-white text-black'}`}>
      <header className="flex items-center justify-between px-4 py-3 border-b border-current/10">
        <h1 className="text-xl font-black tracking-tight">YOURWHY</h1>
        <div className="flex gap-2">
          <button onClick={exportAllData} className="text-xs px-2 py-1 border border-current/20 rounded">
            Export
          </button>
          <button onClick={() => setDark(!dark)} className="text-xs px-2 py-1 border border-current/20 rounded">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="px-4 py-4">
        {tab === 'log' && <DailyLog dark={dark} />}
        {tab === 'film' && <FilmRoom dark={dark} />}
        {tab === 'nn' && <NonNegotiables dark={dark} />}
        {tab === 'motivation' && <Motivation dark={dark} />}
        {tab === 'calendar' && <Calendar dark={dark} />}
        {tab === 'stats' && <Stats dark={dark} />}
      </main>

      <nav className={`fixed bottom-0 left-0 right-0 flex border-t ${dark ? 'bg-black border-white/10' : 'bg-white border-black/10'} safe-bottom`}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 text-center text-xs font-bold transition-colors ${
              tab === t.id
                ? dark ? 'text-white' : 'text-black'
                : dark ? 'text-white/40' : 'text-black/40'
            }`}
          >
            <div className="text-lg">{t.icon}</div>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
