import { DoubleSide } from 'three'
import { solarSystemData } from './data'

export function Orbits() {
  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      {solarSystemData.map((planet) => {
        if (planet.radius === 0) return null
        
        return (
          <mesh key={planet.name}>
            <ringGeometry args={[planet.radius - 0.05, planet.radius + 0.05, 128]} />
            <meshBasicMaterial color="#ffffff" opacity={0.1} transparent side={DoubleSide} />
          </mesh>
        )
      })}
    </group>
  )
}
