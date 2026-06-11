import { useEffect, useState } from 'react'

const LINES = [
  'lumenOS 3.1 — "Aurora"',
  'mounting /design-systems',
  'loading typography engine',
  'calibrating color · #7c6cf0',
  'restoring workspace for annas',
]

export default function BootSequence({ onComplete }) {
  const [lineCount, setLineCount] = useState(0)
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineCount((n) => (n < LINES.length ? n + 1 : n))
    }, 380)
    const progTimer = setInterval(() => {
      setProgress((p) => Math.min(100, p + 2 + Math.random() * 4))
    }, 60)
    return () => {
      clearInterval(lineTimer)
      clearInterval(progTimer)
    }
  }, [])

  useEffect(() => {
    if (progress >= 100 && !leaving) {
      setLeaving(true)
      const t = setTimeout(onComplete, 700)
      return () => clearTimeout(t)
    }
  }, [progress, leaving, onComplete])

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
