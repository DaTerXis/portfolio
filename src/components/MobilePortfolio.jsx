import { useState } from 'react'
import { motion } from 'framer-motion'
import { PERSONAL, PROJECTS, SKILLS, LEARNING, EXPERIENCES } from '../data/projects'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function Section({ title, children, className = '' }) {
  return (
    <motion.section
      className={`mb-10 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={fadeUp}
    >
      <h2 className="text-xs uppercase tracking-widest text-cozy-amber font-mono mb-4">{title}</h2>
      {children}
    </motion.section>
  )
}

export function MobilePortfolio() {
  const [expandedProject, setExpandedProject] = useState(null)

  return (
    <div
      className="w-full h-full overflow-y-auto custom-scroll bg-cozy-bg"
      style={{ background: 'linear-gradient(180deg, #0d0a07 0%, #110d08 100%)' }}
    >
      <div className="max-w-lg mx-auto px-5 py-12">

        {/* Hero */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-cozy-border overflow-hidden flex-shrink-0 border border-cozy-border/60">
              <img
                src={PERSONAL.photo}
                alt={PERSONAL.name}
                className="w-full h-full object-cover"
                onError={e => e.target.style.display='none'}
              />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-cozy-cream">{PERSONAL.name}</h1>
              <p className="text-cozy-amber font-mono text-xs mt-0.5">{PERSONAL.title}</p>
              <p className="text-green-400/70 text-xs mt-1">● {PERSONAL.seeking}</p>
            </div>
          </div>
          <blockquote className="border-l-2 border-cozy-amber/50 pl-4">
            <p className="text-cozy-cream/70 italic text-sm leading-relaxed">"{PERSONAL.tagline}"</p>
          </blockquote>

          {/* Note 3D */}
          <div className="mt-5 p-3 rounded-xl bg-cozy-amber/10 border border-cozy-amber/20 text-center">
            <p className="text-xs text-cozy-amber/80 font-mono">
              💻 Pour l'expérience 3D complète, ouvre ce site sur desktop
            </p>
          </div>
        </motion.div>

        {/* Projets */}
        <Section title="Projets">
          <div className="space-y-3">
            {Object.values(PROJECTS).map(project => (
              <motion.div
                key={project.id}
                className="rounded-xl border border-cozy-border/50 overflow-hidden"
                style={{ background: project.colorDim + '22' }}
              >
                <button
                  className="w-full flex items-center gap-3 p-4 text-left"
                  onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                >
                  <span className="text-xl">{project.emoji}</span>
                  <div className="flex-1">
                    <p className="text-cozy-cream font-body text-sm font-medium">{project.title}</p>
                    <p className="text-cozy-cream/40 text-xs">{project.subtitle}</p>
                  </div>
                  <motion.span
                    className="text-cozy-cream/40 text-xs"
                    animate={{ rotate: expandedProject === project.id ? 180 : 0 }}
                  >
                    ▼
                  </motion.span>
                </button>

                {expandedProject === project.id && (
                  <motion.div
                    className="px-4 pb-4 space-y-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(t => (
                        <span
                          key={t}
                          className="text-xs font-mono px-2 py-0.5 rounded-full"
                          style={{ background: project.colorDim + '66', color: project.color }}
                        >{t}</span>
                      ))}
                    </div>
                    <p className="text-cozy-cream/70 text-xs leading-relaxed">{project.description}</p>
                    <p className="text-cozy-cream/50 text-xs italic">"{project.what_i_learned}"</p>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-cozy-border/40 text-cozy-cream/60 hover:text-cozy-amber"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Compétences */}
        <Section title="Compétences">
          <div className="flex flex-wrap gap-2">
            {SKILLS.langages.concat(SKILLS.frameworks).map(skill => (
              <span
                key={skill}
                className="text-xs font-mono px-3 py-1.5 rounded-xl bg-cozy-border/40 border border-cozy-border/60 text-cozy-cream/70"
              >
                {skill}
              </span>
            ))}
          </div>
        </Section>

        {/* Réflexions */}
        <Section title="Ce que j'ai appris">
          <div className="space-y-3">
            {LEARNING.sections.map((s, i) => (
              <div key={i} className="p-4 rounded-xl bg-cozy-surface/50 border border-cozy-border/40">
                <div className="flex items-center gap-2 mb-2">
                  <span>{s.icon}</span>
                  <h3 className="text-cozy-cream/85 text-sm font-medium">{s.title}</h3>
                </div>
                <p className="text-cozy-cream/55 text-xs leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Expériences */}
        <Section title="Expériences & Centres d'intérêt">
          <div className="space-y-3">
            {EXPERIENCES.map((e, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-cozy-surface/40 border border-cozy-border/30">
                <span className="text-xl">{e.icon}</span>
                <div>
                  <p className="text-cozy-cream/85 text-sm font-medium">{e.title}</p>
                  <p className="text-cozy-cream/50 text-xs mt-0.5 leading-relaxed">{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section title="Contact">
          <div className="space-y-3">
            <a href={`mailto:${PERSONAL.email}`} className="flex items-center gap-3 p-4 rounded-xl bg-cozy-surface border border-cozy-border/50 hover:border-cozy-amber/40 transition-all">
              <span>✉️</span>
              <span className="text-cozy-cream/70 text-sm">{PERSONAL.email}</span>
            </a>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-cozy-surface border border-cozy-border/50 hover:border-cozy-amber/40 transition-all">
              <span>💻</span>
              <span className="text-cozy-cream/70 text-sm">github.com/DaTerXis</span>
            </a>
            <a href={PERSONAL.cv} download className="flex items-center gap-3 p-4 rounded-xl bg-cozy-amber/15 border border-cozy-amber/30 hover:border-cozy-amber/60 transition-all">
              <span>📄</span>
              <span className="text-cozy-amber text-sm font-mono">Télécharger mon CV</span>
            </a>
          </div>
        </Section>

        <p className="text-center text-cozy-cream/20 text-xs font-mono pb-8">
          © 2025 Paul Ramet · Fait avec React + Three.js
        </p>
      </div>
    </div>
  )
}