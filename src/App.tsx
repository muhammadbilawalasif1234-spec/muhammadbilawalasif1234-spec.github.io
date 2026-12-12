import { useEffect, useState, useRef } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Download, GitBranch, Link, Menu, X, Sparkles, Camera, Video, Layers3, Braces, GraduationCap, Award, Mail, Expand, ChevronLeft, ChevronRight, Check, Cpu } from 'lucide-react'
import { profile, cvUrl, credentials, education, experience, skillGroups, projects } from './data/portfolioData'
import { projectCaseStudies, type ProjectCaseStudyId } from './data/projects'
import { projectMedia } from './data/projectMedia'
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal'
import LiveGitHubRepos from './components/LiveGitHubRepos'
import CopyCredentialIdButton from './components/CopyCredentialIdButton'
import CopyEmailButton from './components/CopyEmailButton'
import SkillMark from './components/SkillMark'
import portrait from './assets/profile.jpeg'
import spendlyHome from './assets/spendly/homescreen.png'
import spendlyStats from './assets/spendly/statistics.png'
import aiHome from './assets/ai-chatbot/main.png'
import aiChat from './assets/ai-chatbot/chatScreen.png'

const screens = projectMedia['IV-Editor'].images
const nav = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact']]
const caseIds = ['IV-Editor', 'Spendly', 'AI-ChatBotApp'] as const
const screenNotes = ['Discover the creative workspace and its editing tools.', 'Explore the photo editing interface and AI-assisted workflows.', 'Review the video editing workspace and timeline tools.', 'Preview the live camera and AR experience.', 'Explore settings and model management.']
const features = [{ icon: Sparkles, title: 'AI photo tools', detail: 'Enhancement & background removal' }, { icon: Video, title: 'Video studio', detail: 'Native editing & media processing' }, { icon: Camera, title: 'AR camera', detail: 'Real-time creative camera workflows' }, { icon: Layers3, title: 'Model management', detail: 'Download & processing feedback' }]
function Phone({ src, label, className = '', eager = false }: { src: string; label: string; className?: string; eager?: boolean }) {
  return <div className={`v2-phone ${className}`}><img src={src} alt={label} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>
}
function App() {
  const [active, setActive] = useState<ProjectCaseStudyId | null>(null)
  const [screen, setScreen] = useState(0)
  const [menu, setMenu] = useState(false)
  const [section, setSection] = useState('#home')
  const [expanded, setExpanded] = useState(false)
  const previewDialog = useRef<HTMLDialogElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: .001 })
  const changeScreen = (delta: number) => setScreen(i => (i + delta + screens.length) % screens.length)
  const openCase = (id: ProjectCaseStudyId) => { window.location.hash = `case/${id}` }
  const closeCase = () => { window.location.replace('#work') }
  useEffect(() => {
    const readHash = () => {
      const id = window.location.hash.slice(6)
      setActive(window.location.hash.startsWith('#case/') && caseIds.some(x => x === id) ? id as ProjectCaseStudyId : null)
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        let current = '#home'
        for (const [, href] of nav) {
          if ((document.querySelector(href)?.getBoundingClientRect().top ?? Infinity) <= 150) current = href
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12) current = '#contact'
        setSection(current)
      })
    }
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    const dialog = previewDialog.current
    if (!expanded || !dialog) return
    const old = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'; if (!dialog.open) dialog.showModal()
    return () => { document.documentElement.style.overflow = old; if (dialog.open) dialog.close() }
  }, [expanded])
  return <MotionConfig reducedMotion="user"><div className="v2 v3" id="home">
    <a className="v2-skip" href="#work">Skip to work</a>
    <header className="v2-header"><motion.div className="v3-progress" style={{scaleX: progress}} aria-hidden="true"/><div className="v2-nav"><a className="v2-logo" href="#home" aria-label="Bilawal home">BA<span>.</span></a><nav aria-label="Main navigation" className={menu ? 'v2-links open' : 'v2-links'}>{nav.map(([label, href]) => <a key={href} href={href} aria-current={section === href ? 'location' : undefined} onClick={() => setMenu(false)}>{label}</a>)}</nav><a className="v2-nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={16}/></a><button className="v2-menu" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div></header>
    <main>
      <section className="v2-hero v2-shell">
        <div className="v2-hero-copy"><div className="v2-kicker"><span className="v2-dot"/> OPEN TO JUNIOR & ASSOCIATE MOBILE ROLES</div><h1>Building thoughtful<br/><em>mobile apps<span>.</span></em></h1><div className="v2-intro"><img src={portrait} alt="Muhammad Bilawal Asif"/><div><strong>Muhammad Bilawal Asif</strong><p>{profile.title}</p></div></div><p className="v2-lead">Computer Science graduate with completed mobile development internship experience. I turn Figma designs into React Native interfaces using AI-assisted workflows, while strengthening my independent coding skills.</p><div className="v2-actions"><a className="v2-btn primary" href="#work">Explore selected work <ArrowDown size={18}/></a><a className="v2-btn secondary" href={cvUrl} download>Download CV <Download size={17}/></a></div><div className="v2-social"><a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Link size={17}/> LinkedIn</a><span>Lahore, Pakistan</span></div></div>
        <motion.div className="v2-hero-art" initial={{opacity:0, y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}><div className="v2-orbit orbit-one"/><div className="v2-orbit orbit-two"/><div className="v2-art-label"><span>PROJECT SPOTLIGHT / 01</span><strong>I&V Editor</strong><small>AI · MEDIA · AUGMENTED REALITY</small></div><div className="v2-hero-phones"><Phone src={screens[2].src} label="I&V Editor video editing interface" className="v2-back-phone" eager/><Phone src={screens[0].src} label="I&V Editor home interface" className="v2-front-phone" eager/></div><a href="#work" className="v2-art-link">EXPLORE THE PROJECT <ArrowUpRight size={18}/></a><span className="v2-art-index">ANDROID FIRST</span></motion.div>
      </section>
      <div className="v3-proof v2-shell"><div><strong>03</strong><span>Featured mobile projects</span></div><div><strong>{credentials.length.toString().padStart(2, '0')}</strong><span>Listed credentials</span></div><div><strong>BSCS</strong><span>Computer Science graduate</span></div></div><div className="v2-tech-strip"><div className="v2-shell"><span>MY TOOLKIT</span>{['React Native','TypeScript','Android','Firebase','Generative AI','Figma'].map(x=><strong key={x}>{x}</strong>)}</div></div>
      <section id="work" className="v2-shell v2-section"><div className="v2-section-head"><div><span className="v2-kicker">01 / SELECTED WORK</span><h2>Made to <em>matter.</em></h2></div><p>Selected internship and practice projects, with a focus on UI implementation, integration and practical learning.</p></div>
        <article className="v2-flagship"><div className="v2-flag-copy"><div className="v2-project-label"><span>01 / FLAGSHIP PROJECT</span><span className="v2-status"><i/> In development</span></div><h3>I&V<br/>Editor<span>.</span></h3><p className="v2-project-sub">AI-assisted photo & video editor.</p><p>Android-first multimedia project covering photo editing, video editing, AI tools and AR camera workflows. My contribution included mobile UI implementation, AI-assisted integration, Android builds and troubleshooting. Features and release stability are still being tested.</p><div className="v2-feature-grid">{features.map(({icon: Icon,title,detail},i)=><button type="button" key={title} aria-pressed={screen===i+1} onClick={()=>setScreen(i+1)}><Icon size={20}/><strong>{title}</strong><small>{detail}</small><ArrowUpRight className="v3-feature-arrow" size={15}/></button>)}</div><div className="v2-tags">{['React Native CLI','ONNX Runtime','FFmpeg','CameraX'].map(x=><span key={x}>{x}</span>)}</div><button className="v2-btn primary" onClick={()=>openCase('IV-Editor')}>Explore case study <ArrowUpRight size={18}/></button></div><div className="v2-flag-visual"><div className="v3-preview-top"><span className="v2-preview-label">SCREENSHOT TOUR · NOT A LIVE APP</span><button type="button" className="v3-icon" aria-label="Expand selected screenshot" onClick={()=>setExpanded(true)}><Expand size={19}/></button></div><div className="v2-preview-stage"><Phone src={screens[(screen+1)%screens.length].src} label={screens[(screen+1)%screens.length].label} className="v2-preview-side"/><motion.button type="button" className="v3-preview-trigger" onClick={()=>setExpanded(true)} aria-label={`Expand ${screens[screen].label}`} key={screen} initial={{opacity:.5,y:8}} animate={{opacity:1,y:0}} transition={{duration:.22}}><Phone src={screens[screen].src} label={screens[screen].label} className="v2-preview-main"/></motion.button></div><div className="v3-tour"><button className="v3-icon" onClick={()=>changeScreen(-1)} aria-label="Previous screen"><ChevronLeft/></button><div aria-live="polite"><strong>{screens[screen].label} <small>{screen+1}/{screens.length}</small></strong><p>{screenNotes[screen]}</p></div><button className="v3-icon" onClick={()=>changeScreen(1)} aria-label="Next screen"><ChevronRight/></button></div><div className="v2-tabs" aria-label="Choose app screen">{screens.map((s,i)=><button key={s.label} aria-pressed={i===screen} onClick={()=>setScreen(i)}>{s.label}</button>)}</div></div></article>
        <div className="v3-architecture"><div><span className="v2-kicker">UNDER THE HOOD</span><h3>One creative workflow.</h3><p>Conceptual workflow overview · implementation and release validation ongoing.</p></div><div className="v3-pipeline">{[{title:"Interface",desc:"React Native",Icon:Layers3},{title:"Processing",desc:"Native Android / ONNX",Icon:Cpu},{title:"Output",desc:"Media preview & export",Icon:Check}].map(({title,desc,Icon},i)=><div key={title}><span>0{i+1}</span><Icon size={24}/><strong>{title}</strong><small>{desc}</small></div>)}</div></div>
        <div className="v2-project-grid" id="projects">{[...projects].reverse().map((p,i)=><article className={`v2-project ${p.mediaKey==='Spendly'?'mint':'lilac'}`} key={p.name}><div className="v2-project-visual"><span>0{i+2} / {p.eyebrow}</span><Phone src={p.mediaKey==='Spendly'?spendlyStats:aiChat} label={`${p.name} secondary screen`} className="v2-card-back"/><Phone src={p.mediaKey==='Spendly'?spendlyHome:aiHome} label={`${p.name} main screen`} className="v2-card-front"/></div><div className="v2-project-info"><div><h3>{p.mediaKey==='Spendly'?'Spendly':'AI Chat Assistant'}</h3><p>{p.description}</p></div><div className="v2-tags">{p.stack.map(x=><span key={x}>{x}</span>)}</div><div className="v2-project-actions"><button onClick={()=>openCase(p.mediaKey)}>View case study <ArrowUpRight size={17}/></button><a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub`}><GitBranch size={19}/></a></div></div></article>)}</div>
        <article className="v4-secondary-project"><div><span className="v2-kicker">ADDITIONAL PROJECT / 04</span><h3>Weather Forecast App</h3><p>Mobile practice project displaying live forecasts and location-based conditions using weather APIs.</p><div className="v2-tags">{['React Native','Expo','REST APIs'].map(x=><span key={x}>{x}</span>)}</div></div><span className="v4-note">Project listed on my CV</span></article>
      </section>
      <section id="about" className="v2-shell v2-section v2-about"><div className="v2-section-head"><div><span className="v2-kicker">02 / ABOUT & SKILLS</span><h2>Curiosity meets <em>craft.</em></h2></div><p>Practical mobile development exposure, a design-first mindset and a commitment to stronger programming fundamentals.</p></div><div className="v2-bento"><article className="v2-person"><img src={portrait} alt="Portrait of Muhammad Bilawal Asif" loading="lazy"/><div><span>THE PERSON BEHIND THE CODE</span><h3>Hi, I'm Bilawal.</h3><p>{profile.title}. Based in {profile.location}. I completed my mobile development internship and enjoy turning design ideas into useful interfaces. I am building stronger JavaScript, TypeScript, React and independent debugging skills.</p></div></article>{skillGroups.map((g,i)=><article className={`v2-skill skill-${i}`} key={g.category}><span className="v2-skill-icon">{i===0?<Braces/>:i===1?<Sparkles/>:<Layers3/>}</span><h3>{g.category}</h3><div className="v3-skill-list">{g.skills.map(s=><span key={s}><SkillMark name={s}/>{s}</span>)}</div></article>)}<article className="v2-education"><GraduationCap size={28}/><div><span>EDUCATION</span><h3>{education.degree}</h3><p>{education.institution} · {education.location}</p></div></article></div><article className="v4-learning"><div><span className="v2-kicker">CURRENT LEARNING FOCUS</span><h3>Growing as a developer.</h3><p>My next goal is to independently write, explain, test and maintain React Native features while using AI as a productivity tool.</p></div><div className="v4-learning-topics">{['JavaScript fundamentals','TypeScript & React','React Native components & state','API integration & debugging','Git & independent practice'].map(topic=><span key={topic}><Check size={16}/>{topic}</span>)}</div></article></section>
      <section id="experience" className="v2-shell v2-section"><div className="v2-section-head"><div><span className="v2-kicker">03 / PROFESSIONAL JOURNEY</span><h2>Always <em>evolving.</em></h2></div><p>Building with teams, learning through real projects and sharpening my technical foundations.</p></div><div className="v2-career">{experience.map((e,i)=><article key={e.company}><span className="v2-career-num">0{i+1}</span><div><span className="v2-kicker">{e.current?'CURRENT ROLE':'COMPLETED / PREVIOUS EXPERIENCE'}</span><h3>{e.company}</h3><strong>{e.role}</strong><p>{e.detail}</p><span className="v3-date">2026 · Lahore, Pakistan</span></div><ArrowUpRight size={24}/></article>)}</div><div className="v2-credentials-head"><div><span className="v2-kicker">CONTINUOUS LEARNING</span><h3>Certifications & training</h3></div><span>{credentials.length} listed credentials · Google, Coursera & DigiSkills.pk</span></div><div className="v2-credentials">{credentials.map(c=><article key={c.title}><Award size={24}/><div><span>{c.issuer} · {c.issued}</span><h4>{c.title}</h4><small>ID: {c.credentialId}</small><div className="v2-credential-links"><a href={c.verificationUrl} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={14}/></a>{c.copyId&&<CopyCredentialIdButton credentialId={c.credentialId}/>}</div></div></article>)}</div><a className="v2-all-credentials" href={`${profile.linkedin}/details/certifications/`} target="_blank" rel="noreferrer">View complete certification archive <ArrowUpRight size={16}/></a></section>
      <div className="v2-repos"><LiveGitHubRepos/></div>
      <section id="contact" className="v2-shell v2-section"><div className="v2-contact"><div><span className="v2-kicker">04 / LET'S CONNECT</span><h2>Have something<br/>in <em>mind?</em></h2><p>Open to junior React Native, trainee mobile developer and associate software engineer opportunities. I value technical mentorship, code reviews and collaborative teams.</p><div className="v2-actions"><a className="v2-btn primary" href={`mailto:${profile.email}`}>Start a conversation <Mail size={18}/></a><CopyEmailButton/><a className="v2-btn secondary" href={cvUrl} download>Download CV <Download size={17}/></a></div><a className="v2-email" href={`mailto:${profile.email}`}>{profile.email}</a></div><div className="v2-contact-art" aria-hidden="true">↗</div></div></section>
    </main><footer className="v2-shell v2-footer"><a className="v2-logo" href="#home">BA<span>.</span></a><span>© {new Date().getFullYear()} Muhammad Bilawal Asif</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="#home">Back to top ↑</a></div></footer>
  </div>{expanded && <dialog ref={previewDialog} className="v3-lightbox" aria-label="I&V Editor screenshot preview" onCancel={e=>{e.preventDefault();setExpanded(false)}} onClick={e=>{if(e.target===e.currentTarget)setExpanded(false)}} onKeyDown={e=>{if(e.key==='ArrowLeft')changeScreen(-1);if(e.key==='ArrowRight')changeScreen(1)}}><div className="v3-lightbox-head"><strong>{screens[screen].label} · {screen+1}/{screens.length}</strong><button className="v3-icon" onClick={()=>setExpanded(false)} aria-label="Close preview" autoFocus><X/></button></div><img src={screens[screen].src} alt={screens[screen].label}/><div className="v3-lightbox-controls"><button className="v3-icon" onClick={()=>changeScreen(-1)} aria-label="Previous screenshot"><ChevronLeft/></button><button className="v3-icon" onClick={()=>changeScreen(1)} aria-label="Next screenshot"><ChevronRight/></button></div></dialog>}{active && <ProjectCaseStudyModal caseStudy={projectCaseStudies[active]} media={projectMedia[active]} onClose={closeCase}/>}</MotionConfig>
}
export default App
