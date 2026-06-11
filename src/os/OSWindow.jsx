import { useCallback, useRef, useState } from 'react'

// Draggable, focusable, closable window. Position is local state; z-order and
// lifecycle live in the Desktop's window manager.
export default function OSWindow({ app, zIndex, initial, focused, onFocus, onClose }) {
  const [pos, setPos] = useState(initial)
  const [closing, setClosing] = useState(false)
  const drag = useRef(null)

  const onPointerDown = useCallback(
    (e) => {
      if (e.target.closest('.win-close')) return
      drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    [pos],
  )

  const onPointerMove = useCallback((e) => {
    if (!drag.current) return
    setPos({
      x: Math.min(Math.max(e.clientX - drag.current.dx, -200), window.innerWidth - 120),
      y: Math.min(Math.max(e.clientY - drag.current.dy, 36), window.innerHeight - 80),
    })
  }, [])

  const onPointerUp = useCallback(() => {
    drag.current = null
  }, [])

  const close = () => {
    setClosing(true)
    setTimeout(() => onClose(app.id), 180)
  }

  return (
    <section
      className={`os-window ${focused ? 'os-window--focused' : ''} ${closing ? 'os-window--closing' : ''}`}
      style={{
        left: pos.x,
        top: pos.y,
        zIndex,
        '--win-w': `${app.w}px`,
        '--win-h': `${app.h}px`,
      }}
      onPointerDown={() => onFocus(app.id)}
    >
      <header
        className="win-titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <button className="win-close" onClick={close} aria-label={`Close ${app.title}`} />
        <span className="win-title">{app.title}</span>
        <span className="win-spacer" />
      </header>
      <div className="win-body">{app.content}</div>
    </section>
  )
}
