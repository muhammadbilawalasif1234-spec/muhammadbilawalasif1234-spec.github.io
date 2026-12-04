import { ArrowUp, ArrowUpRight, Download, GitBranch, Link, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'
import CopyEmailButton from './CopyEmailButton'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-shell">
        <div className="footer-cta">
          <div><span className="eyebrow"><span className="eyebrow-dot" /> HAVE A GOOD IDEA?</span><h2>Let&apos;s make it<br /><span>work beautifully.</span></h2></div>
          <div className="footer-cta-actions">
            <a className="button button-secondary footer-contact-button" href="/Muhammad_Bilawal_Asif_CV.pdf" download="Muhammad_Bilawal_Asif_CV.pdf">
              <Download size={16} /> Download CV
            </a>
            <CopyEmailButton />
            <a className="button button-primary footer-contact-button" href={profile.linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand-mark footer-brand" href="#home"><span className="brand-monogram">b.</span><span className="brand-name">bilawal<span>asif</span></span></a>
          <p>Designed with care. Built with React.</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch size={17} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link size={17} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a>
            <a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
