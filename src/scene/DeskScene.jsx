import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Desk from './Desk.jsx'
import Monitor from './Monitor.jsx'

const DESK_POS = new THREE.Vector3(0, 1.55, 2.35)
const DESK_LOOK = new THREE.Vector3(0, 1.18, -0.2)
const SCREEN_POS = new THREE.Vector3(0, 1.32, 0.42)
const SCREEN_LOOK = new THREE.Vector3(0, 1.32, -0.3)

function CameraRig({ phase, onZoomComplete }) {
  const { camera, pointer } = useThree()
  const target = useRef(new THREE.Vector3().copy(DESK_LOOK))
  const done = useRef(false)

  useFrame((_, delta) => {
    const zoomedIn = phase === 'zooming' || phase === 'boot' || phase === 'os'
    const d = Math.min(delta, 0.05)
    const speed = zoomedIn ? 2.6 : 2.8

    const goalPos = zoomedIn ? SCREEN_POS : DESK_POS
    const goalLook = zoomedIn ? SCREEN_LOOK : DESK_LOOK

    // subtle parallax while resting at the desk
    const px = zoomedIn ? 0 : pointer.x * 0.12
    const py = zoomedIn ? 0 : pointer.y * 0.06

    camera.position.x += (goalPos.x + px - camera.position.x) * (1 - Math.exp(-speed * d))
    camera.position.y += (goalPos.y + py - camera.position.y) * (1 - Math.exp(-speed * d))
    camera.position.z += (goalPos.z - camera.position.z) * (1 - Math.exp(-speed * d))

    target.current.lerp(goalLook, 1 - Math.exp(-speed * d))
    camera.lookAt(target.current)

    // Hand off to the boot screen while the camera is still settling — the
    // OS layer fades in over it, so waiting for full convergence reads as a hang.
    if (phase === 'zooming' && !done.current && camera.position.distanceTo(SCREEN_POS) < 0.45) {
      done.current = true
      onZoomComplete()
    }
    if (phase === 'desk') done.current = false
  })
  return null
}

export default function DeskScene({ phase, onMonitorClick, onZoomComplete }) {
  const interactive = phase === 'desk'

  return (
    <Canvas
      className="scene-canvas"
      shadows
      dpr={[1, 1.75]}
      camera={{ position: DESK_POS.toArray(), fov: 42, near: 0.1, far: 30 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#0b0a12']} />
      <fog attach="fog" args={['#0b0a12', 5, 13]} />

      <CameraRig phase={phase} onZoomComplete={onZoomComplete} />

      {/* soft ambient base */}
      <ambientLight intensity={0.35} color="#8d8bb8" />
      {/* cool key light from the window side */}
      <directionalLight
        position={[-3, 4.5, 2.5]}
        intensity={0.9}
        color="#aab4ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      {/* warm desk lamp */}
      <pointLight position={[0.95, 1.45, -0.25]} intensity={2.2} color="#ffb877" distance={3.5} decay={2} />
      {/* monitor glow spill */}
      <pointLight position={[0, 1.3, 0.3]} intensity={1.1} color="#7c8cff" distance={2.4} decay={2} />

      <Suspense fallback={null}>
        <Desk />
        <Monitor interactive={interactive} onClick={onMonitorClick} poweredOn={phase !== 'desk'} />
        <ContactShadows position={[0, 0.001, 0.2]} opacity={0.55} scale={8} blur={2.4} far={2} resolution={512} frames={1} />
      </Suspense>
    </Canvas>
  )
}
