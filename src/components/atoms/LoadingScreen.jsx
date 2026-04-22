import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-cozy-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
        >
          {/* Particules flottantes */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-cozy-amber/40"
              style={{
                left: `${20 + i * 12}%`,
                top: `${40 + Math.sin(i) * 15}%`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Logo / nom */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl font-bold text-cozy-cream tracking-tight">
              Paul Ramet
            </h1>
            <p className="font-mono text-cozy-amber/60 text-sm mt-2 tracking-widest uppercase">
              Portfolio · 2025
            </p>
          </motion.div>

          {/* Barre de chargement */}
          <div className="w-48 h-0.5 bg-cozy-border/40 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cozy-amber/60 to-cozy-amber rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </div>

          <motion.p
            className="font-mono text-cozy-cream/30 text-xs mt-4"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Chargement de la chambre 3D...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}