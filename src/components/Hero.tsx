import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Copy, GitBranch, Link, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function Hero() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copyContactLink = async () => {
    try {
      await navigator.clipboard.writeText(profile.linkedin)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 2000)
    } catch (error) {
      console.error('Unable to copy LinkedIn contact link:', error)
      setCopyStatus('failed')
      window.setTimeout(() => setCopyStatus('idle'), 2500)
    }
  }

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
            <button className="button button-secondary copy-button" type="button" onClick={copyContactLink}>
              {copyStatus === 'copied' ? <Check size={16} /> : <Copy size={15} />}
              {copyStatus === 'copied' ? 'Link copied' : copyStatus === 'failed' ? 'Copy unavailable' : 'Copy LinkedIn'}
            </button>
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
            <div className="device-notch" />
            <div className="device-status"><span>9:41</span><span>●●●  ▰</span></div>
            <div className="device-greeting">Good morning, Bilawal <span>✦</span></div>
            <div className="device-balance-label">TOTAL BALANCE</div>
            <div className="device-balance">Rs 84,250<span>.00</span></div>
            <div className="device-chart">
              <div className="chart-labels"><span>Spending overview</span><span>↗ 12.8%</span></div>
              <div className="chart-bars">
                {[35, 54, 42, 72, 48, 86, 62, 100, 70, 88, 59, 78].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} className={index === 7 ? 'bar-active' : ''} />
                ))}
              </div>
              <div className="chart-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
            </div>
            <div className="device-transactions-title">Recent activity <span>See all</span></div>
            <div className="device-transaction"><span className="transaction-icon coffee">☕</span><span><b>Morning coffee</b><small>Today, 9:12 AM</small></span><strong>− Rs 480</strong></div>
            <div className="device-transaction"><span className="transaction-icon ride">↗</span><span><b>Ride to work</b><small>Today, 8:30 AM</small></span><strong>− Rs 920</strong></div>
            <div className="device-tabbar"><span className="tab-selected">▦</span><span>◷</span><span>＋</span><span>◎</span></div>
          </div>
          <div className="floating-label label-bottom"><span className="status-live" /> React Native · Expo</div>
        </motion.div>
      </div>
      <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="bottomline" /><span>01 — 04</span></div>
    </section>
  )
}
