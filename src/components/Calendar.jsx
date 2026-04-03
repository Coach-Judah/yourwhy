import { useState, useEffect } from 'react'
import { loadData, saveData } from '../utils'

const COLORS = ['#EF4444', '#3B82F6', '#22C55E', '#A855F7', '#F97316', '#EC4899']
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function pad(n) { return String(n).padStart(2, '0') }

export default function Calendar({ dark }) {
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(new Date().getMonth())
  const [selectedDay, setSelectedDay] = useState(null)
  const [events, setEvents] = useState(() => loadData('yw_calendar', {}))
  const [showForm, setShowForm] = useState(false)
  const [newEvent, setNewEvent] = useState({ title: '', time: '', color: COLORS[0] })

  useEffect(() => { saveData('yw_calendar', events) }, [events])

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDow = new Date(year, month, 1).getDay()
  const monthName = new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const prevMonth = () => { if (month === 0) { setYear(year - 1); setMonth(11) } else setMonth(month - 1); setSelectedDay(null) }
  const nextMonth = () => { if (month === 11) { setYear(year + 1); setMonth(0) } else setMonth(month + 1); setSelectedDay(null) }

  const dateKey = (d) => `${year}-${pad(month + 1)}-${pad(d)}`

  const addEvent = () => {
    if (!newEvent.title.trim() || !selectedDay) return
    const key = dateKey(selectedDay)
    const ev = { ...newEvent, done: false, id: Date.now() }
    setEvents((prev) => ({ ...prev, [key]: [...(prev[key] || []), ev] }))
    setNewEvent({ title: '', time: '', color: COLORS[0] })
    setShowForm(false)
  }

  const toggleDone = (id) => {
    const key = dateKey(selectedDay)
    setEvents((prev) => ({
      ...prev,
      [key]: (prev[key] || []).map((e) => e.id === id ? { ...e, done: !e.done } : e),
    }))
  }

  const deleteEvent = (id) => {
    const key = dateKey(selectedDay)
    setEvents((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((e) => e.id !== id),
    }))
  }

  const dayEvents = selectedDay ? (events[dateKey(selectedDay)] || []) : []
  const inp = `w-full px-3 py-2 rounded border text-sm ${dark ? 'bg-black border-white/20 text-white' : 'bg-white border-black/20 text-black'}`

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="text-xl font-bold px-2">‹</button>
        <h2 className="text-lg font-black">{monthName}</h2>
        <button onClick={nextMonth} className="text-xl font-bold px-2">›</button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAYS.map((d) => (
          <div key={d} className="text-xs font-bold text-center py-1 opacity-40">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-4">
        {Array.from({ length: firstDow }, (_, i) => (
          <div key={`e${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const d = i + 1
          const key = dateKey(d)
          const dayEvs = events[key] || []
          const isSelected = selectedDay === d
          const isToday = key === new Date().toISOString().split('T')[0]
          return (
            <button key={d} onClick={() => setSelectedDay(d)}
              className={`aspect-square flex flex-col items-center justify-center rounded text-sm relative ${
                isSelected
                  ? dark ? 'bg-white text-black font-black' : 'bg-black text-white font-black'
                  : isToday ? 'font-black' : ''
              }`}>
              {d}
              {dayEvs.length > 0 && (
                <div className="flex gap-0.5 mt-0.5">
                  {dayEvs.slice(0, 3).map((ev, j) => (
                    <span key={j} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ev.color }} />
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {selectedDay && (
        <div className={`border-t pt-4 ${dark ? 'border-white/10' : 'border-black/10'}`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-black text-sm">
              {new Date(year, month, selectedDay).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </h3>
            <button onClick={() => setShowForm(!showForm)}
              className={`text-xs px-2 py-1 rounded font-bold ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
              + Add
            </button>
          </div>

          {showForm && (
            <div className="space-y-2 mb-4">
              <input type="text" placeholder="Goal / Event title" value={newEvent.title}
                onChange={(e) => setNewEvent((p) => ({ ...p, title: e.target.value }))}
                className={inp} autoFocus />
              <input type="time" value={newEvent.time}
                onChange={(e) => setNewEvent((p) => ({ ...p, time: e.target.value }))}
                className={inp} />
              <div className="flex gap-2">
                {COLORS.map((c) => (
                  <button key={c} onClick={() => setNewEvent((p) => ({ ...p, color: c }))}
                    className={`w-8 h-8 rounded-full border-2 ${newEvent.color === c ? 'border-current scale-110' : 'border-transparent'}`}
                    style={{ backgroundColor: c }} />
                ))}
              </div>
              <button onClick={addEvent}
                className={`w-full py-2 rounded font-bold text-sm ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
                Save
              </button>
            </div>
          )}

          <div className="space-y-2">
            {dayEvents.map((ev) => (
              <div key={ev.id} className={`flex items-center gap-2 p-2 rounded border ${dark ? 'border-white/10' : 'border-black/10'}`}>
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: ev.color }} />
                <button onClick={() => toggleDone(ev.id)} className={`flex-1 text-left text-sm ${ev.done ? 'line-through opacity-40' : ''}`}>
                  {ev.time && <span className="opacity-50 mr-1">{ev.time}</span>}
                  {ev.title}
                </button>
                <button onClick={() => deleteEvent(ev.id)} className="text-xs opacity-30 hover:opacity-100">✕</button>
              </div>
            ))}
            {dayEvents.length === 0 && (
              <p className="text-sm opacity-30 text-center py-4">No events. Tap + Add to create one.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
