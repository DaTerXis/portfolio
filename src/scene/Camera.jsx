import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useStore } from '../store/useStore'
import gsap from 'gsap'

const DEFAULT_POSITION = [0, 2.2, 6.5]
const DEFAULT_TARGET   = [0, 0.8, 0]

export function CameraController() {
  const { camera } = useThree()
  const activePanel = useStore(s => s.activePanel)
  const targetRef = useRef({ x: DEFAULT_TARGET[0], y: DEFAULT_TARGET[1], z: DEFAULT_TARGET[2] })

  useEffect(() => {
    camera.position.set(...DEFAULT_POSITION)
  }, [camera])

  useEffect(() => {
    if (activePanel) {
      gsap.to(camera.position, { z: 8, duration: 0.6, ease: 'power2.out' })
    } else {
      gsap.to(camera.position, {
        x: DEFAULT_POSITION[0], y: DEFAULT_POSITION[1], z: DEFAULT_POSITION[2],
        duration: 0.8, ease: 'power2.out',
      })
    }
  }, [activePanel, camera])

  useFrame(() => {
    camera.lookAt(targetRef.current.x, targetRef.current.y, targetRef.current.z)
  })

  return null
}