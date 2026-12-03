import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PhoneShowcase from './components/PhoneShowcase'
import ProjectsSection from './components/ProjectsSection'
import SkillsAndExperience from './components/SkillsAndExperience'
import LiveGitHubRepos from './components/LiveGitHubRepos'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhoneShowcase />
        <ProjectsSection />
        <SkillsAndExperience />
        <LiveGitHubRepos />
      </main>
      <Footer />
    </>
  )
}
