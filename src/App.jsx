import { useCallback, useState } from 'react'
import DeskScene from './scene/DeskScene.jsx'
import BootSequence from './os/BootSequence.jsx'
import Desktop from './os/Desktop.jsx'

// phase: 'desk' → 'zooming' → 'boot' → 'os' → (power off) → 'desk'
export default function App() {
  const [phase, setPhase] = useState('desk')

  const handleMonitorClick = useCallback(() => {
    setPhase((p) => (p === 'desk' ? 'zooming' : p))
  }, [])

  const handleZoomComplete = useCallback(() => setPhase('boot'), [])
  const handleBootComplete = useCallback(() => setPhase('os'), [])
  const handlePowerOff = useCallback(() => setPhase('desk'), [])

  const inOS = phase === 'boot' || phase === 'os'

  return (
    <div className="app">
      <DeskScene
        phase={phase}
        onMonitorClick={handleMonitorClick}
        onZoomComplete={handleZoomComplete}
      />

      {phase === 'desk' && (
        <div className="intro-hint">
          <span className="intro-name">Annas Setiawan</span>
          <span className="intro-sep" />
          <span>UI/UX Designer — click the monitor to enter</span>
        </div>
      )}

      <div className={`os-layer ${inOS ? 'os-layer--on' : ''}`}>
        {phase === 'boot' && <BootSequence onComplete={handleBootComplete} />}
        {phase === 'os' && <Desktop onPowerOff={handlePowerOff} />}
      </div>
    </div>
  )
}
