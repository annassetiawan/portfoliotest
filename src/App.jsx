import { useCallback, useEffect, useState } from 'react'
import Game from './game/Game.jsx'
import Hud from './ui/Hud.jsx'
import Dialog from './ui/Dialog.jsx'
import { ITEMS } from './game/world.js'
import { designer } from './data/portfolio.js'
import { sfx } from './game/audio.js'

const QUEST_TOTAL = ITEMS.filter((i) => !i.secret).length

export default function App() {
  const [started, setStarted] = useState(false)
  const [active, setActive] = useState(null) // item currently open in a dialog
  const [activeIsNew, setActiveIsNew] = useState(false)
  const [visited, setVisited] = useState(() => new Set())
  const [toast, setToast] = useState(null)
  const touchUI =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  // title screen: start on any key
  useEffect(() => {
    if (started) return
    const onKey = () => setStarted(true)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [started])

  const handleInteract = useCallback((item) => {
    setActive(item)
    setVisited((prev) => {
      const isNew = !prev.has(item.id)
      setActiveIsNew(isNew)
      if (!isNew) return prev
      const next = new Set(prev)
      next.add(item.id)
      const found = ITEMS.filter((i) => !i.secret && next.has(i.id)).length
      if (found === QUEST_TOTAL) {
        setTimeout(() => {
          sfx.complete()
          setToast('✦ Quest complete — you explored the whole studio! ✦')
          setTimeout(() => setToast(null), 5000)
        }, 400)
      }
      return next
    })
  }, [])

  const handleClose = useCallback(() => {
    sfx.close()
    setActive(null)
  }, [])

  return (
    <div className="app">
      {started && (
        <>
          <Game paused={!!active} visited={visited} onInteract={handleInteract} />
          <Hud visited={visited} touchUI={touchUI} />
          <Dialog item={active} isNew={activeIsNew} onClose={handleClose} />
          {toast && <div className="toast pixel-panel">{toast}</div>}
        </>
      )}

      {!started && (
        <div className="title-screen">
          <div className="title-stars" aria-hidden />
          <div className="title-card pixel-panel">
            <div className="title-small">a cozy portfolio</div>
            <h1 className="title-name">ANNAS’ STUDIO</h1>
            <div className="title-role">
              {designer.name} · {designer.role}
            </div>
            <button className="pixel-btn pixel-btn--big" onClick={() => setStarted(true)}>
              ▶ Enter the studio
            </button>
            <div className="title-hint">
              {touchUI ? 'best played with two thumbs' : 'press any key to start'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
