import { useEffect, useRef, useState } from 'react'

const LINES = [
  'lumenOS 3.1 — "Aurora"',
  'mounting /design-systems',
  'loading typography engine',
  'calibrating color · #7c6cf0',
  'restoring workspace for annas',
]

const BOOT_MS = 2600
const LINE_MS = 380
const FADE_MS = 700

export default function BootSequence({ onComplete }) {
  const [lineCount, setLineCount] = useState(0)
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  // Time-based boot so duration is identical regardless of frame rate or
  // timer throttling; completion fires exactly once via the ref guard.
  useEffect(() => {
    const start = performance.now()
    let raf
    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / BOOT_MS)
      // ease-out so the bar starts brisk and lands softly
      setProgress((1 - Math.pow(1 - t, 2)) * 100)
      setLineCount(Math.min(LINES.length, Math.floor(elapsed / LINE_MS)))
      if (t >= 1) {
        if (!finished.current) {
          finished.current = true
          setLeaving(true)
          setTimeout(onComplete, FADE_MS)
        }
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <div className={`boot ${leaving ? 'boot--leaving' : ''}`}>
      <div className="boot-mark">
        <span className="boot-ring" />
        <span className="boot-dot" />
      </div>
      <div className="boot-name">lumenOS</div>
      <div className="boot-bar">
        <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="boot-lines">
        {LINES.slice(0, lineCount).map((l, i) => (
          <div key={i} className="boot-line">{l}</div>
        ))}
      </div>
    </div>
  )
}
