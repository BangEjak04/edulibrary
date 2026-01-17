import { useRef } from "react"
import * as THREE from "three"

export function SunModel() {
  const modelRef = useRef<THREE.Mesh>(null!)

  return (
    <group>
      <mesh ref={modelRef}>
        <sphereGeometry args={[2, 64, 64]} />
      </mesh>
    </group>
  )
}