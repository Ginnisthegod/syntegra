import { useNavigate } from 'react-router-dom'
import { useConsultation } from '../components/ConsultationContext'
import styles from './Services.module.css'

const services = [
  {
    title: 'DevOps Consulting',
    desc: 'End-to-end consulting that aligns your engineering culture, tooling, and processes with business outcomes. We assess, plan, and execute transformation at every layer.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>,
  },
  {
    title: 'Cloud Solutions',
    desc: 'Multi-cloud architecture, migration, and optimisation across AWS, Azure, and GCP. We reduce costs, improve resilience, and build for scale from day one.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>,
  },
  {
    title: 'Custom Software Development',
    desc: 'Production-grade software engineered to your exact requirements — APIs, platforms, and internal tools built with long-term maintainability in mind.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  },
  {
    title: 'Security Solutions',
    desc: 'Comprehensive security posture assessment, implementation, and compliance. From zero-trust architecture to penetration testing and regulatory readiness.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    title: 'CI/CD Pipeline Automation',
    desc: 'Fully automated build, test, and deployment pipelines with rollback capability, audit trails, and zero-downtime release strategies across all environments.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>,
  },
  {
    title: 'Monitoring & Observability',
    desc: 'Real-time dashboards, intelligent alerting, and centralised log management. Full visibility across your stack so your team resolves issues before users notice.',
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  },
]

const process = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We start with a discussion with you so we can structure team, approach, success metrics, timescale, budget and delegate required skill sets to the task.',
    svg: (
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background grid */}
        <rect width="280" height="200" rx="12" fill="#0d1a2e"/>
        <line x1="0" y1="40" x2="280" y2="40" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="0" y1="80" x2="280" y2="80" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="0" y1="120" x2="280" y2="120" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="0" y1="160" x2="280" y2="160" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="56" y1="0" x2="56" y2="200" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="112" y1="0" x2="112" y2="200" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="168" y1="0" x2="168" y2="200" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        <line x1="224" y1="0" x2="224" y2="200" stroke="rgba(0,112,243,0.08)" strokeWidth="1"/>
        {/* Lightbulb body */}
        <path d="M140 40 C118 40 102 56 102 76 C102 90 110 100 118 110 L118 126 L162 126 L162 110 C170 100 178 90 178 76 C178 56 162 40 140 40Z" fill="rgba(0,112,243,0.15)" stroke="#0070f3" strokeWidth="1.5"/>
        {/* Lightbulb base */}
        <rect x="122" y="126" width="36" height="8" rx="2" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        <rect x="126" y="134" width="28" height="8" rx="2" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        {/* Inner glow */}
        <ellipse cx="140" cy="78" rx="18" ry="18" fill="rgba(0,198,255,0.12)"/>
        {/* Gear left */}
        <g transform="translate(108,70)">
          <circle cx="0" cy="0" r="10" fill="none" stroke="#00c6ff" strokeWidth="1.5" strokeDasharray="3 2"/>
          <circle cx="0" cy="0" r="4" fill="rgba(0,198,255,0.3)" stroke="#00c6ff" strokeWidth="1"/>
          <line x1="0" y1="-10" x2="0" y2="-14" stroke="#00c6ff" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="10" x2="0" y2="14" stroke="#00c6ff" strokeWidth="2" strokeLinecap="round"/>
          <line x1="-10" y1="0" x2="-14" y2="0" stroke="#00c6ff" strokeWidth="2" strokeLinecap="round"/>
          <line x1="10" y1="0" x2="14" y2="0" stroke="#00c6ff" strokeWidth="2" strokeLinecap="round"/>
        </g>
        {/* Gear right */}
        <g transform="translate(166,82)">
          <circle cx="0" cy="0" r="8" fill="none" stroke="#0070f3" strokeWidth="1.5" strokeDasharray="3 2"/>
          <circle cx="0" cy="0" r="3" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
          <line x1="0" y1="-8" x2="0" y2="-12" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="8" x2="0" y2="12" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="-8" y1="0" x2="-12" y2="0" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="8" y1="0" x2="12" y2="0" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
        </g>
        {/* Magnifier */}
        <circle cx="88" cy="140" r="14" fill="none" stroke="#00c6ff" strokeWidth="2"/>
        <line x1="98" y1="150" x2="110" y2="162" stroke="#00c6ff" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Floating dots */}
        <circle cx="50" cy="50" r="3" fill="#0070f3" opacity="0.6"/>
        <circle cx="230" cy="60" r="4" fill="#00c6ff" opacity="0.5"/>
        <circle cx="220" cy="150" r="3" fill="#0070f3" opacity="0.4"/>
        <circle cx="60" cy="160" r="2" fill="#00c6ff" opacity="0.5"/>
        {/* Pulse ring */}
        <circle cx="140" cy="76" r="28" stroke="rgba(0,112,243,0.2)" strokeWidth="1" strokeDasharray="4 4"/>
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Our design strategy flows from discovery through a user-focused mind-map to create a total end-to-end deeply satisfying experience.',
    svg: (
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="280" height="200" rx="12" fill="#0d1a2e"/>
        {/* Monitor frame */}
        <rect x="50" y="30" width="180" height="120" rx="8" fill="rgba(0,112,243,0.08)" stroke="#0070f3" strokeWidth="1.5"/>
        <rect x="58" y="38" width="164" height="96" rx="4" fill="rgba(0,112,243,0.05)" stroke="rgba(0,112,243,0.2)" strokeWidth="1"/>
        {/* Monitor stand */}
        <rect x="126" y="150" width="28" height="14" rx="2" fill="rgba(0,112,243,0.2)" stroke="#0070f3" strokeWidth="1"/>
        <rect x="110" y="164" width="60" height="6" rx="3" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        {/* Wireframe content */}
        {/* Header bar */}
        <rect x="66" y="46" width="148" height="12" rx="2" fill="rgba(0,112,243,0.15)" stroke="rgba(0,112,243,0.3)" strokeWidth="0.75"/>
        <rect x="66" y="46" width="40" height="12" rx="2" fill="rgba(0,112,243,0.3)"/>
        {/* Avatar circle */}
        <circle cx="90" cy="90" r="18" fill="rgba(0,198,255,0.1)" stroke="#00c6ff" strokeWidth="1.5"/>
        <circle cx="90" cy="86" r="6" fill="rgba(0,198,255,0.25)" stroke="#00c6ff" strokeWidth="1"/>
        <path d="M76 104 C76 96 104 96 104 104" fill="rgba(0,198,255,0.15)" stroke="#00c6ff" strokeWidth="1"/>
        {/* Content lines */}
        <rect x="118" y="72" width="88" height="6" rx="2" fill="rgba(255,255,255,0.12)"/>
        <rect x="118" y="84" width="72" height="5" rx="2" fill="rgba(255,255,255,0.08)"/>
        <rect x="118" y="95" width="80" height="5" rx="2" fill="rgba(255,255,255,0.08)"/>
        <rect x="118" y="106" width="60" height="5" rx="2" fill="rgba(255,255,255,0.06)"/>
        {/* Cursor */}
        <path d="M186 118 L186 132 L190 128 L194 136 L196 135 L192 127 L198 127Z" fill="#00c6ff" opacity="0.8"/>
        {/* Corner decorations */}
        <circle cx="50" cy="30" r="3" fill="#0070f3" opacity="0.5"/>
        <circle cx="230" cy="30" r="3" fill="#0070f3" opacity="0.5"/>
        <circle cx="50" cy="150" r="3" fill="#0070f3" opacity="0.5"/>
        <circle cx="230" cy="150" r="3" fill="#0070f3" opacity="0.5"/>
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Develop',
    desc: 'Our team of developers consider such issues as protocols, compatibility, user accessibility and security to code with precision and functionality.',
    svg: (
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="280" height="200" rx="12" fill="#0d1a2e"/>
        {/* Terminal window */}
        <rect x="40" y="28" width="200" height="144" rx="8" fill="#060a14" stroke="rgba(0,112,243,0.3)" strokeWidth="1.5"/>
        {/* Title bar */}
        <rect x="40" y="28" width="200" height="28" rx="8" fill="rgba(0,112,243,0.12)"/>
        <rect x="40" y="44" width="200" height="12" rx="0" fill="rgba(0,112,243,0.12)"/>
        {/* Traffic lights */}
        <circle cx="58" cy="42" r="5" fill="#ef4444" opacity="0.8"/>
        <circle cx="74" cy="42" r="5" fill="#f59e0b" opacity="0.8"/>
        <circle cx="90" cy="42" r="5" fill="#10b981" opacity="0.8"/>
        {/* Code lines */}
        <text x="56" y="80" fontFamily="monospace" fontSize="9" fill="#00c6ff">const</text>
        <text x="90" y="80" fontFamily="monospace" fontSize="9" fill="#fff" opacity="0.8"> pipeline =</text>
        <text x="158" y="80" fontFamily="monospace" fontSize="9" fill="#10b981"> init()</text>
        <text x="56" y="96" fontFamily="monospace" fontSize="9" fill="#0070f3">if</text>
        <text x="70" y="96" fontFamily="monospace" fontSize="9" fill="#fff" opacity="0.6"> (build.success) {'{'}</text>
        <text x="64" y="112" fontFamily="monospace" fontSize="9" fill="#10b981">  deploy</text>
        <text x="108" y="112" fontFamily="monospace" fontSize="9" fill="#fff" opacity="0.5">(env.prod)</text>
        <text x="56" y="128" fontFamily="monospace" fontSize="9" fill="#fff" opacity="0.6">{'}'}</text>
        <text x="56" y="144" fontFamily="monospace" fontSize="9" fill="#9ba8c5">// tests passing ✓</text>
        {/* Cursor blink */}
        <rect x="56" y="152" width="7" height="10" rx="1" fill="#0070f3" opacity="0.9"/>
        {/* Floating binary */}
        <text x="200" y="100" fontFamily="monospace" fontSize="7" fill="rgba(0,112,243,0.3)">01010</text>
        <text x="204" y="112" fontFamily="monospace" fontSize="7" fill="rgba(0,112,243,0.2)">11001</text>
        <text x="200" y="124" fontFamily="monospace" fontSize="7" fill="rgba(0,112,243,0.25)">00110</text>
        {/* Gear icon top right */}
        <g transform="translate(220,50)">
          <circle cx="0" cy="0" r="9" fill="rgba(0,112,243,0.15)" stroke="#0070f3" strokeWidth="1.5"/>
          <circle cx="0" cy="0" r="3.5" fill="rgba(0,112,243,0.3)"/>
          <line x1="0" y1="-9" x2="0" y2="-12" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="9" x2="0" y2="12" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="-9" y1="0" x2="-12" y2="0" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
          <line x1="9" y1="0" x2="12" y2="0" stroke="#0070f3" strokeWidth="2" strokeLinecap="round"/>
        </g>
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Deploy',
    desc: 'The end goal is to put a software or an app in the hand of the user, while yet gathering user feedback for post deployment upgrades.',
    svg: (
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="280" height="200" rx="12" fill="#0d1a2e"/>
        {/* Grid lines */}
        <line x1="0" y1="100" x2="280" y2="100" stroke="rgba(0,112,243,0.06)" strokeWidth="1"/>
        <line x1="140" y1="0" x2="140" y2="200" stroke="rgba(0,112,243,0.06)" strokeWidth="1"/>
        {/* Orbit rings */}
        <ellipse cx="140" cy="110" rx="90" ry="28" stroke="rgba(0,112,243,0.2)" strokeWidth="1" strokeDasharray="5 4"/>
        <ellipse cx="140" cy="110" rx="60" ry="18" stroke="rgba(0,198,255,0.15)" strokeWidth="1" strokeDasharray="4 3"/>
        {/* Rocket body */}
        <path d="M140 30 C130 50 126 75 128 95 L140 100 L152 95 C154 75 150 50 140 30Z" fill="rgba(0,112,243,0.25)" stroke="#0070f3" strokeWidth="1.5"/>
        {/* Rocket window */}
        <circle cx="140" cy="68" r="8" fill="rgba(0,198,255,0.2)" stroke="#00c6ff" strokeWidth="1.5"/>
        <circle cx="140" cy="68" r="4" fill="rgba(0,198,255,0.4)"/>
        {/* Rocket fins */}
        <path d="M128 95 L118 108 L132 102Z" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        <path d="M152 95 L162 108 L148 102Z" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        {/* Exhaust flame */}
        <path d="M134 100 C134 112 136 118 140 122 C144 118 146 112 146 100Z" fill="rgba(0,198,255,0.3)" stroke="#00c6ff" strokeWidth="1"/>
        <path d="M136 100 C136 110 138 115 140 118 C142 115 144 110 144 100Z" fill="rgba(0,112,243,0.5)"/>
        {/* Chart bars bottom right */}
        <rect x="180" y="140" width="14" height="40" rx="2" fill="rgba(0,112,243,0.3)" stroke="#0070f3" strokeWidth="1"/>
        <rect x="200" y="125" width="14" height="55" rx="2" fill="rgba(0,112,243,0.45)" stroke="#0070f3" strokeWidth="1"/>
        <rect x="220" y="115" width="14" height="65" rx="2" fill="rgba(0,198,255,0.4)" stroke="#00c6ff" strokeWidth="1"/>
        {/* Upward arrow on chart */}
        <polyline points="175,155 185,135 200,120 220,108" stroke="#00c6ff" strokeWidth="1.5" strokeDasharray="3 2" fill="none"/>
        {/* Stars */}
        <circle cx="60" cy="45" r="2" fill="#fff" opacity="0.5"/>
        <circle cx="220" cy="35" r="1.5" fill="#fff" opacity="0.4"/>
        <circle cx="80" cy="155" r="1.5" fill="#fff" opacity="0.3"/>
        <circle cx="45" cy="90" r="2" fill="#00c6ff" opacity="0.4"/>
        <circle cx="250" cy="80" r="2" fill="#0070f3" opacity="0.5"/>
      </svg>
    ),
  },
]

export default function Services() {
  const navigate = useNavigate()
  const { setOpen } = useConsultation()

  return (
    <main className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <span className={styles.badge}>What We Do</span>
        <h1>Our Services</h1>
        <p className={styles.heroBody}>
          A full spectrum of DevOps, cloud, and engineering services designed to accelerate
          your organisation's infrastructure maturity and operational excellence.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className={styles.gridSection}>
        <h2>Explore Our Capabilities</h2>
        <p className={styles.gridSub}>
          Every engagement begins with listening. We understand your environment before
          recommending a solution — then we build it with precision.
        </p>
        <div className={styles.grid}>
          {services.map(({ title, desc, icon }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconBadge}>{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className={styles.processSection}>
        <div className={styles.processHeader}>
          <span className={styles.badge}>Our Process</span>
          <h2>How We Bring Ideas To Life</h2>
          <p>A structured, transparent methodology that ensures every engagement produces measurable outcomes.</p>
        </div>
        <div className={styles.processList}>
          {process.map(({ step, title, desc, svg }, i) => (
            <div key={step} className={i % 2 === 0 ? styles.processRow : `${styles.processRow} ${styles.processRowReverse}`}>
              <div className={styles.processText}>
                <span className={styles.processNum}>{step}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <div className={styles.processSvg}>{svg}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2>Ready to transform your infrastructure?</h2>
          <p>Let's discuss how Syntegra can help your business scale with confidence.</p>
          <div className={styles.ctaBtns}>
            <button className={styles.ctaBtn} onClick={() => setOpen(true)}>Book a Free Consultation</button>
            <button className={styles.ctaBtnOutline} onClick={() => navigate('/contact')}>Contact Us</button>
          </div>
        </div>
      </section>

    </main>
  )
}
