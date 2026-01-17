import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useTexture } from "@react-three/drei"
import * as THREE from "three"

import EarthDayMap from "@/assets/textures/2k_earth_daymap.jpg"
import EarthNightMap from "@/assets/textures/2k_earth_nightmap.jpg"
import EarthNormalMap from "@/assets/textures/2k_earth_normal_map.jpg"
import EarthSpecularMap from "@/assets/textures/2k_earth_specular_map.jpg"
import EarthCloudsMap from "@/assets/textures/2k_earth_clouds.jpg"

// Shader untuk atmosfer glow
const atmosphereVertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
  }
`

export function EarthModel() {
  const earthRef = useRef<THREE.Mesh>(null!)
  const cloudRef = useRef<THREE.Mesh>(null!)
  const atmosphereRef = useRef<THREE.Mesh>(null!)

  const [day, night, normal, specular, clouds] = useTexture([
    EarthDayMap,
    EarthNightMap,
    EarthNormalMap,
    EarthSpecularMap,
    EarthCloudsMap
  ])

  useFrame((_state, delta) => {
    earthRef.current.rotation.y += delta * 0.05
    cloudRef.current.rotation.y += delta * 0.07
  })

  return (
    <group>
      {/* Cahaya Utama (Matahari) */}
      <directionalLight position={[5, 3, 5]} intensity={2} color="#ffffff" />
      
      {/* Cahaya Ambient untuk sisi gelap */}
      <ambientLight intensity={0.1} />
      
      {/* Cahaya Hemisphere untuk gradasi natural */}
      <hemisphereLight 
        color="#ffffff" 
        groundColor="#080820" 
        intensity={0.3} 
      />

      {/* Bumi */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          map={day}
          normalMap={normal}
          specularMap={specular}
          specular={new THREE.Color(0x333333)}
          emissiveMap={night}
          emissive={new THREE.Color(0xffff88)}
          emissiveIntensity={1.5}
          shininess={15}
        />
      </mesh>

      {/* Awan */}
      <mesh ref={cloudRef}>
        <sphereGeometry args={[2.02, 64, 64]} />
        <meshStandardMaterial
          alphaMap={clouds}
          transparent={true}
          opacity={0.8}
          color="white"
        />
      </mesh>

      {/* Atmosfer Glow */}
      <mesh ref={atmosphereRef} scale={1.15}>
        <sphereGeometry args={[2, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent={true}
        />
      </mesh>
    </group>
  )
}