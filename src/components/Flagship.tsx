import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Camera, Image as ImageIcon, Video, Sparkles } from 'lucide-react'
import { projectMedia } from '../data/projectMedia'
import type { ProjectCaseStudyId } from '../data/projects'

const features = [
  { icon: ImageIcon, title: 'Photo studio', detail: 'Crop, transform, adjust and apply filters.' },
  { icon: Video, title: 'Video studio', detail: 'Timeline-based editing and media export.' },
  { icon: Sparkles, title: 'AI tools', detail: 'On-device enhancement and background editing workflows.' },
  { icon: Camera, title: 'Live AR camera', detail: 'Real-time creative camera experiences in development.' },
]

export default function Flagship({ onOpenCaseStudy }: { onOpenCaseStudy: (id: ProjectCaseStudyId) => void }) {
  const screens = projectMedia['IV-Editor'].images
  const [active, setActive] = useState(0)
  return (
    <section id="work" className="page-shell section-space flagship-section">
      <div className="flagship-heading"><span className="studio-label">01 / FLAGSHIP PROJECT</span><span className="studio-label muted-label">MOBILE ENGINEERING · AI / AR</span></div>
      <motion.article className="flagship-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flagship-copy">
          <span className="project-status"><span /> IN DEVELOPMENT</span>
          <h2>I&amp;V Editor<span>.</span></h2>
          <p className="flagship-lead">A creative studio in your pocket.</p>
          <p className="flagship-description">An Android-first photo and video editor bringing native media processing, AI-assisted tools and augmented reality into a unified mobile experience.</p>
          <div className="flagship-features">{features.map(({ icon: Icon, title, detail }) => <div key={title}><Icon size={20} aria-hidden="true"/><h3>{title}</h3><p>{detail}</p></div>)}</div>
          <div className="studio-tags">{['React Native CLI','TypeScript','ONNX Runtime','FFmpeg','CameraX'].map(t => <span key={t}>{t}</span>)}</div>
          <button className="button button-primary" onClick={() => onOpenCaseStudy('IV-Editor')}>Explore case study <ArrowUpRight size={18}/></button>
        </div>
        <div className="flagship-gallery">
          <div className="gallery-top"><span>INTERFACE SHOWCASE</span><span>{String(active+1).padStart(2,'0')} / {String(screens.length).padStart(2,'0')}</span></div>
          <div className="flagship-screen-stage"><img key={screens[active].src} src={screens[active].src} alt={`I&V Editor — ${screens[active].label}`} loading="lazy" decoding="async"/></div>
          <div className="gallery-tabs" aria-label="Choose I&V Editor screen">{screens.map((screen,i) => <button key={screen.src} aria-pressed={i===active} onClick={() => setActive(i)}>{screen.label}</button>)}</div>
        </div>
      </motion.article>
    </section>
  )
}
