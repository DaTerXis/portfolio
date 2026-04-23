/**
 * Éclairage de la chambre cozy.
 * Des spotlights ciblés mettent en avant chaque objet interactif.
 */
import { useState } from 'react'
import * as THREE from 'three'

export function WarmLights() {
  const [cibleTableau] = useState(() => {
    const obj = new THREE.Object3D()
    obj.position.set(-1.5, 2.5, -4.92) // La position exacte du tableau
    return obj
  })
  return (
    <>
      {/* ── Ambiance générale ── */}
      <ambientLight intensity={0.28} color="#fff5e4" />

      {/* Soleil filtrant par la fenêtre (côté gauche) */}
      <directionalLight
        position={[-5, 7, 3]}
        intensity={0.9}
        color="#ffd580"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.001}
      />

      {/* Fill light doux côté opposé */}
      <hemisphereLight skyColor="#fff0d0" groundColor="#3a2510" intensity={0.22} />

      {/* Lumière de remplissage arrière douce */}
      <directionalLight position={[4, 4, 5]} intensity={0.18} color="#ffe0b0" />

      {/* ── Lampe de bureau — point chaud sur le bureau ── */}
      <pointLight
        position={[2.6, 1.5, -4.2]}
        intensity={1.8}
        color="#ff9640"
        distance={3.5}
        decay={2}
        castShadow
      />

      {/* ── Spotlights sur chaque objet interactif ── */}

      {/* Cadenas sur la porte */}
      <spotLight
        position={[-4.5, 2.8, 1.8]}
        target-position={[-5.65, 1.3, 2.1]}
        intensity={12}
        angle={0.35}
        penumbra={0.6}
        color="#ffe8a0"
        distance={5}
        decay={2}
        castShadow={false}
      />

      {/* Calendrier au mur */}
      <spotLight
        position={[1.5, 3.2, -3.8]}
        target-position={[1.5, 1.55, -4.92]}
        intensity={10}
        angle={0.3}
        penumbra={0.5}
        color="#ffe0b0"
        distance={4}
        decay={2}
      />

      {/* Plante sur le bureau */}
      <spotLight
        position={[0.5, 2.5, -3.8]}
        target-position={[0.2, 0.85, -4.92]}
        intensity={8}
        angle={0.32}
        penumbra={0.55}
        color="#c8ffb0"
        distance={4}
        decay={2}
      />

      <primitive object={cibleTableau} />

      {/* 2. Le SpotLight du Tableau */}
      <spotLight
        position={[-1.5, 3.8, -3.5]}
        target={cibleTableau}   
        intensity={15}         
        angle={0.2}              
        penumbra={0.5}
        color="#ffddff"
        distance={10}
        decay={1}
        castShadow
      />

      {/* Caddie (Next-buy) */}
      <spotLight
        position={[2.6, 2.8, -3.6]}
        target-position={[2.6, 0.85, -4.5]}
        intensity={9}
        angle={0.33}
        penumbra={0.55}
        color="#ffe0a0"
        distance={4}
        decay={2}
      />

      {/* Livre Alice (étagère) */}
      <spotLight
        position={[-4.2, 4.0, -3.8]}
        target-position={[-4.2, 2.85, -4.92]}
        intensity={9}
        angle={0.28}
        penumbra={0.5}
        color="#ffb0d0"
        distance={4}
        decay={2}
      />

      {/* Laptop */}
      <spotLight
        position={[1.5, 3.0, -2.8]}
        target-position={[1.5, 0.88, -3.9]}
        intensity={10}
        angle={0.35}
        penumbra={0.6}
        color="#b0d0ff"
        distance={4}
        decay={2}
      />
    </>
  )
}