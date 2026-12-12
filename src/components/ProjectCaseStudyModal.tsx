import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, BookOpen, Check, ChevronRight, Download, GitBranch, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ProjectCaseStudy } from '../data/projects'
import type { ProjectMedia } from '../data/projectMedia'
import ProjectMediaShowcase from './ProjectMediaShowcase'

interface ProjectCaseStudyModalProps {
  caseStudy: ProjectCaseStudy
  media: ProjectMedia
  onClose: () => void
}

export default function ProjectCaseStudyModal({
  caseStudy,
  media,
  onClose,
}: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()

    return () => {
      document.documentElement.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`case-study-dialog project-${caseStudy.id === 'Spendly' ? 'violet' : 'blue'}`}
      aria-labelledby="case-study-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          onClose()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        className="case-study-panel"
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="case-study-header">
          <div>
            <span className="case-study-eyebrow"><BookOpen size={13} /> CASE STUDY · {caseStudy.eyebrow}</span>
            <h2 id="case-study-title">{caseStudy.name}</h2>
          </div>
          <button type="button" className="case-study-close" onClick={onClose} aria-label="Close case study" autoFocus>
            <X size={20} />
          </button>
        </header>

        <div className="case-study-scroll">
          <div className="case-study-intro-grid">
            <div className="case-study-summary">
              <section className="case-study-summary-card">
                <span className="case-study-section-label">THE PROBLEM</span>
                <p>{caseStudy.problemStatement}</p>
              </section>
              <section className="case-study-summary-card">
                <span className="case-study-section-label">PRODUCT VISION</span>
                <p>{caseStudy.productVision}</p>
              </section>
              <section className="case-study-summary-card">
                <span className="case-study-section-label">THE APPROACH</span>
                <p>{caseStudy.solutionOverview}</p>
              </section>
              <section className="case-study-summary-card"><span className="case-study-section-label">MY CONTRIBUTION</span><p>Mobile UI implementation, AI-assisted development and integration, testing and Android build workflows. The architecture below describes the project, not a claim of independent implementation.</p></section>
              <div className="case-study-stack" aria-label="Technology stack">
                {caseStudy.techStack.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </div>

            <section className="case-study-media" aria-label={`${caseStudy.name} media preview`}>
              <ProjectMediaShowcase projectName={caseStudy.name} media={media} compact />
            </section>
          </div>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span className="case-study-section-label">UNDER THE HOOD</span>
              <h3>Project architecture overview</h3>
              <p>Conceptual overview of the project workflow.</p>
            </div>
            <ol className="architecture-flow">
              {caseStudy.architectureFlow.map((node, index) => (
                <li className="architecture-step" key={node.title}>
                  <span className={`architecture-layer architecture-layer-${node.layer}`}>{node.layer}</span>
                  <h4>{node.title}</h4>
                  <p>{node.description}</p>
                  {index < caseStudy.architectureFlow.length - 1 && (
                    <ChevronRight className="architecture-arrow" size={18} aria-hidden="true" />
                  )}
                  {index < caseStudy.architectureFlow.length - 1 && (
                    <ArrowDown className="architecture-arrow-mobile" size={16} aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span className="case-study-section-label">ENGINEERING DETAILS</span>
              <h3>Project approaches &amp; challenges</h3>
            </div>
            <div className="case-study-challenges">
              {caseStudy.engineeringHighlights.map((highlight, index) => (
                <article className="case-study-challenge" key={highlight.title}>
                  <span className="challenge-number">0{index + 1}</span>
                  <h4>{highlight.title}</h4>
                  <p className="challenge-label">Challenge</p>
                  <p>{highlight.challenge}</p>
                  <p className="challenge-label">Approach</p>
                  <p>{highlight.solution}</p>
                </article>
              ))}
            </div>
          </section>

          <footer className="case-study-footer">
            <div className="case-study-footer-copy">
              <span className="case-study-section-label">TAKE A CLOSER LOOK</span>
              <h3>{caseStudy.githubUrl || caseStudy.apkDownloadUrl ? 'Try the app or explore the code.' : 'Project in active development.'}</h3>
            </div>
            <div className="case-study-links">
              {caseStudy.githubUrl && <a className="button button-secondary" href={caseStudy.githubUrl} target="_blank" rel="noreferrer">
                <GitBranch size={15} /> GitHub <ArrowUpRight size={14} />
              </a>}
              {caseStudy.apkDownloadUrl && (
                <a className="button button-apk" href={caseStudy.apkDownloadUrl} target="_blank" rel="noreferrer">
                  <Download size={15} /> Download APK <small>{caseStudy.apkSize}</small> <ArrowUpRight size={14} />
                </a>
              )}
              {caseStudy.expoPreviewUrl && (
                <a className="button button-primary" href={caseStudy.expoPreviewUrl} target="_blank" rel="noreferrer">
                  <Check size={15} /> Live preview <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </footer>
        </div>
      </motion.div>
    </dialog>
  )
}
