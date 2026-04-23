import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PERSONAL, SKILLS, LEARNING, EXPERIENCES } from '../data/projects'
import { Modal } from './Modal'

const tabs = [
  { id: 'about',    label: 'À propos',    icon: '👤' },
  { id: 'skills',   label: 'Compétences', icon: '⚡' },
  { id: 'learning', label: 'Réflexions',  icon: '📚' },
  { id: 'extra',    label: 'Expériences', icon: '🌍' },
  { id: 'contact',  label: 'Contact',     icon: '✉️' },
]

const tabAnim = {
  hidden:  { opacity: 0, x: 10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.22 } },
  exit:    { opacity: 0, x: -10, transition: { duration: 0.15 } },
}

// ── À propos ───────────────────────────────────────────────────
function AboutTab() {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-2xl bg-cozy-border flex-shrink-0 overflow-hidden border border-cozy-border/60">
          <img
            src={PERSONAL.photo}
            alt={PERSONAL.name}
            className="w-full h-full object-cover"
            onError={e => { e.target.style.display = 'none' }}
          />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-cozy-cream">{PERSONAL.name}</h2>
          <p className="text-cozy-amber font-mono text-sm mt-0.5">{PERSONAL.title}</p>
          <p className="text-green-400/80 text-xs mt-1.5">● {PERSONAL.seeking}</p>
          <p className="text-cozy-cream/40 text-xs mt-0.5">📍 {PERSONAL.location}</p>
        </div>
      </div>

      <blockquote className="border-l-2 border-cozy-amber pl-4">
        <p className="text-cozy-cream/80 italic text-sm leading-relaxed">"{PERSONAL.tagline}"</p>
      </blockquote>

      <div>
        <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-2 font-mono">Profil</h3>
        {PERSONAL.about.split('\n\n').map((p, i) => (
          <p key={i} className="text-cozy-cream/70 text-sm leading-relaxed mb-2">{p}</p>
        ))}
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">Langues</h3>
        <div className="flex gap-2 flex-wrap">
          {[['🇫🇷','Français','Natif'],['🇬🇧','Anglais','B1'],['🇮🇹','Italien','A2']].map(([f,l,v]) => (
            <div key={l} className="flex items-center gap-2 bg-cozy-border/30 px-3 py-1.5 rounded-lg text-sm">
              <span>{f}</span>
              <span className="text-cozy-cream/80">{l}</span>
              <span className="text-cozy-cream/40 text-xs font-mono">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap pt-1">
        <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-xl bg-cozy-border/40 hover:bg-cozy-border border border-cozy-border/60 hover:border-cozy-amber/40 text-cozy-cream/70 hover:text-cozy-cream transition-all">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-xl bg-blue-900/30 hover:bg-blue-900/50 border border-blue-800/40 hover:border-blue-600/60 text-blue-300/80 hover:text-blue-200 transition-all">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          LinkedIn
        </a>
        <a href={PERSONAL.cv} download="Paul_Ramet_CV.pdf"
          className="flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-xl bg-cozy-amber/20 hover:bg-cozy-amber/30 border border-cozy-amber/30 hover:border-cozy-amber/60 text-cozy-amber transition-all">
          ⬇ CV PDF
        </a>
      </div>
    </div>
  )
}

// ── Compétences ────────────────────────────────────────────────
function SkillsTab() {
  const cats = [
    { label:'Langages',        key:'langages',   color:'#F59E0B' },
    { label:'Frameworks & Libs',key:'frameworks', color:'#3B82F6' },
    { label:'Outils',          key:'outils',      color:'#22C55E' },
    { label:'Soft skills',     key:'soft',        color:'#A855F7' },
  ]
  return (
    <div className="space-y-5">
      {cats.map(cat => (
        <div key={cat.key}>
          <h3 className="text-xs uppercase tracking-widest mb-2 font-mono" style={{ color: cat.color }}>{cat.label}</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS[cat.key].map(s => (
              <motion.span key={s}
                className="text-sm font-mono px-3 py-1.5 rounded-xl border cursor-default"
                style={{ background: cat.color+'15', borderColor: cat.color+'33', color: cat.color+'cc' }}
                whileHover={{ scale: 1.05 }}
              >{s}</motion.span>
            ))}
          </div>
        </div>
      ))}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">Parcours</h3>
        <div className="space-y-2">
          {[
            { year:'2025', title:'Bachelor Epitech — 1ère année', sub:'Lyon' },
            { year:'2025', title:'Piscine 42', sub:'Concours d\'entrée réussi' },
            { year:'2025', title:'Baccalauréat général', sub:'Spécialité NSI et Maths' },
          ].map((item,i) => (
            <div key={i} className="flex gap-4 items-start">
              <span className="font-mono text-xs text-cozy-amber/70 w-10 flex-shrink-0 pt-0.5">{item.year}</span>
              <div>
                <p className="text-cozy-cream/85 text-sm">{item.title}</p>
                <p className="text-cozy-cream/40 text-xs">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Réflexions ─────────────────────────────────────────────────
function LearningTab() {
  return (
    <div className="space-y-4">
      <p className="text-cozy-cream/55 text-sm italic leading-relaxed border-l-2 border-cozy-amber/40 pl-4">
        {LEARNING.intro}
      </p>
      {LEARNING.sections.map((s, i) => (
        <motion.div key={i}
          className="p-4 rounded-xl bg-cozy-surface/80 border border-cozy-border/50"
          initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.1 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{s.icon}</span>
            <h3 className="text-cozy-cream font-medium text-sm">{s.title}</h3>
          </div>
          <p className="text-cozy-cream/60 text-sm leading-relaxed">{s.content}</p>
        </motion.div>
      ))}
    </div>
  )
}

// ── Expériences ────────────────────────────────────────────────
function ExtraTab() {
  return (
    <div className="space-y-3">
      <p className="text-cozy-cream/40 text-xs font-mono uppercase tracking-widest">Hors projets scolaires</p>
      {EXPERIENCES.map((exp, i) => (
        <motion.div key={i}
          className="p-4 rounded-xl bg-cozy-surface/80 border border-cozy-border/50 hover:border-cozy-amber/30 transition-all"
          initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.1 }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">{exp.icon}</span>
            <div>
              <h3 className="text-cozy-cream font-medium text-sm mb-1">{exp.title}</h3>
              <p className="text-cozy-cream/55 text-xs leading-relaxed mb-2">{exp.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map(t => (
                  <span key={t} className="text-xs font-mono px-2 py-0.5 rounded-full bg-cozy-border/50 text-cozy-cream/45">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ── Contact ────────────────────────────────────────────────────
function ContactTab() {
  return (
    <div className="space-y-4">
      <p className="text-cozy-cream/40 text-xs font-mono uppercase tracking-widest mb-2">
        Coordonnées
      </p>

      {/* Email */}
      <a href={`mailto:${PERSONAL.email}`}
        className="flex items-center gap-4 p-4 rounded-xl bg-cozy-surface border border-cozy-border hover:border-cozy-amber/40 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-cozy-amber/15 flex items-center justify-center text-xl flex-shrink-0">
          ✉️
        </div>
        <div>
          <p className="text-xs text-cozy-cream/35 font-mono mb-0.5">Email</p>
          <p className="text-sm text-cozy-cream/75 group-hover:text-cozy-amber transition-colors font-mono">
            {PERSONAL.email}
          </p>
        </div>
      </a>

      {/* Téléphone */}
      <a href={`tel:${PERSONAL.phone}`}
        className="flex items-center gap-4 p-4 rounded-xl bg-cozy-surface border border-cozy-border hover:border-cozy-amber/40 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-cozy-amber/15 flex items-center justify-center text-xl flex-shrink-0">
          📞
        </div>
        <div>
          <p className="text-xs text-cozy-cream/35 font-mono mb-0.5">Téléphone</p>
          <p className="text-sm text-cozy-cream/75 group-hover:text-cozy-amber transition-colors font-mono">
            {PERSONAL.phone}
          </p>
        </div>
      </a>

      {/* LinkedIn */}
      <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-4 p-4 rounded-xl bg-cozy-surface border border-cozy-border hover:border-blue-500/40 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-blue-900/30 flex items-center justify-center flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#60a5fa">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </div>
        <div>
          <p className="text-xs text-cozy-cream/35 font-mono mb-0.5">LinkedIn</p>
          <p className="text-sm text-blue-400/80 group-hover:text-blue-300 transition-colors font-mono truncate">
            paul-ramet-244871399
          </p>
        </div>
      </a>

      {/* GitHub */}
      <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-4 p-4 rounded-xl bg-cozy-surface border border-cozy-border hover:border-cozy-amber/40 transition-all group">
        <div className="w-10 h-10 rounded-xl bg-cozy-border/40 flex items-center justify-center flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-cozy-cream/60">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </div>
        <div>
          <p className="text-xs text-cozy-cream/35 font-mono mb-0.5">GitHub</p>
          <p className="text-sm text-cozy-cream/75 group-hover:text-cozy-amber transition-colors font-mono">
            github.com/DaTerXis
          </p>
        </div>
      </a>

      {/* Localisation */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-cozy-surface border border-cozy-border/50">
        <div className="w-10 h-10 rounded-xl bg-cozy-border/30 flex items-center justify-center text-xl flex-shrink-0">
          📍
        </div>
        <div>
          <p className="text-xs text-cozy-cream/35 font-mono mb-0.5">Localisation</p>
          <p className="text-sm text-cozy-cream/65 font-mono">{PERSONAL.location}</p>
        </div>
      </div>

    </div>
  )
}

// ── Composant principal ────────────────────────────────────────
export function LaptopPanel() {
  const [activeTab, setActiveTab] = useState('about')
  const components = { about:<AboutTab/>, skills:<SkillsTab/>, learning:<LearningTab/>, extra:<ExtraTab/>, contact:<ContactTab/> }

  return (
    <Modal wide>
      {/* Barre de tabs style terminal */}
      <div className="flex items-center gap-1 px-5 pt-5 pb-4 border-b border-cozy-border/50 overflow-x-auto">
        <div className="flex gap-1.5 mr-4 flex-shrink-0">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all
              ${activeTab === tab.id
                ? 'bg-cozy-amber/20 text-cozy-amber border border-cozy-amber/30'
                : 'text-cozy-cream/40 hover:text-cozy-cream/70 hover:bg-cozy-border/40'}`}
          >
            <span>{tab.icon}</span><span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} variants={tabAnim} initial="hidden" animate="visible" exit="exit">
            {components[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </Modal>
  )
}