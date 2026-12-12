import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useMedia, useReducedMotion } from '../hooks/useMedia'

/* ─── Single elegant torus knot ──────────────────────────────────────────── */
function Art({ low, still }: { low: boolean; still: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame(({ clock, pointer }) => {
    if (!mesh.current || still) return
    const t = clock.elapsedTime
    mesh.current.rotation.x += (pointer.y * -0.12 - mesh.current.rotation.x) * 0.03
    mesh.current.rotation.y += (pointer.x * 0.14 + t * 0.06 - mesh.current.rotation.y) * 0.03
    mesh.current.position.y = Math.sin(t * 0.7) * 0.06
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={2.8} color="#f8eed8" />
      <pointLight position={[-3, 2, 2]} intensity={12} color="#c8a96e" />
      <pointLight position={[2, -3, -1]} intensity={6} color="#6090aa" />
      <mesh ref={mesh}>
        {/* Slim elegant torus knot — not chunky */}
        <torusKnotGeometry args={[1, low ? 0.14 : 0.15, low ? 160 : 240, 16, 2, 3]} />
        <meshStandardMaterial
          color="#b08840"
          roughness={0.18}
          metalness={0.85}
        />
      </mesh>
    </>
  )
}

export default function Sculpture() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const low   = useMedia('(max-width: 767px)')
  const still = useReducedMotion()

  useEffect(() => {
    const el = wrap.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="w-full h-full" aria-hidden="true">
      <Canvas
        dpr={[1, low ? 1.2 : 1.6]}
        frameloop={visible && !still ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ antialias: !low, alpha: true, powerPreference: 'low-power' }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Art low={low} still={still} />
      </Canvas>
    </div>
  )
}
