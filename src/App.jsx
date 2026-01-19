import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { Scene } from './Scene'
import Interface from './components/Interface'

function App() {
  const [activePlanet, setActivePlanet] = useState(null)

  return (
    <>
      <Canvas camera={{ position: [0, 40, 60], fov: 45 }}>
        <Suspense fallback={null}>
          <Scene setActivePlanet={setActivePlanet} />
        </Suspense>
      </Canvas>
      <Interface activePlanet={activePlanet} setActivePlanet={setActivePlanet} />
    </>
  )
}

export default App
