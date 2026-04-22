import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'

export function Modal({ children, wide = false }) {
  const closePanel = useStore(s => s.closePanel)
  return (
    <motion.div
      className="absolute inset-0 z-30 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,3,1,0.75)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={closePanel}
    >
      <motion.div
        className={`relative w-full bg-cozy-card border border-cozy-border rounded-2xl shadow-2xl overflow-y-auto custom-scroll max-h-[90vh] ${wide ? 'max-w-3xl' : 'max-w-xl'}`}
        style={{ boxShadow: '0 0 60px rgba(245,158,11,0.12), 0 30px 60px rgba(0,0,0,0.6)' }}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 22, stiffness: 300 } }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={closePanel}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-cozy-border/50 hover:bg-cozy-border text-cozy-cream/60 hover:text-cozy-cream transition-all"
        >✕</button>
        {children}
      </motion.div>
    </motion.div>
  )
}