import { useRef, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../../store/useStore'
import gsap from 'gsap'
import * as THREE from 'three'

/**
 * Composant générique pour tout objet 3D interactif.
 * Reçoit une géométrie et des matériaux via children,
 * ou des props position/scale/color pour les primitives.
 */
export function InteractiveObject({
  panelId,
  position = [0, 0, 0],
  children,
  floatAmplitude = 0.04,
  floatSpeed = 1.5,
}) {
  const groupRef = useRef()
  const [hovered, setHovered] = useState(false)
  const baseY = useRef(position[1])
  const setActivePanel = useStore(s => s.setActivePanel)
  const setHoveredObject = useStore(s => s.setHoveredObject)

  const handlePointerEnter = useCallback((e) => {
    e.stopPropagation()
    setHovered(true)
    setHoveredObject(panelId)
    document.body.style.cursor = 'pointer'
  }, [panelId, setHoveredObject])

  const handlePointerLeave = useCallback((e) => {
    e.stopPropagation()
    setHovered(false)
    setHoveredObject(null)
    document.body.style.cursor = 'default'
    if (groupRef.current) {
      gsap.to(groupRef.current.position, {
        y: baseY.current,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }, [setHoveredObject])

  const handleClick = useCallback((e) => {
    e.stopPropagation()
    if (!groupRef.current) return
    // Petit bounce avant d'ouvrir le panel
    gsap.timeline()
      .to(groupRef.current.position, { y: baseY.current + 0.15, duration: 0.1, ease: 'power2.out' })
      .to(groupRef.current.position, { y: baseY.current, duration: 0.3, ease: 'bounce.out' })
      .call(() => setActivePanel(panelId))
  }, [panelId, setActivePanel])

  // Animation de flottaison au hover
  useFrame(({ clock }) => {
    if (!groupRef.current) return
    if (hovered) {
      groupRef.current.position.y =
        baseY.current + Math.sin(clock.elapsedTime * floatSpeed * 2) * floatAmplitude
    }
    // Rotation très légère en permanence
    groupRef.current.rotation.y += 0.002
  })

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1], position[2]]}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      {/* Halo de surbrillance au hover */}
      {hovered && (
        <mesh>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshBasicMaterial
            color="#f59e0b"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </mesh>
      )}
      {children}
    </group>
  )
}