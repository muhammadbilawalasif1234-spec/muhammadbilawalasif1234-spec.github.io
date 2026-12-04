import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Braces, GraduationCap, MapPin } from 'lucide-react'
import { credentials, education, experience, profile, skillGroups } from '../data/portfolioData'
import CopyCredentialIdButton from './CopyCredentialIdButton'
import ProfilePhoto from './ProfilePhoto'
import SectionHeading from './SectionHeading'

const credentialIcons = { award: Award, code: Braces } as const

export default function SkillsAndExperience() {
  return (
    <section className="experience-section section-space" id="experience">
      <div className="page-shell">
        <div className="foundation-intro">
          <SectionHeading
            label="THE FOUNDATION"
            title="Built on curiosity."
            description="A practical toolkit, meaningful team experience, and a habit of learning that never really stops."
          />
          <motion.figure
            className="profile-portrait-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <ProfilePhoto className="profile-photo-portrait" alt={`Portrait of ${profile.name}`} />
            <figcaption>
              <span>MEET THE BUILDER</span>
              <strong>{profile.name}</strong>
              <small>Mobile engineer · Lahore</small>
            </figcaption>
          </motion.figure>
        </div>
        <div className="foundation-grid">
          <motion.div
            className="foundation-card skills-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="foundation-card-heading"><span className="small-icon"><Braces size={17} /></span><div><h3>Tools I work with</h3><p>My everyday building blocks</p></div></div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h4>{group.category}</h4>
                  <div className="skill-pills">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="foundation-card journey-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="foundation-card-heading"><span className="small-icon"><MapPin size={17} /></span><div><h3>Where I&apos;ve been</h3><p>Experience that shaped my craft</p></div></div>
            <div className="timeline">
              {experience.map((item) => (
                <div className="timeline-item" key={item.company}>
                  <span className={item.current ? 'timeline-dot timeline-dot-active' : 'timeline-dot'} />
                  <div className="timeline-title-row"><h4>{item.role}</h4>{item.current && <span className="current-label">CURRENT</span>}</div>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="location-strip"><MapPin size={14} /> Based in {profile.location}</div>
          </motion.div>
        </div>
        <motion.div
          className="credentials-panel"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="credentials-topline">
            <div className="credentials-intro">
              <span className="small-icon"><Award size={17} /></span>
              <div className="credentials-intro-copy">
                <div className="credentials-title-row">
                  <h3>Learning in motion</h3>
                  <span className="credentials-count-badge">12+ Verified Credentials</span>
                </div>
                <p>Verified certifications and focused professional learning.</p>
              </div>
            </div>
            <article className="education-card">
              <span className="education-icon"><GraduationCap size={18} /></span>
              <div>
                <span className="education-label">EDUCATION</span>
                <h4>{education.degree}</h4>
                <p>{education.institution} · {education.location}</p>
              </div>
            </article>
          </div>
          <div className="credential-grid">
            {credentials.map((credential) => {
              const CredentialIcon = credentialIcons[credential.icon]
              return (
                <article className="credential-item" key={credential.title}>
                  <div className="credential-heading">
                    <span className="credential-icon"><CredentialIcon size={16} /></span>
                    <div className="credential-copy"><h4>{credential.title}</h4><p>{credential.issuer}</p></div>
                  </div>
                  <p className="credential-issued">Issued {credential.issued}</p>
                  <div className="credential-id-row">
                    <span className="credential-id">ID: {credential.credentialId}</span>
                  </div>
                  <div className="credential-actions">
                    <a
                      className="credential-verify"
                      href={credential.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Verify ${credential.title} credential (opens in a new tab)`}
                    >
                      Verify Credential ↗
                    </a>
                    {credential.copyId && <CopyCredentialIdButton credentialId={credential.credentialId} />}
                  </div>
                </article>
              )
            })}
          </div>
          <div className="credential-archive-banner">
            <div>
              <h4>12+ Verified Certifications in AI, Full-Stack &amp; Mobile Engineering</h4>
              <p>Showcasing 6 core credentials above — view the complete archive across Google, Coursera, DigiSkills.pk, and LinkedIn.</p>
            </div>
            <a
              className="button button-secondary credential-archive-link"
              href="https://www.linkedin.com/in/muhammadbilawalasif/details/certifications/"
              target="_blank"
              rel="noreferrer"
            >
              View All 12+ on LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
