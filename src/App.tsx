import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PhoneShowcase from './components/PhoneShowcase'
import ProjectsSection from './components/ProjectsSection'
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal'
import SkillsAndExperience from './components/SkillsAndExperience'
import LiveGitHubRepos from './components/LiveGitHubRepos'
import Footer from './components/Footer'
import { projectCaseStudies, type ProjectCaseStudyId } from './data/projects'
import { projectMedia } from './data/projectMedia'

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudyId | null>(null)

  return (
    <MotionConfig reducedMotion="user">
      <>
        <Navbar />
        <main>
          <Hero />
          <PhoneShowcase onOpenCaseStudy={setActiveCaseStudy} />
          <ProjectsSection onOpenCaseStudy={setActiveCaseStudy} />
          <SkillsAndExperience />
          <LiveGitHubRepos />
        </main>
        <Footer />
        {activeCaseStudy && (
          <ProjectCaseStudyModal
            caseStudy={projectCaseStudies[activeCaseStudy]}
            media={projectMedia[activeCaseStudy]}
            onClose={() => setActiveCaseStudy(null)}
          />
        )}
      </>
    </MotionConfig>
  )
}
