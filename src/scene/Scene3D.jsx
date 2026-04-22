import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import { WarmLights } from './Lights'
import { CameraController } from './Camera'
import {
  Room, Desk, Bed, Shelf, Window, Chair, Rug, DeskLamp, DecorPlant,
  Padlock, Calendar, Plant, Painting, Chips, Book, Laptop
} from './objects/RoomObjects'
import { useStore } from '../store/useStore'

function SceneContent() {
  const isLoaded = useStore(s => s.isLoaded)
  const setLoaded = useStore(s => s.setLoaded)

  // Déclenche le flag "chargé" après le premier rendu
  if (!isLoaded) setTimeout(setLoaded, 100)

  return (
    <>
      <CameraController />
      <WarmLights />

      {/* Environnement pour les reflets ambiants */}
      <Environment preset="apartment" />

      {/* Étoiles légères pour le plafond */}
      <Stars radius={5} depth={2} count={80} factor={0.3} saturation={0} fade speed={0.5} />

      {/* ── Structure de la chambre ── */}
      <Room />
      <Desk />
      <Bed />
      <Shelf />
      <Window />
      <Chair />
      <Rug />
      <DeskLamp />

      {/* Plantes décoratives non interactives */}
      <DecorPlant position={[5.2, 0, -3.5]} scale={1.2} />
      <DecorPlant position={[-5.5, 2.84, -3.9]} scale={0.8} />

      {/* ── 7 Objets interactifs ── */}
      <Padlock />
      <Calendar />
      <Plant />
      <Painting />
      <Chips />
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
        toneMapping: 3, // ACESFilmicToneMapping
        toneMappingExposure: 1.1,
        powerPreference: 'high-performance',
      }}
      className="absolute inset-0"
      aria-label="Chambre 3D interactive — portfolio de Paul Ramet"
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>

      {/* Contrôles orbitaux — désactivés quand un panel est ouvert */}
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