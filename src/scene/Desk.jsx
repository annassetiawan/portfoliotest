import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const wood = { color: '#6b4f3a', roughness: 0.65, metalness: 0.05 }
const darkMetal = { color: '#1c1c24', roughness: 0.4, metalness: 0.6 }
const plastic = { color: '#26262e', roughness: 0.55, metalness: 0.15 }

function Keyboard() {
  const keys = useMemo(() => {
    const out = []
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        out.push([(c - 5.5) * 0.038, 0, (r - 1.5) * 0.04])
      }
    }
    return out
  }, [])
  return (
    <group position={[0, 0.955, 0.42]}>
      <RoundedBox args={[0.52, 0.025, 0.19]} radius={0.01} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial {...plastic} />
      </RoundedBox>
      {keys.map((p, i) => (
        <mesh key={i} position={[p[0], 0.016, p[2]]}>
          <boxGeometry args={[0.03, 0.012, 0.03]} />
          <meshStandardMaterial color="#3a3a46" roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

function Lamp() {
  return (
    <group position={[0.95, 0.93, -0.3]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.09, 0.11, 0.025, 24]} />
        <meshStandardMaterial {...darkMetal} />
      </mesh>
      <mesh position={[0, 0.22, 0]} rotation={[0, 0, -0.25]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.45, 12]} />
        <meshStandardMaterial {...darkMetal} />
      </mesh>
      <mesh position={[-0.13, 0.46, 0]} rotation={[0, 0, 1.1]} castShadow>
        <coneGeometry args={[0.08, 0.16, 24, 1, true]} />
        <meshStandardMaterial color="#2a2a33" roughness={0.4} metalness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.16, 0.43, 0]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial color="#ffd9a0" emissive="#ffb877" emissiveIntensity={2.5} />
      </mesh>
    </group>
  )
}

function PCTower() {
  const strip = useRef()
  useFrame(({ clock }) => {
    if (strip.current) strip.current.material.emissiveIntensity = 1.6 + Math.sin(clock.elapsedTime * 1.5) * 0.5
  })
  return (
    <group position={[-1.05, 0.36, -0.1]}>
      <RoundedBox args={[0.26, 0.62, 0.55]} radius={0.02} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#14141b" roughness={0.35} metalness={0.5} />
      </RoundedBox>
      <mesh ref={strip} position={[0.131, 0, 0.18]}>
        <boxGeometry args={[0.004, 0.5, 0.015]} />
        <meshStandardMaterial color="#7c6cf0" emissive="#7c6cf0" emissiveIntensity={1.8} />
      </mesh>
    </group>
  )
}

function Plant() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        rot: (i / 7) * Math.PI * 2,
        tilt: 0.5 + (i % 3) * 0.18,
        len: 0.1 + (i % 2) * 0.04,
      })),
    [],
  )
  return (
    <group position={[-0.85, 0.93, -0.35]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.055, 0.045, 0.09, 20]} />
        <meshStandardMaterial color="#c9b8a3" roughness={0.8} />
      </mesh>
      {leaves.map((l, i) => (
        <group key={i} rotation={[0, l.rot, 0]} position={[0, 0.04, 0]}>
          <mesh position={[0.05, l.len, 0]} rotation={[0, 0, -l.tilt]} castShadow>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#4d7a4f" roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function Desk() {
  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#15131d" roughness={0.9} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, 2.5, -1.45]} receiveShadow>
        <planeGeometry args={[20, 6]} />
        <meshStandardMaterial color="#191725" roughness={0.95} />
      </mesh>
      {/* accent wall light bar */}
      <mesh position={[0, 2.35, -1.43]}>
        <boxGeometry args={[1.8, 0.02, 0.02]} />
        <meshStandardMaterial color="#7c6cf0" emissive="#7c6cf0" emissiveIntensity={1.4} />
      </mesh>

      {/* desktop slab */}
      <RoundedBox args={[2.5, 0.055, 1.1]} radius={0.015} smoothness={3} position={[0, 0.9, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...wood} />
      </RoundedBox>
      {/* legs */}
      {[[-1.15, -0.45], [1.15, -0.45], [-1.15, 0.45], [1.15, 0.45]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.44, z]} castShadow>
          <boxGeometry args={[0.05, 0.88, 0.05]} />
          <meshStandardMaterial {...darkMetal} />
        </mesh>
      ))}

      {/* desk mat */}
      <mesh position={[0.1, 0.929, 0.42]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.95, 0.36]} />
        <meshStandardMaterial color="#22202e" roughness={0.85} />
      </mesh>

      <Keyboard />

      {/* mouse */}
      <mesh position={[0.42, 0.952, 0.44]} scale={[1, 0.55, 1.5]} castShadow>
        <sphereGeometry args={[0.035, 20, 20]} />
        <meshStandardMaterial color="#30303a" roughness={0.45} />
      </mesh>

      {/* mug */}
      <group position={[0.62, 0.96, 0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.1, 24]} />
          <meshStandardMaterial color="#d8cfc4" roughness={0.6} />
        </mesh>
        <mesh position={[0.055, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.028, 0.007, 10, 20]} />
          <meshStandardMaterial color="#d8cfc4" roughness={0.6} />
        </mesh>
      </group>

      <Lamp />
      <PCTower />
      <Plant />
    </group>
  )
}
