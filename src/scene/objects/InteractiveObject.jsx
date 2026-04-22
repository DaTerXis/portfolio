import { useRef, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../../store/useStore'
import gsap from 'gsap'
import * as THREE from 'three'

// ─── Vertex shader du glow ────────────────────────────────────
const glowVert = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal   = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir  = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`

// ─── Fragment shader du glow (Fresnel bleu) ───────────────────
const glowFrag = `
  uniform float uOpacity;
  uniform vec3  uColor;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float fresnel = pow(1.0 - abs(dot(vNormal, vViewDir)), uPower);
    gl_FragColor  = vec4(uColor, fresnel * uOpacity);
  }
`

// ─── Glow orb — sphère Fresnel animée ─────────────────────────
function GlowOrb({ hovered, radius }) {
  const meshRef = useRef()
  const matRef  = useRef(new THREE.ShaderMaterial({
    vertexShader:   glowVert,
    fragmentShader: glowFrag,
    uniforms: {
      uColor:   { value: new THREE.Color('#38bdf8') },
      uOpacity: { value: 0.32 },
      uPower:   { value: 2.8 },
    },
    transparent: true,
    side:        THREE.FrontSide,
    depthWrite:  false,
    blending:    THREE.AdditiveBlending,
  }))

  const scaleRef = useRef(0.72)

  useFrame(({ clock }) => {
    const mat = matRef.current
    if (!mat || !meshRef.current) return

    const tOpacity = hovered ? 0.92 : 0.32
    const tScale   = hovered ? 1.0  : 0.72
    const tPower   = hovered ? 1.5  : 2.8
    const tColor   = hovered
      ? new THREE.Color('#7dd3fc')
      : new THREE.Color('#38bdf8')

    const s = 0.07
    mat.uniforms.uOpacity.value += (tOpacity - mat.uniforms.uOpacity.value) * s
    mat.uniforms.uPower.value   += (tPower   - mat.uniforms.uPower.value)   * s
    mat.uniforms.uColor.value.lerp(tColor, 0.06)
    scaleRef.current            += (tScale   - scaleRef.current)            * s

    // Pulse sinusoïdal
    const freq  = hovered ? 2.4 : 0.85
    const amp   = hovered ? 0.055 : 0.025
    const pulse = 1.0 + Math.sin(clock.elapsedTime * freq) * amp
    meshRef.current.scale.setScalar(scaleRef.current * pulse)
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, 24, 24]} />
      <primitive object={matRef.current} attach="material" />
    </mesh>
  )
}

// ─── InteractiveObject ─────────────────────────────────────────
export function InteractiveObject({
  panelId,
  position       = [0, 0, 0],
  children,
  floatAmplitude = 0,
  staticRotation = [0, 0, 0],
  glowRadius     = 0.52,
}) {
  const groupRef         = useRef()
  const [hovered, setHovered] = useState(false)
  const baseY            = useRef(position[1])
  const setActivePanel   = useStore(s => s.setActivePanel)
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
      gsap.to(groupRef.current.position, { y: baseY.current, duration: 0.4, ease: 'power2.out' })
    }
  }, [setHoveredObject])

  const handleClick = useCallback((e) => {
    e.stopPropagation()
    if (!groupRef.current) return
    gsap.timeline()
      .to(groupRef.current.position, { y: baseY.current + 0.12, duration: 0.12, ease: 'power2.out' })
      .to(groupRef.current.position, { y: baseY.current,        duration: 0.35, ease: 'bounce.out' })
      .call(() => setActivePanel(panelId))
  }, [panelId, setActivePanel])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    if (hovered && floatAmplitude > 0) {
      groupRef.current.position.y =
        baseY.current + Math.sin(clock.elapsedTime * 3) * floatAmplitude
    }
  })

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={staticRotation}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      <GlowOrb hovered={hovered} radius={glowRadius} />
      {children}
    </group>
  )
}