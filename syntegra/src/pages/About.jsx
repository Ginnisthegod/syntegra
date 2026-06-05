import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useConsultation } from '../components/ConsultationContext'
import styles from './About.module.css'

const stats = [
  { value: 10,  suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 50,  suffix: '+', label: 'Expert Engineers' },
  { value: 99,  suffix: '%', label: 'Client Satisfaction' },
]

function CountUp({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1800
        const steps = 60
        const increment = target / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= target) { setCount(target); clearInterval(timer) }
          else setCount(Math.floor(current))
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

const ValueIcon = ({ type }) => {
  const icons = {
    speed:        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
    security:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    partnership:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    impact:       <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>,
    innovation:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>,
    transparency: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
  }
  return icons[type] || null
}

const values = [
  { icon: 'speed',        title: 'Speed',        desc: 'We move fast without breaking things — shipping reliable solutions at startup velocity.' },
  { icon: 'security',     title: 'Security',      desc: 'Security is never an afterthought. It is built into every layer of everything we deliver.' },
  { icon: 'partnership',  title: 'Partnership',   desc: "We don't see clients — we see partners. Your success is our success, always." },
  { icon: 'impact',       title: 'Impact',        desc: 'From Lagos to London, our solutions create measurable impact across industries and borders.' },
  { icon: 'innovation',   title: 'Innovation',    desc: 'We stay ahead of the curve, bringing the latest cloud and DevOps thinking to every project.' },
  { icon: 'transparency', title: 'Transparency',  desc: 'Clear communication, honest timelines and full visibility into every project we run.' },
]

const team = [
  { name: 'Mike Okere',    role: 'CEO & Co-Founder',     initials: 'MO', color: '#0070f3', desc: "Visionary leader driving Syntegra's strategy and growth across African and global markets.",   linkedin: 'https://www.linkedin.com/company/syntegra-io/' },
  { name: 'Amara Diana',   role: 'CTO & Co-Founder',     initials: 'AD', color: '#7c3aed', desc: 'Engineering powerhouse with deep expertise in cloud architecture and distributed systems.',      linkedin: 'https://www.linkedin.com/company/syntegra-io/' },
  { name: 'Sarah Mensah',  role: 'Head of Cloud',        initials: 'SM', color: '#10b981', desc: 'Cloud specialist leading multi-cloud migrations and infrastructure optimisation at scale.',       linkedin: 'https://www.linkedin.com/company/syntegra-io/' },
  { name: 'Tunde Adeyemi', role: 'Lead DevOps Engineer', initials: 'TA', color: '#e8a020', desc: 'Automation-first engineer building the CI/CD pipelines and tooling that power our clients.',     linkedin: 'https://www.linkedin.com/company/syntegra-io/' },
]

export default function About() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setOpen } = useConsultation()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }
  }, [location])

  return (
    <main className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroLabel}>Who We Are</p>
          <h1>We are more than a DevOps firm.<br />We are partners in your<br />digital transformation.</h1>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.statsSection}>
        {stats.map(({ value, suffix, label }) => (
          <div key={label} className={styles.statCard}>
            <CountUp target={value} suffix={suffix} />
            <p>{label}</p>
          </div>
        ))}
      </section>

      {/* MISSION */}
      <section className={styles.missionSection}>
        <div className={styles.missionLeft}>
          <span className={styles.badge}>Our Mission</span>
          <h2>Built to bridge innovation and execution</h2>
          <p>
            Syntegra was founded on one belief — that great technology should be accessible
            to every business, not just the giants. We partner with companies across Africa
            and beyond to build the infrastructure that powers their next chapter.
          </p>
          <p>
            From early-stage startups to enterprise organisations, we bring world-class
            DevOps, cloud, and automation expertise to every engagement. Every solution
            is tailored, every deployment deliberate, every result measured.
          </p>
          <div className={styles.missionTags}>
            {['DevOps', 'Cloud Architecture', 'CI/CD', 'Security', 'Automation', 'AI/MLOps'].map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <div className={styles.missionRight}>
          <div className={styles.missionStat}>
            <span>10+</span>
            <p>Years delivering infrastructure solutions across Africa and global markets</p>
          </div>
          <div className={styles.missionDivider} />
          <div className={styles.missionStat}>
            <span>200+</span>
            <p>Projects delivered across finance, healthcare, e-commerce, and GovTech</p>
          </div>
          <div className={styles.missionDivider} />
          <div className={styles.missionStat}>
            <span>99%</span>
            <p>Client satisfaction rate across every engagement we have undertaken</p>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className={styles.partnersSection} id="partners">
        <span className={styles.badge}>Our Partners</span>
        <h2>The organisations we work with</h2>
        <p className={styles.partnersSub}>We work alongside forward-thinking businesses as long-term infrastructure partners — not as vendors, but as an extension of your engineering team.</p>
        <div className={styles.aboutPartnerGrid}>
          {[
            { name: 'GoNotify',  industry: 'Financial Technology',   desc: 'Transformed cloud infrastructure, reducing deployment times by 70% and achieving rock-solid uptime across all services.',
              svg: <svg viewBox="0 0 120 40" fill="none"><circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.8"/><circle cx="20" cy="20" r="5" fill="currentColor" opacity="0.4"/><circle cx="20" cy="20" r="1.5" fill="currentColor"/><text x="40" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="1">GONOTIFY</text></svg> },
            { name: 'GoVerify', industry: 'Compliance & Identity',   desc: 'Built a complete CI/CD pipeline from scratch, enabling zero-downtime releases and full compliance across regulated environments.',
              svg: <svg viewBox="0 0 120 40" fill="none"><path d="M20 6 L32 10 L32 22 Q32 32 20 36 Q8 32 8 22 L8 10 Z" stroke="currentColor" strokeWidth="1.8" fill="none"/><polyline points="14,21 18,26 27,14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><text x="40" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="1">GOVERIFY</text></svg> },
            { name: 'Nexus',    industry: 'Infrastructure',           desc: 'Delivered full infrastructure as code, enabling the team to focus on product delivery instead of managing systems manually.',
              svg: <svg viewBox="0 0 100 40" fill="none"><polygon points="20,4 36,20 20,36 4,20" stroke="currentColor" strokeWidth="1.8" fill="none"/><polygon points="20,11 29,20 20,29 11,20" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.5"/><circle cx="20" cy="20" r="2.5" fill="currentColor"/><text x="44" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="3">NEXUS</text></svg> },
            { name: 'CLRD',     industry: 'Logistics & Postal',       desc: 'Implemented a comprehensive security overhaul ensuring full regulatory compliance across national postal infrastructure.',
              svg: <svg viewBox="0 0 90 40" fill="none"><rect x="2" y="8" width="86" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>{[8,14,19,24,29,36,41,46,51,58,63,68,73,78].map((x, i) => <rect key={i} x={x} y="12" width={i % 3 === 0 ? 3 : 2} height="16" rx="0.5" fill="currentColor" opacity={i % 4 === 0 ? 1 : 0.45}/>)}</svg> },
          ].map(({ name, industry, desc, svg }) => (
            <div key={name} className={styles.aboutPartnerCard}>
              <div className={styles.aboutPartnerLogo}>{svg}</div>
              <div className={styles.aboutPartnerInfo}>
                <div className={styles.aboutPartnerMeta}>
                  <span className={styles.aboutPartnerName}>{name}</span>
                  <span className={styles.aboutPartnerIndustry}>{industry}</span>
                </div>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className={styles.valuesSection}>
        <span className={styles.badge}>Our Values</span>
        <h2>What drives everything we do</h2>
        <div className={styles.valuesGrid}>
          {values.map(({ icon, title, desc }) => (
            <div key={title} className={styles.valueCard}>
              <span className={styles.valueIcon}><ValueIcon type={icon} /></span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className={styles.teamSection}>
        <span className={styles.badge}>The Team</span>
        <h2>The people behind the platform</h2>
        <p className={styles.teamSub}>A diverse team of engineers, architects, and strategists passionate about building what is next.</p>
        <div className={styles.teamGrid}>
          {team.map(({ name, role, initials, color, desc, linkedin }) => (
            <div key={name} className={styles.teamCard}>
              <div className={styles.teamCardAccent} style={{ background: color }} />
              <div className={styles.teamAvatar} style={{ background: `linear-gradient(135deg, ${color}33, ${color}11)`, border: `2px solid ${color}55` }}>
                <span style={{ color }}>{initials}</span>
              </div>
              <h4>{name}</h4>
              <p className={styles.teamRole} style={{ color }}>{role}</p>
              <p className={styles.teamDesc}>{desc}</p>
              <div className={styles.teamDivider} style={{ background: `${color}33` }} />
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.teamLinkedIn} style={{ color }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                View Profile
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <span className={styles.badge}>Work With Us</span>
          <h2>Ready to build something exceptional?</h2>
          <p>Let's discuss how Syntegra can help your organisation move faster, more securely, and at scale.</p>
          <div className={styles.ctaBtns}>
            <button className={styles.btnPrimary} onClick={() => setOpen(true)}>Book a Free Consultation</button>
            <button className={styles.btnSecondary} onClick={() => navigate('/contact')}>Contact the Team</button>
          </div>
        </div>
      </section>

    </main>
  )
}
