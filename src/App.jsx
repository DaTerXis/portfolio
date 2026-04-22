import { useState, useEffect } from 'react'
import { Scene3D } from './scene/Scene3D'
import { PanelManager } from './ui/PanelManager'
import { Nav2D } from './components/atoms/Nav2D'
import { LoadingScreen } from './components/atoms/LoadingScreen'
import { MobilePortfolio } from './components/MobilePortfolio'
import { useMobile } from './hooks/useMobile'
import { useStore } from './store/useStore'

export default function App() {
  const isMobile = useMobile()
  const isLoaded = useStore(s => s.isLoaded)
  const [showLoader, setShowLoader] = useState(true)

  // Cache le loader 0.8s après que la scène soit prête
  useEffect(() => {
    if (isLoaded) {
      const t = setTimeout(() => setShowLoader(false), 800)
      return () => clearTimeout(t)
    }
  }, [isLoaded])

  // ── Version mobile ── pure 2D, performances optimales
  if (isMobile) {
    return <MobilePortfolio />
  }

  // ── Version desktop ── expérience 3D complète
  return (
    <div className="w-screen h-screen relative overflow-hidden bg-cozy-bg">

      {/* Loading screen */}
      <LoadingScreen visible={showLoader} />

      {/* Canvas Three.js — z-index 0 */}
      <Scene3D />

      {/* UI 2D superposée — z-index 10+ */}
      <Nav2D />

      {/* Panels (modales projets & laptop) — z-index 30 */}
      <PanelManager />

    </div>
  )
}