import { useState } from 'react' 
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import { Modal } from './Modal'

// --- lecture des videos explicative ---

function VideoPlayer({ url }) {
  return (
    <video
      src={url}
      controls
      className="w-full rounded-xl border border-cozy-border/50 bg-black"
      style={{ maxHeight: '320px' }}
    >
      Ton navigateur ne supporte pas la lecture vidéo.
    </video>
  )
}

function ScreenGallery({ screens }) {
  const [current, setCurrent] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  return (
    <>
      <div className="space-y-3">
        {/* Conteneur principal */}
        <div 
          className="relative w-full rounded-xl overflow-hidden bg-cozy-surface border border-cozy-border/50 cursor-zoom-in group"
          onClick={() => setIsZoomed(true)}
        >
          <img
            src={screens[current]}
            alt={`Screenshot ${current + 1}`}
            className="w-full object-cover max-h-64 transition-transform duration-300 group-hover:scale-105"
          />
          
          {screens.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); setCurrent(i => (i - 1 + screens.length) % screens.length); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center z-10"
              >
                ‹
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setCurrent(i => (i + 1) % screens.length); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center z-10"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Miniatures */}
        {screens.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
            {screens.map((s, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`flex-shrink-0 w-16 h-12 rounded-md overflow-hidden border-2 ${current === i ? 'border-cozy-amber' : 'border-transparent opacity-50'}`}
              >
                <img src={s} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* OVERLAY PLEIN ÉCRAN ULTRA SIMPLE (Sans Framer Motion) */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
        >
          {/* Bouton fermer */}
          <button className="absolute top-6 right-6 text-white/50 hover:text-white text-5xl font-light">
            ×
          </button>

          {/* Image en grand */}
          <img
            src={screens[current]}
            alt="Screenshot en plein écran"
            className="max-w-full max-h-full rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  )
}

// ─── AJOUT : visionneuse PDF inline ──────────────────────────
function PdfViewer({ url, label = 'Voir le PDF' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="space-y-2">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl border border-cozy-border hover:border-pink-500/50 text-cozy-cream/60 hover:text-pink-400 transition-all"
      >
        <span>📄</span>
        {open ? 'Fermer le PDF' : label}
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="rounded-xl overflow-hidden border border-cozy-border/50"
        >
          <iframe
            src={url}
            title={label}
            className="w-full"
            style={{ height: '480px' }}
          />
        </motion.div>
      )}
    </div>
  )
}

const MEDIA_TABS = ['infos', 'médias']

export function ProjectPanel({ panelId }) {
  const project = PROJECTS[panelId]
  const [tab, setTab] = useState('infos')  
  if (!project) return null

  const hasVideo   = !!project.video                       
  const hasScreens = project.screens && project.screens.length > 0  
  const hasCanva   = !!project.canva                          
  const hasBrief   = !!project.brief                          
  const hasMedia   = hasVideo || hasScreens || hasCanva || hasBrief  

  return (
    <Modal>
      <div className="p-8">
        {/* ── Header (inchangé) ── */}
        <motion.div className="flex items-start gap-4 mb-6" initial={{ opacity:0,y:-10 }} animate={{ opacity:1,y:0 }}>
          <div className="text-4xl w-16 h-16 flex items-center justify-center rounded-2xl flex-shrink-0" style={{ background: project.colorDim+'88', border:`1.5px solid ${project.color}44` }}>
            {project.emoji}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="font-display text-2xl font-bold text-cozy-cream">{project.title}</h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full" style={{ background:project.colorDim+'aa', color:project.color }}>{project.date}</span>
            </div>
            <p className="text-cozy-cream/60 text-sm">{project.subtitle}</p>
          </div>
        </motion.div>

        {/* ── AJOUT : onglets Infos / Médias ── */}
        {hasMedia && (
          <div className="flex gap-1 mb-6 p-1 rounded-xl bg-cozy-surface/60 border border-cozy-border/40 w-fit">
            {MEDIA_TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${
                  tab === t
                    ? 'bg-cozy-amber/20 text-cozy-amber border border-cozy-amber/30'
                    : 'text-cozy-cream/40 hover:text-cozy-cream/70'
                }`}
              >
                {t === 'infos' ? '📋 Infos' : '🎬 Médias'}
              </button>
            ))}
          </div>
        )}

        {/* ── Onglet INFOS (contenu existant, inchangé) ── */}
        {tab === 'infos' && (
          <>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full border" style={{ background:project.colorDim+'55', borderColor:project.color+'44', color:project.color }}>{tag}</span>
              ))}
            </div>
            <div className="mb-5">
              <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-2 font-mono">Le projet</h3>
              <p className="text-cozy-cream/80 text-sm leading-relaxed">{project.description}</p>
            </div>
            <div className="mb-5">
              <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">Points clés</h3>
              <ul className="space-y-2">
                {project.highlights.map((h,i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-cozy-cream/75">
                    <span style={{ color:project.color }} className="mt-0.5 flex-shrink-0">◆</span>{h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-5 p-4 rounded-xl" style={{ background:project.colorDim+'33', border:`1px solid ${project.color}22` }}>
              <h3 className="text-xs uppercase tracking-widest mb-2 font-mono" style={{ color:project.color }}>💡 Ce que j'ai appris</h3>
              <p className="text-cozy-cream/75 text-sm italic leading-relaxed">"{project.what_i_learned}"</p>
            </div>
            {/* ── Liens GitHub + Brief Epitech ── */}
            <div className="flex flex-wrap gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl border border-cozy-border hover:border-cozy-amber/60 text-cozy-cream/70 hover:text-cozy-amber transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </a>
              )}
              {/* ── AJOUT : bouton brief Epitech dans l'onglet infos ── */}
              {hasBrief && (
                <a href={project.brief} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl border border-cozy-border hover:border-pink-500/50 text-cozy-cream/60 hover:text-pink-400 transition-all">
                  <span>📄</span> Brief Epitech
                </a>
              )}
            </div>
          </>
        )}

        {/* ── AJOUT : onglet MÉDIAS ── */}
        {tab === 'médias' && (
          <div className="space-y-6">
            {/* Vidéo YouTube */}
            {hasVideo && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">🎬 Démo vidéo</h3>
                <VideoPlayer url={project.video} />
              </div>
            )}

            {/* Galerie screenshots (Alice uniquement) */}
            {hasScreens && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">🖼 Screenshots</h3>
                <ScreenGallery screens={project.screens} />
              </div>
            )}

            {/* Canva PDF (Alice uniquement) */}
            {hasCanva && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">📊 Présentation Canva</h3>
                <PdfViewer url={project.canva} label="Voir la présentation" />
              </div>
            )}

            {/* Brief Epitech */}
            {hasBrief && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">📋 Brief Epitech</h3>
                <PdfViewer url={project.brief} label="Voir le brief du projet" />
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  )
}