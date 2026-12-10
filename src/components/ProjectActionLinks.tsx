import { ArrowUpRight, BookOpen, Download, GitBranch } from 'lucide-react'
import type { ProjectCaseStudy, ProjectCaseStudyId } from '../data/projects'

interface ProjectActionLinksProps {
  caseStudy: ProjectCaseStudy
  onOpenCaseStudy: (projectId: ProjectCaseStudyId) => void
  compact?: boolean
}

export default function ProjectActionLinks({
  caseStudy,
  onOpenCaseStudy,
  compact = false,
}: ProjectActionLinksProps) {
  return (
    <div className={`project-action-links${compact ? ' project-action-links-compact' : ''}`}>
      {caseStudy.apkDownloadUrl && (
        <a
          className="button button-apk"
          href={caseStudy.apkDownloadUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Download ${caseStudy.name} Android APK, ${caseStudy.apkSize}`}
        >
          <Download size={15} />
          <span>Download APK</span>
          <small>{caseStudy.apkSize}</small>
        </a>
      )}
      <button
        className="button button-case-study"
        type="button"
        onClick={() => onOpenCaseStudy(caseStudy.id)}
      >
        <BookOpen size={15} /> Read Case Study
      </button>
      {caseStudy.githubUrl && <a className="button button-github" href={caseStudy.githubUrl} target="_blank" rel="noreferrer">
        <GitBranch size={15} /> View on GitHub <ArrowUpRight size={13} />
      </a>}
    </div>
  )
}
