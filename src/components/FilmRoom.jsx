import { useState, useEffect, useRef } from 'react'
import { todayStr, loadData, saveData, resizeImage } from '../utils'

export default function FilmRoom({ dark }) {
  const [players, setPlayers] = useState(() => loadData('yw_film_players', []))
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')
  const [newName, setNewName] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const fileRef = useRef()

  useEffect(() => { saveData('yw_film_players', players) }, [players])

  const addPlayer = () => {
    if (!newName.trim()) return
    setPlayers((p) => [...p, { name: newName.trim(), notes: [] }].sort((a, b) => a.name.localeCompare(b.name)))
    setNewName('')
    setShowAdd(false)
  }

  const addPhoto = async (file) => {
    if (!file || !selected) return
    const base64 = await resizeImage(file)
    setPlayers((prev) =>
      prev.map((p) =>
        p.name === selected.name
          ? { ...p, notes: [{ image: base64, caption: '', date: todayStr() }, ...p.notes] }
          : p
      )
    )
    setSelected((prev) => ({
      ...prev,
      notes: [{ image: base64, caption: '', date: todayStr() }, ...prev.notes],
    }))
  }

  const updateCaption = (idx, caption) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.name === selected.name
          ? { ...p, notes: p.notes.map((n, i) => (i === idx ? { ...n, caption } : n)) }
          : p
      )
    )
    setSelected((prev) => ({
      ...prev,
      notes: prev.notes.map((n, i) => (i === idx ? { ...n, caption } : n)),
    }))
  }

  const filtered = players.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  const inp = `w-full px-3 py-2 rounded border text-sm ${dark ? 'bg-black border-white/20 text-white' : 'bg-white border-black/20 text-black'}`

  if (selected) {
    const player = players.find((p) => p.name === selected.name) || selected
    return (
      <div>
        <button onClick={() => setSelected(null)} className="text-sm font-bold mb-3 opacity-60">
          ← Back
        </button>
        <h2 className="text-lg font-black mb-3">{player.name}</h2>

        <input type="file" accept="image/*" capture="environment" ref={fileRef} className="hidden"
          onChange={(e) => { addPhoto(e.target.files[0]); e.target.value = '' }} />

        <div className="flex gap-2 mb-4">
          <button onClick={() => fileRef.current?.click()}
            className={`flex-1 py-2 rounded font-bold text-sm border ${dark ? 'border-white/20' : 'border-black/20'}`}>
            📷 Take Photo
          </button>
          <button onClick={() => { fileRef.current.removeAttribute('capture'); fileRef.current?.click() }}
            className={`flex-1 py-2 rounded font-bold text-sm border ${dark ? 'border-white/20' : 'border-black/20'}`}>
            📁 Upload
          </button>
        </div>

        <div className="space-y-4">
          {player.notes.map((note, idx) => (
            <div key={idx} className={`border rounded overflow-hidden ${dark ? 'border-white/10' : 'border-black/10'}`}>
              <img src={note.image} alt="" className="w-full" />
              <div className="p-2">
                <div className="text-xs opacity-50 mb-1">{note.date}</div>
                <input
                  type="text" placeholder="Add caption..."
                  value={note.caption}
                  onChange={(e) => updateCaption(idx, e.target.value)}
                  className={inp}
                />
              </div>
            </div>
          ))}
          {player.notes.length === 0 && (
            <p className="text-sm opacity-40 text-center py-8">No notes yet. Take a photo to get started.</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-lg font-black mb-3">FILM ROOM</h2>

      <input type="text" placeholder="Search players..." value={search}
        onChange={(e) => setSearch(e.target.value)} className={`${inp} mb-3`} />

      <div className="space-y-1 mb-4">
        {filtered.map((p) => (
          <button key={p.name} onClick={() => setSelected(p)}
            className={`w-full text-left px-3 py-3 rounded font-bold text-sm border transition-colors ${dark ? 'border-white/10 hover:bg-white/5' : 'border-black/10 hover:bg-black/5'}`}>
            {p.name}
            <span className="opacity-40 ml-2 font-normal">{p.notes.length} notes</span>
          </button>
        ))}
        {filtered.length === 0 && players.length > 0 && (
          <p className="text-sm opacity-40 text-center py-4">No players found.</p>
        )}
      </div>

      {showAdd ? (
        <div className="flex gap-2">
          <input type="text" placeholder="Player name" value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
            className={`${inp} flex-1`} autoFocus />
          <button onClick={addPlayer} className={`px-4 py-2 rounded font-bold text-sm ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}>Add</button>
          <button onClick={() => setShowAdd(false)} className="px-3 py-2 text-sm opacity-60">✕</button>
        </div>
      ) : (
        <button onClick={() => setShowAdd(true)}
          className={`w-full py-3 rounded font-black text-sm border-2 border-dashed ${dark ? 'border-white/20' : 'border-black/20'}`}>
          + Add Player
        </button>
      )}
    </div>
  )
}
