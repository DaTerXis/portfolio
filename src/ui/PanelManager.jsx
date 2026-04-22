import { AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'
import { ProjectPanel } from './ProjectPanel'
import { LaptopPanel } from './LaptopPanel'

const PROJECT_PANELS = ['padlock', 'calendar', 'plant', 'painting', 'chips', 'book']

export function PanelManager() {
  const activePanel = useStore(s => s.activePanel)

  return (
    <AnimatePresence mode="wait">
      {activePanel && (
        activePanel === 'laptop'
          ? <LaptopPanel key="laptop" />
          : PROJECT_PANELS.includes(activePanel)
            ? <ProjectPanel key={activePanel} panelId={activePanel} />
            : null
      )}
    </AnimatePresence>
  )
}