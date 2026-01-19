import { Stars, Sparkles, OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'
import { Planet } from './Planet'
import { Orbits } from './Orbits'
import { solarSystemData } from './data'

export function Scene({ setActivePlanet }) {
  return (
    <>
      <color attach="background" args={['#000000']} />
      
      {/* Background */}
      <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={500} scale={200} size={2} speed={0.2} opacity={0.5} color="#ffffff" />
      
      {/* Lights */}
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" distance={200} decay={1} />

      {/* Controls */}
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} maxDistance={200} minDistance={10} />

      {/* Solar System */}
      <group>
        <Orbits />
        {solarSystemData.map((planet) => (
            <Planet 
                key={planet.name} 
                planet={planet} 
                setActivePlanet={setActivePlanet} 
            />
        ))}
      </group>

      {/* Post Processing */}
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} radius={0.6} />
        <Noise opacity={0.02} />
        <Vignette eskil={false} offset={0.1} darkness={0.8} />
      </EffectComposer>
    </>
  )
}
