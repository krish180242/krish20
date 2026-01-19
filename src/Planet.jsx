import { useRef, useState } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader, DoubleSide } from 'three'

export function Planet({ 
  planet, 
  setActivePlanet 
}) {
  const meshRef = useRef()
  const [hovered, setHover] = useState(false)
  
  // Load texture
  const colorMap = useLoader(TextureLoader, planet.texture)
  
  useFrame(({ clock }) => {
    if (planet.name === "Sun") {
        meshRef.current.rotation.y += planet.rotationSpeed
        return
    }

    const t = clock.getElapsedTime()
    
    // Orbital movement
    const x = Math.sin(t * planet.speed) * planet.radius
    const z = Math.cos(t * planet.speed) * planet.radius
    
    meshRef.current.position.set(x, 0, z)
    
    // Self rotation
    meshRef.current.rotation.y += planet.rotationSpeed
  })

  return (
    <group>
      {/* Planet Mesh */}
      <mesh 
        ref={meshRef}
        scale={hovered ? 1.1 : 1}
        onClick={(e) => {
            e.stopPropagation()
            setActivePlanet(planet.name)
        }}
        onPointerOver={() => {
            document.body.style.cursor = 'pointer'
            setHover(true)
        }}
        onPointerOut={() => {
            document.body.style.cursor = 'auto'
            setHover(false)
        }}
      >
        <sphereGeometry args={[planet.size, 64, 64]} />
        <meshStandardMaterial 
            map={colorMap} 
            emissive={planet.name === "Sun" ? 0xffaa00 : 0x000000}
            emissiveIntensity={planet.name === "Sun" ? 0.5 : 0}
        />
        
        {/* Rings for Saturn */}
        {planet.hasRings && (
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[planet.size * 1.4, planet.size * 2.2, 64]} />
                <meshStandardMaterial 
                    color="#C4A777" 
                    side={DoubleSide} 
                    transparent 
                    opacity={0.8} 
                />
            </mesh>
        )}
      </mesh>
    </group>
  )
}
