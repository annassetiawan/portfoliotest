import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Html } from '@react-three/drei'

// Monitor sits centered on the desk; the screen plane is the click target.
export default function Monitor({ interactive, onClick, poweredOn }) {
  const [hovered, setHovered] = useState(false)
  const screen = useRef()
  const led = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (screen.current) {
      // standby: faint breathing glow, brighter when hovered, off-white when powered
      const base = poweredOn ? 1.4 : hovered ? 0.55 : 0.18 + Math.sin(t * 1.6) * 0.06
      screen.current.material.emissiveIntensity += (base - screen.current.material.emissiveIntensity) * 0.1
    }
    if (led.current) {
      led.current.material.emissiveIntensity = poweredOn ? 0.2 : 1.5 + Math.sin(t * 2.2) * 0.8
    }
  })

  const hover = (v) => {
    if (!interactive) return
    setHovered(v)
    document.body.style.cursor = v ? 'pointer' : 'auto'
  }

  return (
    <group position={[0, 0.9, -0.3]}>
      {/* stand */}
      <mesh position={[0, 0.05, 0.02]} castShadow>
        <cylinderGeometry args={[0.11, 0.14, 0.02, 28]} />
        <meshStandardMaterial color="#1c1c24" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.05, 0.34, 0.04]} />
        <meshStandardMaterial color="#1c1c24" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* bezel */}
      <RoundedBox args={[1.18, 0.7, 0.045]} radius={0.02} smoothness={4} position={[0, 0.55, 0.02]} castShadow>
        <meshStandardMaterial color="#15151c" roughness={0.35} metalness={0.5} />
      </RoundedBox>

      {/* screen (click target) */}
      <mesh
        ref={screen}
        position={[0, 0.55, 0.046]}
        onClick={(e) => {
          if (!interactive) return
          e.stopPropagation()
          hover(false)
          onClick()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          hover(true)
        }}
        onPointerOut={() => hover(false)}
      >
        <planeGeometry args={[1.1, 0.62]} />
        <meshStandardMaterial color="#05050a" emissive="#8d9bff" emissiveIntensity={0.18} roughness={0.2} />
      </mesh>

      {/* power LED */}
      <mesh ref={led} position={[0, 0.225, 0.045]}>
        <sphereGeometry args={[0.008, 12, 12]} />
        <meshStandardMaterial color="#9aa8ff" emissive="#9aa8ff" emissiveIntensity={1.5} />
      </mesh>

      {hovered && interactive && (
        <Html position={[0, 0.96, 0]} center style={{ pointerEvents: 'none' }}>
          <div className="monitor-hint">⏻ &nbsp;power on</div>
        </Html>
      )}
    </group>
  )
}
