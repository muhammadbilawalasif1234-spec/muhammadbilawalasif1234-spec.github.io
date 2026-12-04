import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, GitBranch, Link, Mail, MapPin } from 'lucide-react'
import spendlyDashboard from '../assets/spendly/homescreen.png'
import { cvUrl, profile } from '../data/portfolioData'
import CopyEmailButton from './CopyEmailButton'

export default function Hero() {
  return (
    <section className="hero-section page-shell" id="home">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="availability"><span /> Open to meaningful opportunities</div>
          <p className="hero-kicker">MOBILE ENGINEER <span>·</span> LAHORE, PAKISTAN</p>
          <h1>Building mobile experiences <span>that feel right.</span></h1>
          <p className="hero-description">
            I&apos;m <strong>Muhammad Bilawal Asif</strong>, a React Native &amp; full-stack
            mobile app developer turning thoughtful ideas into reliable, human-friendly products.
          </p>
          <p className="hero-role">
            Currently building at <strong>The Game Storm Studios</strong>
            <span className="role-period"> · CMIT Program</span>
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDown size={16} />
            </a>
            <a className="button button-secondary" href={cvUrl} download="Muhammad_Bilawal_Asif_CV.pdf">
              <Download size={16} /> Download CV
            </a>
            <CopyEmailButton />
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitBranch size={17} /> GitHub <ArrowUpRight size={13} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Link size={17} /> LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={17} /> Email <ArrowUpRight size={13} />
            </a>
            <span className="hero-location"><MapPin size={15} /> Lahore, Pakistan</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Mobile app interface preview"
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-cross cross-one">+</div>
          <div className="visual-cross cross-two">+</div>
          <div className="floating-label label-top"><span className="label-icon">✳</span> Thoughtful by design</div>
          <div className="hero-device">
            <img
              className="hero-device-screen"
              src={spendlyDashboard}
              alt="Spendly dashboard showing the app's recent transactions"
              decoding="async"
            />
          </div>
          <div className="floating-label label-bottom"><span className="status-live" /> React Native · Expo</div>
        </motion.div>
      </div>
      <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="bottomline" /><span>01 — 04</span></div>
    </section>
  )
}
