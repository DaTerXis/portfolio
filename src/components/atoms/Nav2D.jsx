import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'
import { PERSONAL } from '../../data/projects'

const navItems = [
  { id:'laptop',   label:'À propos',  icon:'💻', color:'#4F7CFF' },
  { id:'padlock',  label:'CyberSec',  icon:'🔒', color:'#EF4444' },
  { id:'calendar', label:'E-Todo',    icon:'📅', color:'#3B82F6' },
  { id:'plant',    label:'Hackathon', icon:'🌱', color:'#22C55E' },
  { id:'painting', label:'Social',    icon:'🎨', color:'#A855F7' },
  { id:'chips',    label:'Next-Buy',  icon:'🛒', color:'#F97316' },
  { id:'book',     label:'Alice',     icon:'📖', color:'#EC4899' },
]

export function Nav2D() {
  const [open, setOpen]     = useState(false)
  const setActivePanel      = useStore(s => s.setActivePanel)
  const activePanel         = useStore(s => s.activePanel)

  if (activePanel) return null

  const go = (id) => { setActivePanel(id); setOpen(false) }

  return (
    <>
      {/* Bouton menu */}
      <motion.button
        className="absolute top-5 left-5 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl
          bg-cozy-card/80 border border-cozy-border/60 text-cozy-cream/80 hover:text-cozy-amber
          hover:border-cozy-amber/40 transition-all glass"
        style={{ boxShadow:'0 4px 24px rgba(0,0,0,0.4)' }}
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
        aria-label="Menu de navigation"
      >
        <div className="flex flex-col justify-center gap-1 w-4 h-4">
          <span className={`block h-0.5 bg-current transition-all origin-center ${open ? 'rotate-45 translate-y-[3px]' : ''}`} />
          <span className={`block h-0.5 bg-current transition-all ${open ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block h-0.5 bg-current transition-all origin-center ${open ? '-rotate-45 -translate-y-[3px]' : ''}`} />
        </div>
        <span className="text-sm font-mono">Navigation</span>
      </motion.button>

      {/* Menu déroulant */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="absolute top-[4.2rem] left-5 z-20 w-60 bg-cozy-card/90 border border-cozy-border/60 rounded-2xl overflow-hidden glass"
            style={{ boxShadow:'0 16px 48px rgba(0,0,0,0.6)' }}
            initial={{ opacity:0, y:-10, scale:0.96 }}
            animate={{ opacity:1, y:0,  scale:1 }}
            exit={{   opacity:0, y:-8,  scale:0.97 }}
            transition={{ type:'spring', damping:20, stiffness:300 }}
          >
            <div className="px-4 py-3 border-b border-cozy-border/40">
              <p className="text-xs font-mono text-cozy-cream/35 uppercase tracking-widest">Explore la chambre</p>
            </div>
            <div className="py-2">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-cozy-border/30 transition-colors group"
                  initial={{ opacity:0, x:-8 }}
                  animate={{ opacity:1, x:0 }}
                  transition={{ delay: i*0.04 }}
                  whileHover={{ x:3 }}
                >
                  <span className="text-base w-6 text-center">{item.icon}</span>
                  <span className="text-sm font-body text-cozy-cream/65 group-hover:text-cozy-cream transition-colors">{item.label}</span>
                  <span className="ml-auto w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background:item.color }} />
                </motion.button>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-cozy-border/40">
              <a href={PERSONAL.cv} download="Paul_Ramet_CV.pdf"
                className="flex items-center gap-2 text-xs font-mono text-cozy-amber/65 hover:text-cozy-amber transition-colors">
                ⬇ Télécharger mon CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Hints */}
      <HoverHint />

      {/* Nom discret en haut à droite */}
      <div className="absolute top-5 right-5 z-10 text-right pointer-events-none select-none">
        <p className="font-display text-cozy-cream/45 text-sm">{PERSONAL.name}</p>
        <p className="font-mono text-cozy-cream/22 text-xs">{PERSONAL.title}</p>
      </div>
    </>
  )
}

function HoverHint() {
  const showHint      = useStore(s => s.showHint)
  const hoveredObject = useStore(s => s.hoveredObject)

  if (!showHint) return null

  return (
    <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10 pointer-events-none">
      <AnimatePresence mode="wait">

        {hoveredObject ? (
          <motion.div
            key="hover-hint"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: 4,  scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <div
              className="flex items-center gap-2.5 px-6 py-3 rounded-2xl glass"
              style={{
                background: 'rgba(245,158,11,0.18)',
                border: '1.5px solid rgba(245,158,11,0.55)',
                boxShadow: '0 0 24px rgba(245,158,11,0.25), 0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.9 }}
                className="text-base"
              >
              </motion.span>
              <span className="text-sm font-mono font-medium text-black">
                Clique pour en savoir plus
              </span>
            </div>
          </motion.div>

        ) : (
          <motion.div
            key="base-hint"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1,  y: 0  }}
            exit={{    opacity: 0,  y: 6  }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div
              className="flex items-center gap-3 px-7 py-3.5 rounded-2xl glass"
              style={{
                background: 'rgba(34,26,15,0.75)',
                border: '1px solid rgba(61,46,26,0.7)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
              }}
            >
              <motion.span
                className="text-lg"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              >
                🖱
              </motion.span>
              <span className="text-sm font-mono text-cozy-cream/55">
                Clique sur les objets &nbsp;·&nbsp; Utilise le menu pour naviguer
              </span>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}