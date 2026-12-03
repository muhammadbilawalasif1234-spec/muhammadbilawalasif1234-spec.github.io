import { motion } from 'framer-motion'
import { ArrowUpRight, Check, GitBranch, Layers3 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function ProjectsSection() {
  return (
    <section className="projects-section section-space" id="work">
      <div className="page-shell">
        <SectionHeading
          label="SELECTED WORK"
          title="Apps built with intention."
          description="A closer look at the product thinking, engineering decisions, and details behind my recent work."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card project-${project.accent}`}
              key={project.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number} / 02</span>
                <span className="project-mark"><Layers3 size={18} /></span>
              </div>
              <div className="project-preview">
                {project.accent === 'blue' ? (
                  <div className="ai-preview">
                    <div className="ai-preview-glow" />
                    <div className="ai-orb">✳</div>
                    <span className="ai-preview-label">YOUR AI, YOUR WAY</span>
                    <div className="ai-preview-bubbles"><i /><i /><i /></div>
                    <span className="ai-preview-caption">A little more possible.</span>
                  </div>
                ) : (
                  <div className="spend-preview">
                    <div className="spend-topline"><span>MONTHLY OVERVIEW</span><span>•••</span></div>
                    <div className="spend-total">Rs 84,250<span>.00</span></div>
                    <span className="spend-change">↗ 12.8% this month</span>
                    <div className="spend-graph">{[28, 43, 36, 67, 45, 80, 57, 92, 63, 76, 51, 72].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                    <div className="spend-bottom"><span>Balance at a glance</span><span>›</span></div>
                  </div>
                )}
              </div>
              <div className="project-content">
                <span className="project-eyebrow">{project.eyebrow}</span>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => <li key={highlight}><Check size={14} />{highlight}</li>)}
                </ul>
                <div className="project-tags">
                  {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                  <GitBranch size={16} /> View on GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
