import { useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function Field({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null)
  const pointer = useRef({ x: 0, y: 0 })

  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      data[i * 3 + 2] = radius * Math.cos(phi)
    }
    return data
  }, [count])

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.x = event.clientX / window.innerWidth - 0.5
      pointer.current.y = event.clientY / window.innerHeight - 0.5
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])

  useFrame((state, delta) => {
    const field = points.current
    if (!field) return
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = window.scrollY / max
    field.rotation.y += delta * 0.012
    field.rotation.x = THREE.MathUtils.lerp(field.rotation.x, progress * 0.9, 0.04)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointer.current.x * 0.6, 0.03)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -pointer.current.y * 0.6, 0.03)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        sizeAttenuation
        color="#d6ecff"
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  )
}

export default function Starfield({ still, dense }: { still: boolean; dense: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 70 }}
        dpr={[1, 1.5]}
        frameloop={still ? "demand" : "always"}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <Field count={dense ? 2400 : 1000} />
      </Canvas>
    </div>
  )
}
