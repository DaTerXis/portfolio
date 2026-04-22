export function WarmLights() {
  return (
    <>
      {/* Lumière ambiante douce — teinte crème */}
      <ambientLight intensity={0.35} color="#fff5e4" />

      {/* Soleil filtrant par la fenêtre */}
      <directionalLight
        position={[6, 8, 4]}
        intensity={1.1}
        color="#ffd580"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.001}
      />

      {/* Lampe de bureau — point light chaud orange */}
      <pointLight
        position={[1.2, 1.8, 0.2]}
        intensity={1.4}
        color="#ff8c42"
        distance={5}
        decay={2}
        castShadow
      />

      {/* Lampe de chevet — point light très chaud */}
      <pointLight
        position={[-2.5, 1.2, 1.5]}
        intensity={0.8}
        color="#ffaa55"
        distance={4}
        decay={2}
      />

      {/* Fill light doux côté opposé */}
      <hemisphereLight
        skyColor="#fff0d0"
        groundColor="#4a3728"
        intensity={0.25}
      />

      {/* Lumière de remplissage arrière pour éviter le noir total */}
      <directionalLight
        position={[-4, 3, -4]}
        intensity={0.2}
        color="#c084fc"
      />
    </>
  )
}