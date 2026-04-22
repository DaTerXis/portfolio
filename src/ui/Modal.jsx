import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const panel = {
  hidden: { opacity: 0, scale: 0.92, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 22, stiffness: 300 } },
  exit:   { opacity: 0, scale: 0.95, y: 16, transition: { duration: 0.2 } },
}

export function Modal({ children, wide = false }) {
  const closePanel = useStore(s => s.closePanel)

  return (
    <motion.div
      className="absolute inset-0 z-30 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,3,1,0.75)', backdropFilter: 'blur(8px)' }}
      variants={backdrop}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={closePanel}
    >
      <motion.div
        className={`
          relative w-full bg-cozy-card border border-cozy-border rounded-2xl shadow-2xl
          overflow-y-auto custom-scroll max-h-[90vh]
          ${wide ? 'max-w-3xl' : 'max-w-xl'}
        `}
        style={{ boxShadow: '0 0 60px rgba(245,158,11,0.12), 0 30px 60px rgba(0,0,0,0.6)' }}
        variants={panel}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={closePanel}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-cozy-border/50 hover:bg-cozy-border text-cozy-cream/60 hover:text-cozy-cream transition-all"
          aria-label="Fermer"
        >
          ✕
        </button>

        {children}
      </motion.div>
    </motion.div>
  )
}