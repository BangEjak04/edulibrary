import { useARHitTest } from "@/hooks/useARHitTest"
import { useXR } from "@react-three/xr"
import { useEffect, useState, type PropsWithChildren } from "react"
import { useThree } from "@react-three/fiber"
import * as THREE from 'three'

export function ARScene({ children }: PropsWithChildren) {
  const { session } = useXR()
  const hitResult = useARHitTest()
  const [placedPosition, setPlacedPosition] = useState<THREE.Vector3 | null>(null)
  const [placedRotation, setPlacedRotation] = useState<THREE.Quaternion | null>(null)
  const { gl } = useThree()

  const isPresenting = !!session

  useEffect(() => {
    if (!isPresenting) {
      setPlacedPosition(null)
      setPlacedRotation(null)
    }
  }, [isPresenting])

  useEffect(() => {
    if (!isPresenting || !gl.xr) return

    const handleSelect = () => {
      if (hitResult && !placedPosition) {
        setPlacedPosition(hitResult.position.clone())
        setPlacedRotation(hitResult.rotation.clone())
      }
    }

    session?.addEventListener('select', handleSelect)
    
    return () => {
      session?.removeEventListener('select', handleSelect)
    }
  }, [isPresenting, hitResult, placedPosition, gl.xr, session])

  if (!isPresenting) {
    return (
      <group>
        {children}
      </group>
    )
  }

  return (
    <>
      {hitResult && !placedPosition && (
        <group
          position={hitResult.position}
          quaternion={hitResult.rotation}
        >
          {/* Ring luar */}
          <mesh rotation-x={-Math.PI / 2}>
            <ringGeometry args={[0.28, 0.32, 64]} />
            <meshBasicMaterial
              color="#4CAF50"
              opacity={0.8}
              transparent
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Ring dalam */}
          <mesh rotation-x={-Math.PI / 2}>
            <ringGeometry args={[0.15, 0.18, 64]} />
            <meshBasicMaterial
              color="#81C784"
              opacity={0.6}
              transparent
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Dot tengah */}
          <mesh rotation-x={-Math.PI / 2} position={[0, 0.001, 0]}>
            <circleGeometry args={[0.05, 32]} />
            <meshBasicMaterial
              color="#FFFFFF"
              opacity={0.9}
              transparent
            />
          </mesh>
        </group>
      )}

      {placedPosition && placedRotation && (
        <group
          position={placedPosition}
          quaternion={placedRotation}
          scale={0.25}
        >
          {children}
        </group>
      )}
    </>
  )
}