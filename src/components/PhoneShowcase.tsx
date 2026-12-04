import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MessageCircle, Wallet } from 'lucide-react'
import ProjectMediaShowcase from './ProjectMediaShowcase'
import ProjectActionLinks from './ProjectActionLinks'
import { projectCaseStudies } from '../data/projects'
import { projectMedia } from '../data/projectMedia'
import type { ProjectCaseStudyId } from '../data/projects'

interface PhoneShowcaseProps {
  onOpenCaseStudy: (projectId: ProjectCaseStudyId) => void
}

const apps: {
  name: ProjectCaseStudyId
  short: string
  description: string
  icon: typeof MessageCircle | typeof Wallet
  accent: string
}[] = [
  {
    name: 'AI-ChatBotApp',
    short: 'AI CHAT',
    description: 'A calmer space to think, create, and get things done with AI.',
    icon: MessageCircle,
    accent: 'showcase-blue',
  },
  {
    name: 'Spendly',
    short: 'FINANCE',
    description: 'Everyday money, made a little easier to understand.',
    icon: Wallet,
    accent: 'showcase-violet',
  },
]

export default function PhoneShowcase({ onOpenCaseStudy }: PhoneShowcaseProps) {
  const [active, setActive] = useState(0)
  const app = apps[active]
  const media = projectMedia[app.name]

  return (
    <section className="showcase-section section-space" id="showcase">
      <div className="page-shell showcase-layout">
        <div className="showcase-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> PRODUCT IN FOCUS</span>
          <h2>Small details.<br /><span>Big difference.</span></h2>
          <p>Two products, one shared belief: great mobile software should feel effortless. Take a closer look at how the interfaces come together.</p>
          <div className="app-switcher" role="tablist" aria-label="Choose an app preview">
            {apps.map((item, index) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={active === index ? 'app-tab app-tab-active' : 'app-tab'}
                onClick={() => setActive(index)}
              >
                <item.icon size={16} /> {item.name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              className="showcase-app-info"
              key={app.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <span className="app-type">{app.short}</span>
              <p>{app.description}</p>
              <div className="app-detail"><Check size={15} /> {media.images.length ? `${media.images.length} app screens` : 'New app preview coming soon'}</div>
            </motion.div>
          </AnimatePresence>
          <ProjectActionLinks
            caseStudy={projectCaseStudies[app.name]}
            onOpenCaseStudy={onOpenCaseStudy}
          />
        </div>
        <div className={`showcase-preview ${app.accent}`}>
          <AnimatePresence mode="wait">
            <motion.div
              className="showcase-media-content"
              key={app.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <ProjectMediaShowcase projectName={app.name} media={media} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
