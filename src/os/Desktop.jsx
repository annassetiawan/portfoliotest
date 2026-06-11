import { useCallback, useEffect, useState } from 'react'
import { APPS } from './windowContent.jsx'
import { ICONS } from './icons.jsx'
import OSWindow from './OSWindow.jsx'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(t)
  }, [])
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function Desktop({ onPowerOff }) {
  // open: ordered list of app ids — last item is focused / on top
  const [open, setOpen] = useState([])
  const clock = useClock()

  const openApp = useCallback((id) => {
    setOpen((cur) => (cur.includes(id) ? [...cur.filter((w) => w !== id), id] : [...cur, id]))
  }, [])

  const closeApp = useCallback((id) => {
    setOpen((cur) => cur.filter((w) => w !== id))
  }, [])

  const focusApp = useCallback((id) => {
    setOpen((cur) => (cur[cur.length - 1] === id ? cur : [...cur.filter((w) => w !== id), id]))
  }, [])

  return (
    <div className="desktop">
      <div className="desktop-wallpaper" />

      {/* menu bar */}
      <header className="menubar">
        <div className="menubar-left">
          <span className="menubar-logo" />
          <strong>lumenOS</strong>
          <span className="muted">— annas's workspace</span>
        </div>
        <div className="menubar-right">
          <span className="menubar-clock">{clock}</span>
          <button className="menubar-power" onClick={onPowerOff} title="Shut down · back to the desk">
            {ICONS.power}
          </button>
        </div>
      </header>

      {/* desktop icons */}
      <div className="icon-grid">
        {APPS.map((app) => (
          <button key={app.id} className="desktop-icon" onClick={() => openApp(app.id)}>
            <span className="desktop-icon-tile">{ICONS[app.icon]}</span>
            <span className="desktop-icon-label">{app.title}</span>
          </button>
        ))}
      </div>

      {/* hint when nothing is open */}
      {open.length === 0 && (
        <div className="desktop-greeting">
          <h1>Welcome in.</h1>
          <p>This is my desk — open anything that looks interesting.</p>
        </div>
      )}

      {/* windows */}
      {open.map((id, i) => {
        const app = APPS.find((a) => a.id === id)
        return (
          <OSWindow
            key={id}
            app={app}
            zIndex={100 + i}
            focused={i === open.length - 1}
            initial={{
              x: Math.max(16, window.innerWidth / 2 - app.w / 2 + (i - 1) * 36),
              y: Math.max(48, window.innerHeight / 2 - app.h / 2 + (i - 1) * 28),
            }}
            onFocus={focusApp}
            onClose={closeApp}
          />
        )
      })}

      {/* dock */}
      <nav className="dock">
        {APPS.map((app) => (
          <button
            key={app.id}
            className={`dock-item ${open.includes(app.id) ? 'dock-item--open' : ''}`}
            onClick={() => openApp(app.id)}
            title={app.title}
          >
            {ICONS[app.icon]}
            <span className="dock-dot" />
          </button>
        ))}
      </nav>
    </div>
  )
}
