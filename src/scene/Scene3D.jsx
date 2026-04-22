import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { WarmLights } from './Lights'
import { CameraController } from './Camera'
import {
  Room, Desk, Bed, Shelf, Chair, Rug, DeskLamp, DecorPlant,
  Padlock, Calendar, Plant, Painting, ShoppingCart, Book, Laptop
} from './objects/RoomObjects'
import { useStore } from '../store/useStore'

function SceneContent() {
  const isLoaded = useStore(s => s.isLoaded)
  const setLoaded = useStore(s => s.setLoaded)

  if (!isLoaded) setTimeout(setLoaded, 100)

  return (
    <>
      <CameraController />
      <WarmLights />
      <Environment preset="apartment" />

      {/* Structure chambre */}
      <Room />
      <Desk />
      <Bed />
      <Shelf />
      <Chair />
      <Rug />
      <DeskLamp />

      {/* Plantes déco */}
      <DecorPlant position={[4.8, 0, -4.7]} scale={1.3} />
      <DecorPlant position={[-5.5, 2.82, -4.92]} scale={0.75} />

      {/* 7 objets interactifs */}
      <Padlock />
      <Calendar />
      <Plant />
      <Painting />
      <ShoppingCart />
      <Book />
      <Laptop />
    </>
  )
}

export function Scene3D() {
  const activePanel = useStore(s => s.activePanel)

  return (
    <Canvas
      shadows
      camera={{ position: [0, 2.2, 6.5], fov: 55, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        toneMapping: 3,
        toneMappingExposure: 1.1,
        powerPreference: 'high-performance',
      }}
      className="absolute inset-0"
      aria-label="Chambre 3D interactive — portfolio de Paul Ramet"
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>

      <OrbitControls
        enabled={!activePanel}
        enablePan={false}
        minDistance={3.5}
        maxDistance={9}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.1}
        minAzimuthAngle={-Math.PI / 2.5}
        maxAzimuthAngle={Math.PI / 2.5}
        target={[0, 0.8, 0]}
        dampingFactor={0.06}
        enableDamping
      />
    </Canvas>
  )
}