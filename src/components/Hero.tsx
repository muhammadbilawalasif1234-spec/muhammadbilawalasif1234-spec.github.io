import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, GitBranch, Link, Mail } from 'lucide-react'
import ivHome from '../assets/IV Editor/home.png'
import ivVideo from '../assets/IV Editor/videoEditor.png'
import { cvUrl, profile } from '../data/portfolioData'
import ProfilePhoto from './ProfilePhoto'

export default function Hero() {
  return (
    <section className="page-shell studio-hero" id="home">
      <div className="studio-hero-grid">
        <motion.div className="studio-hero-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
          <div className="studio-identity"><ProfilePhoto className="studio-avatar" alt="Muhammad Bilawal Asif"/><div><strong>{profile.name}</strong><span>Mobile &amp; full-stack developer · Lahore, PK</span></div></div>
          <p className="studio-availability"><span/> Open to meaningful opportunities</p>
          <h1>Building apps.<br/>Making AI <em>feel human.</em></h1>
          <p className="studio-intro">I build thoughtful mobile products at the intersection of design, native engineering and artificial intelligence. From the first screen to the final build.</p>
          <p className="studio-current">Currently at <strong>The Game Storm Studios</strong> · CMIT Program</p>
          <div className="studio-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={18}/></a><a className="button button-secondary" href={cvUrl} download><Download size={17}/> Download CV</a></div>
          <div className="studio-socials"><a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={16}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Link size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href={`mailto:${profile.email}`}><Mail size={16}/> Email <ArrowUpRight size={13}/></a></div>
        </motion.div>
        <motion.a href="#work" className="studio-hero-art" aria-label="Explore I&V Editor flagship project" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65 }}>
          <div className="art-grid" aria-hidden="true"/>
          <div className="art-top"><span><i/> PROJECT SPOTLIGHT</span><ArrowUpRight size={20}/></div>
          <div className="art-phones"><div className="art-phone art-phone-back"><img src={ivVideo} alt="I&V Editor video editing interface" decoding="async"/></div><div className="art-phone art-phone-front"><img src={ivHome} alt="I&V Editor home interface" decoding="async" fetchPriority="high"/></div></div>
          <div className="art-caption"><div><strong>I&amp;V Editor</strong><span>Photo · Video · AI · AR</span></div><span className="art-index">01 / 03</span></div>
        </motion.a>
      </div>
      <div className="studio-tech"><span>MY TOOLKIT</span>{['React Native','TypeScript','Native Android','Firebase','Generative AI'].map(t=><strong key={t}>{t}</strong>)}</div>
    </section>
  )
}
