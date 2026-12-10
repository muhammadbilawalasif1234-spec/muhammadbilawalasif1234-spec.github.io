import { motion } from 'framer-motion'
import { Check, Layers3 } from 'lucide-react'
import type { PointerEvent } from 'react'
import { projects } from '../data/portfolioData'
import ProjectMediaShowcase from './ProjectMediaShowcase'
import ProjectActionLinks from './ProjectActionLinks'
import { projectCaseStudies } from '../data/projects'
import { projectMedia } from '../data/projectMedia'
import type { ProjectCaseStudyId } from '../data/projects'
import SectionHeading from './SectionHeading'

interface ProjectsSectionProps {
  onOpenCaseStudy: (projectId: ProjectCaseStudyId) => void
}

function updateProjectSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - bounds.left) / bounds.width) * 100
  const y = ((event.clientY - bounds.top) / bounds.height) * 100
  event.currentTarget.style.setProperty('--spotlight-x', `${x}%`)
  event.currentTarget.style.setProperty('--spotlight-y', `${y}%`)
}

function resetProjectSpotlight(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--spotlight-x')
  event.currentTarget.style.removeProperty('--spotlight-y')
}

export default function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  return (
    <section className="projects-section section-space" id="projects">
      <div className="page-shell">
        <SectionHeading
          label="02 / SELECTED WORK"
          title="More products. Real problems."
          description="A closer look at the product thinking, engineering decisions, and details behind my recent work."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card project-${project.accent}`}
              key={project.name}
              onPointerMove={updateProjectSpotlight}
              onPointerLeave={resetProjectSpotlight}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="project-card-top">
                <span className="project-number">{String(index + 2).padStart(2, '0')} / 03</span>
                <span className="project-mark"><Layers3 size={18} /></span>
              </div>
              <ProjectMediaShowcase projectName={project.name} media={projectMedia[project.mediaKey]} compact />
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
                <ProjectActionLinks
                  compact
                  caseStudy={projectCaseStudies[project.mediaKey]}
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
