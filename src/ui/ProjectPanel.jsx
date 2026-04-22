import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import { Modal } from './Modal'

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.35 } }),
}

export function ProjectPanel({ panelId }) {
  const project = PROJECTS[panelId]
  if (!project) return null

  return (
    <Modal>
      <div className="p-8">
        {/* Header */}
        <motion.div
          className="flex items-start gap-4 mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div
            className="text-4xl w-16 h-16 flex items-center justify-center rounded-2xl flex-shrink-0"
            style={{ background: project.colorDim + '88', border: `1.5px solid ${project.color}44` }}
          >
            {project.emoji}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="font-display text-2xl font-bold text-cozy-cream">{project.title}</h2>
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ background: project.colorDim + 'aa', color: project.color }}
              >
                {project.date}
              </span>
            </div>
            <p className="text-cozy-cream/60 font-body text-sm">{project.subtitle}</p>
          </div>
        </motion.div>

        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          custom={1} variants={item} initial="hidden" animate="visible"
        >
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 rounded-full border"
              style={{
                background: project.colorDim + '55',
                borderColor: project.color + '44',
                color: project.color,
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          className="mb-6"
          custom={2} variants={item} initial="hidden" animate="visible"
        >
          <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-2 font-mono">
            Le projet
          </h3>
          <p className="text-cozy-cream/80 font-body text-sm leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        {/* Highlights */}
        <motion.div
          className="mb-6"
          custom={3} variants={item} initial="hidden" animate="visible"
        >
          <h3 className="text-xs uppercase tracking-widest text-cozy-amber mb-3 font-mono">
            Points clés
          </h3>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-cozy-cream/75">
                <span style={{ color: project.color }} className="mt-0.5 flex-shrink-0">◆</span>
                {h}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Ce que j'ai appris */}
        <motion.div
          className="mb-6 p-4 rounded-xl"
          style={{ background: project.colorDim + '33', border: `1px solid ${project.color}22` }}
          custom={4} variants={item} initial="hidden" animate="visible"
        >
          <h3 className="text-xs uppercase tracking-widest mb-2 font-mono" style={{ color: project.color }}>
            💡 Ce que j'ai appris
          </h3>
          <p className="text-cozy-cream/75 text-sm italic leading-relaxed">
            "{project.what_i_learned}"
          </p>
        </motion.div>

        {/* Links */}
        <motion.div
          className="flex gap-3"
          custom={5} variants={item} initial="hidden" animate="visible"
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl border border-cozy-border hover:border-cozy-amber/60 text-cozy-cream/70 hover:text-cozy-amber transition-all"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono px-4 py-2 rounded-xl border transition-all"
              style={{
                background: project.colorDim + '66',
                borderColor: project.color + '66',
                color: project.color,
              }}
            >
              <span>↗</span> Démo live
            </a>
          )}
        </motion.div>
      </div>
    </Modal>
  )
}