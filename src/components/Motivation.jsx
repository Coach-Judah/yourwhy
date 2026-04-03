import { useState, useEffect, useRef } from 'react'
import { loadData, saveData } from '../utils'

const QUOTES = [
  "Nobody gives a damn about your excuses. Get up.",
  "You did not survive two knee surgeries to sit on the bench. Move.",
  "Tired? So is every other girl trying to take your spot.",
  "You want D1? Then act like it. Every. Damn. Day.",
  "Pain is temporary. Being average is forever.",
  "While you are scrolling, someone else is shooting. Put the phone down.",
  "Your knees did not quit on you. Do not you quit on them.",
  "Stop waiting to feel ready. You will never feel ready. Just go.",
  "The comeback is always stronger than the setback. Prove it.",
  "You are not behind. You are on YOUR timeline. But you better be working.",
  "Discipline is doing it when you do not feel like it.",
  "Every rep you skip is a rep someone else is taking.",
  "You want to be like Hidalgo? She did not get there by sleeping in.",
  "Your future self is watching. Make her proud.",
  "6 AM you vs 6 AM them. Who is working harder?",
  "Two surgeries. Zero excuses.",
  "You are one season away from changing everything. Do not waste it.",
  "Get comfortable being uncomfortable.",
  "The gym does not care about your feelings. Show up anyway.",
  "D1 is not a dream. It is a decision. Decide.",
  "Rest when you earn it. Not when you feel like it.",
  "She believed she could so she did. But first she had to get her butt out of bed.",
  "Champions are made when nobody is watching.",
  "You are not a victim. You are a comeback story. Write the next chapter.",
  "The ball does not care if you are tired. Neither does the scoreboard.",
  "Weak days build strong players. Keep going.",
  "They counted you out after surgery. Let them. Then show up and dominate.",
  "Your alarm clock is your first opponent every day. Beat it.",
  "Consistency beats talent when talent does not show up.",
  "You want the offer? Outwork every single girl who wants it too.",
  "Doubt kills more dreams than failure ever will. Shut it up with action.",
  "You do not need motivation. You need discipline. Motivation is a feeling. Discipline is a choice.",
  "The girl who works when nobody is clapping is the one who gets the standing ovation.",
  "Your body can handle it. It is your mind you need to convince.",
  "Sleep like a champion. Train like a champion. Eat like a champion. Become a champion.",
]

export default function Motivation({ dark }) {
  const [idx, setIdx] = useState(Math.floor(Math.random() * QUOTES.length))
  const [favorites, setFavorites] = useState(() => loadData('yw_fav_quotes', []))
  const [showFavs, setShowFavs] = useState(false)
  const touchStart = useRef(null)

  useEffect(() => { saveData('yw_fav_quotes', favorites) }, [favorites])

  const next = () => setIdx((i) => (i + 1) % QUOTES.length)
  const prev = () => setIdx((i) => (i - 1 + QUOTES.length) % QUOTES.length)
  const shuffle = () => setIdx(Math.floor(Math.random() * QUOTES.length))

  const isFav = favorites.includes(QUOTES[idx])
  const toggleFav = () => {
    setFavorites((f) => isFav ? f.filter((q) => q !== QUOTES[idx]) : [...f, QUOTES[idx]])
  }

  const share = async () => {
    const canvas = document.createElement('canvas')
    canvas.width = 800
    canvas.height = 800
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = dark ? '#000' : '#fff'
    ctx.fillRect(0, 0, 800, 800)
    ctx.fillStyle = dark ? '#fff' : '#000'
    ctx.font = 'bold 36px -apple-system, sans-serif'
    ctx.textAlign = 'center'
    const words = QUOTES[idx].split(' ')
    let lines = []
    let line = ''
    for (const word of words) {
      if (ctx.measureText(line + word).width > 650) { lines.push(line); line = '' }
      line += (line ? ' ' : '') + word
    }
    lines.push(line)
    const startY = 400 - (lines.length * 22)
    lines.forEach((l, i) => ctx.fillText(l, 400, startY + i * 48))
    ctx.font = 'bold 20px -apple-system, sans-serif'
    ctx.globalAlpha = 0.3
    ctx.fillText('YOURWHY', 400, 750)

    canvas.toBlob((blob) => {
      if (navigator.share && navigator.canShare) {
        const file = new File([blob], 'yourwhy-motivation.png', { type: 'image/png' })
        navigator.share({ files: [file] }).catch(() => {})
      } else {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url; a.download = 'yourwhy-motivation.png'; a.click()
        URL.revokeObjectURL(url)
      }
    })
  }

  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const diff = e.changedTouches[0].clientX - touchStart.current
    if (diff > 50) prev()
    else if (diff < -50) next()
    touchStart.current = null
  }

  const displayQuotes = showFavs ? favorites : QUOTES
  const currentQuote = showFavs ? (favorites[idx % favorites.length] || 'No favorites yet.') : QUOTES[idx]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-black">MOTIVATION</h2>
        <button onClick={() => { setShowFavs(!showFavs); setIdx(0) }}
          className={`text-xs px-2 py-1 rounded border ${dark ? 'border-white/20' : 'border-black/20'}`}>
          {showFavs ? 'All' : `★ ${favorites.length}`}
        </button>
      </div>

      <div
        className="flex items-center justify-center min-h-[50vh] px-4"
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClick={shuffle}
      >
        <p className="text-2xl font-black leading-tight text-center">
          "{currentQuote}"
        </p>
      </div>

      <div className="flex justify-center gap-4 mt-4">
        <button onClick={(e) => { e.stopPropagation(); prev() }}
          className={`w-12 h-12 rounded-full border text-lg ${dark ? 'border-white/20' : 'border-black/20'}`}>
          ←
        </button>
        <button onClick={(e) => { e.stopPropagation(); toggleFav() }}
          className={`w-12 h-12 rounded-full border text-lg ${isFav ? (dark ? 'bg-white text-black' : 'bg-black text-white') : dark ? 'border-white/20' : 'border-black/20'}`}>
          ★
        </button>
        <button onClick={(e) => { e.stopPropagation(); share() }}
          className={`w-12 h-12 rounded-full border text-lg ${dark ? 'border-white/20' : 'border-black/20'}`}>
          ↗
        </button>
        <button onClick={(e) => { e.stopPropagation(); next() }}
          className={`w-12 h-12 rounded-full border text-lg ${dark ? 'border-white/20' : 'border-black/20'}`}>
          →
        </button>
      </div>

      <p className="text-xs opacity-30 text-center mt-4">Tap to shuffle · Swipe to navigate</p>
    </div>
  )
}
