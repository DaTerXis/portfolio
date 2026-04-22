import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { PROJECTS, PERSONAL } from '../../data/projects'

const navItems = [
  { id: 'laptop',   label: 'À propos',    icon: '💻', color: '#4F7CFF' },
  { id: 'padlock',  label: 'CyberSec',    icon: '🔒', color: '#EF4444' },
  { id: 'calendar', label: 'E-Todo',      icon: '📅', color: '#3B82F6' },
  { id: 'plant',    label: 'Hackathon',   icon: '🌱', color: '#22C55E' },
  { id: 'painting', label: 'Social',      icon: '🎨', color: '#A855F7' },
  { id: 'chips',    label: 'Next-Buy',    icon: '🛒', color: '#F97316' },
  { id: 'book',     label: 'Alice',       icon: '📖', color: '#EC4899' },
]

export function Nav2D() {
  const [open, setOpen] = useState(false)
  const setActivePanel = useStore(s => s.setActivePanel)
  const activePanel = useStore(s => s.activePanel)

  const handleNav = (id) => {
    setActivePanel(id)
    setOpen(false)
  }

  // Cacher la nav quand un panel est ouvert
  if (activePanel) return null

  return (
    <>
      {/* ── Bouton hamburger ── */}
      <motion.button
        className="absolute top-5 left-5 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl
          bg-cozy-card/80 border border-cozy-border/60 text-cozy-cream/80 hover:text-cozy-amber
          hover:border-cozy-amber/40 transition-all glass"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Menu de navigation"
        aria-expanded={open}
      >
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-4 h-4 flex flex-col justify-center gap-1"
        >
          <span className={`block h-0.5 bg-current transition-all ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
          <span className={`block h-0.5 bg-current transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-current transition-all ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
        </motion.div>
        <span className="text-sm font-mono">Navigation</span>
      </motion.button>

      {/* ── Menu déroulant ── */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="absolute top-16 left-5 z-20 w-60 bg-cozy-card/90 border border-cozy-border/60
              rounded-2xl overflow-hidden glass"
            style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,158,11,0.08)' }}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            aria-label="Menu principal"
          >
            {/* Header du menu */}
            <div className="px-4 py-3 border-b border-cozy-border/40">
              <p className="text-xs font-mono text-cozy-cream/40 uppercase tracking-widest">
                Explore la chambre
              </p>
            </div>

            {/* Items */}
            <div className="py-2">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left
                    hover:bg-cozy-border/30 transition-colors group"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ x: 3 }}
                >
                  <span className="text-base w-6 text-center">{item.icon}</span>
                  <span className="text-sm font-body text-cozy-cream/70 group-hover:text-cozy-cream transition-colors">
                    {item.label}
                  </span>
                  <span
                    className="ml-auto w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: item.color }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Footer menu */}
            <div className="px-4 py-3 border-t border-cozy-border/40">
              <a
                href={PERSONAL.cv}
                download="Paul_Ramet_CV.pdf"
                className="flex items-center gap-2 text-xs font-mono text-cozy-amber/70 hover:text-cozy-amber transition-colors"
              >
                <span>⬇</span> Télécharger mon CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ── Hint d'interaction (bas de l'écran) ── */}
      <HoverHint />

      {/* ── Titre discret en haut à droite ── */}
      <div className="absolute top-5 right-5 z-10 text-right pointer-events-none">
        <p className="font-display text-cozy-cream/50 text-sm">{PERSONAL.name}</p>
        <p className="font-mono text-cozy-cream/25 text-xs">{PERSONAL.title}</p>
      </div>
    </>
  )
}

function HoverHint() {
  const showHint = useStore(s => s.showHint)
  const hideHint = useStore(s => s.hideHint)
  const hoveredObject = useStore(s => s.hoveredObject)

  // Cache le hint définitivement après 5s
  if (!showHint) return null

  return (
    <AnimatePresence>
      {!hoveredObject ? (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          key="hint"
        >
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-cozy-card/70 border border-cozy-border/40 glass"
            style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
          >
            <motion.span
              className="text-cozy-cream/40 text-sm"
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              🖱
            </motion.span>
            <span className="text-xs font-mono text-cozy-cream/40">
              Clique sur les objets · Utilise le menu pour naviguer
            </span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          key="hover-hint"
        >
          <div className="px-4 py-2 rounded-xl bg-cozy-amber/20 border border-cozy-amber/30 glass">
            <span className="text-xs font-mono text-cozy-amber">
              Clique pour en savoir plus ✦
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}