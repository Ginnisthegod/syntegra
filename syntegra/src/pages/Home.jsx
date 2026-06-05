import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import cityImg    from '../assets/city.jpg'
import binaryImg  from '../assets/slide-binary.png'
import codeImg    from '../assets/slide-code.jpg'
import styles from './Home.module.css'

const slides = [
  {
    title: 'Innovative DevOps Solutions',
    sub: 'Meet Exceptional Expertise',
    bg: cityImg,
  },
  {
    title: 'Data-Driven Infrastructure',
    sub: 'Turning Binary Complexity Into Business Clarity',
    bg: binaryImg,
  },
  {
    title: 'Intelligent Automation',
    sub: 'Building the Future of Connected Technology',
    bg: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1920&q=80',
  },
  {
    title: 'Clean Code. Scalable Systems.',
    sub: 'Engineering Excellence From the Ground Up',
    bg: codeImg,
  },
]

const services = [
  {
    title: 'DevOps Consulting',
    desc: 'Unlock the full potential of your operations with end-to-end consulting.',
    img: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
  },
  {
    title: 'Cloud Solutions',
    desc: 'Migrate, manage, and optimize your infrastructure with ease.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  },
  {
    title: 'Security Solutions',
    desc: 'Safeguard your assets with comprehensive security protocols.',
    img: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
  },
  {
    title: 'Custom Software Development',
    desc: 'Tailored software solutions to meet your unique business needs.',
    img: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80',
  },
]

const partners = [
  {
    name: 'GoNotify',
    industry: 'Financial Technology',
    svg: (
      <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="20" cy="20" r="5" fill="currentColor" opacity="0.4"/>
        <circle cx="20" cy="20" r="1.5" fill="currentColor"/>
        <text x="40" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="1">GONOTIFY</text>
      </svg>
    ),
  },
  {
    name: 'GoVerify',
    industry: 'Compliance & Identity',
    svg: (
      <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6 L32 10 L32 22 Q32 32 20 36 Q8 32 8 22 L8 10 Z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        <polyline points="14,21 18,26 27,14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="40" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="1">GOVERIFY</text>
      </svg>
    ),
  },
  {
    name: 'Nexus',
    industry: 'Infrastructure',
    svg: (
      <svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="20,4 36,20 20,36 4,20" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        <polygon points="20,11 29,20 20,29 11,20" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.5"/>
        <circle cx="20" cy="20" r="2.5" fill="currentColor"/>
        <text x="44" y="25" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="14" fill="currentColor" letterSpacing="3">NEXUS</text>
      </svg>
    ),
  },
  {
    name: 'CLRD',
    industry: 'Logistics & Postal',
    svg: (
      <svg viewBox="0 0 90 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="8" width="86" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        {[8,14,19,24,29,36,41,46,51,58,63,68,73,78].map((x, i) => (
          <rect key={i} x={x} y="12" width={i % 3 === 0 ? 3 : 2} height="16" rx="0.5" fill="currentColor" opacity={i % 4 === 0 ? 1 : 0.45}/>
        ))}
      </svg>
    ),
  },
]

const testimonials = [
  {
    quote: 'Syntegra completely transformed our cloud infrastructure. Deployment times dropped by 70% and our uptime has been rock solid ever since.',
    name: 'James Okafor',
    role: 'CTO, GoNotify',
    initials: 'JO',
    color: '#0070f3',
  },
  {
    quote: 'Their DevOps team is world class. They built our entire CI/CD pipeline from scratch and the results speak for themselves — zero downtime releases.',
    name: 'Sarah Mensah',
    role: 'VP Engineering, GoVerify',
    initials: 'SM',
    color: '#e8a020',
  },
  {
    quote: 'We needed a security overhaul fast. Syntegra delivered a comprehensive solution in weeks, not months. We are fully compliant and sleeping better at night.',
    name: 'Emeka Nwosu',
    role: 'Head of IT, CLRD',
    initials: 'EN',
    color: '#10b981',
  },
  {
    quote: 'From infrastructure as code to container orchestration, Syntegra handled it all. Our team can now focus on building features instead of fighting fires.',
    name: 'Amara Diallo',
    role: 'Engineering Lead, Nexus',
    initials: 'AD',
    color: '#8b5cf6',
  },
  {
    quote: 'The monitoring dashboards they set up give us real-time visibility we never had before. Issues are caught and resolved before users even notice.',
    name: 'Tunde Adeyemi',
    role: 'Director of Operations, CloudBase',
    initials: 'TA',
    color: '#ef4444',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)
  const [tIndex, setTIndex] = useState(0)

  const goTo = (index) => {
    setFading(true)
    setTimeout(() => {
      setCurrent(index)
      setFading(false)
    }, 400)
  }

  const prev = () => goTo(current === 0 ? slides.length - 1 : current - 1)
  const next = () => goTo(current === slides.length - 1 ? 0 : current + 1)

  useEffect(() => {
    const timer = setInterval(() => next(), 5000)
    return () => clearInterval(timer)
  }, [current])

  return (
    <main>

      {/* HERO SLIDER */}
      <section className={styles.hero} style={{ backgroundImage: `url(${slides[current].bg})` }}>
        <div className={`${styles.heroOverlay} ${fading ? styles.fading : ''}`} />
        <div className={`${styles.heroContent} ${fading ? styles.fading : ''}`}>
          <h1>{slides[current].title}</h1>
          <p>{slides[current].sub}</p>
          <div className={styles.heroBtns}>
            <button className={styles.btnBlue} onClick={() => navigate('/services')}>Explore Our Services</button>
            <button className={styles.btnOutline} onClick={() => navigate('/contact')}>Get In Touch</button>
          </div>
        </div>
        <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prev}>&#8249;</button>
        <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next}>&#8250;</button>
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <span key={i} className={i === current ? `${styles.dot} ${styles.dotActive}` : styles.dot} onClick={() => goTo(i)} />
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.servicesSection}>
        <p className={styles.sectionLabel}>Our Services</p>
        <h2>We listen, we understand and we<br />deliver custom solutions</h2>
        <p className={styles.sectionSub}>Let's streamline your operations and enhance your agility</p>
        <div className={styles.serviceGrid}>
          {services.map(({ title, desc, img }) => (
            <div key={title} className={styles.serviceCard}>
              <img src={img} alt={title} />
              <div className={styles.serviceInfo}>
                <h3>{title}</h3>
                <p>{desc}</p>
                <button className={styles.learnMore} onClick={() => navigate('/services')}>Learn More →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PARTNERS + PHILOSOPHY — merged */}
      <section className={styles.partnerPhilosophySection}>
        <div className={styles.ppTop}>
          <div>
            <p className={styles.sectionLabelBlue}>Our Partners</p>
            <h2 className={styles.partnersHeading}>Trusted by Industry Leaders</h2>
            <p className={styles.ppSub}>We work alongside forward-thinking businesses as long-term infrastructure partners — not as vendors, but as an extension of your team.</p>
          </div>
          <button className={styles.seeMore} onClick={() => navigate('/about#partners')}>View All Partners</button>
        </div>

        <div className={styles.partnerGrid}>
          {partners.map(({ name, industry, svg }) => (
            <div key={name} className={styles.partnerCard}>
              <div className={styles.partnerLogo}>{svg}</div>
              <span className={styles.partnerIndustry}>{industry}</span>
            </div>
          ))}
        </div>

        <div className={styles.ppDivider} />

        <div className={styles.ppPillars}>
          {[
            { label: 'Transparency',      desc: 'Full visibility into every project, every stage — no surprises.' },
            { label: 'Accountability',    desc: 'We own our outcomes, good and bad, and communicate them clearly.' },
            { label: 'Long-term Thinking', desc: 'We build for your future roadmap, not just the immediate deadline.' },
            { label: 'Shared Success',    desc: 'Your growth is the only metric we measure ourselves by.' },
          ].map(({ label, desc }) => (
            <div key={label} className={styles.ppPillar}>
              <div className={styles.ppPillarLine} />
              <div>
                <h4>{label}</h4>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className={styles.experienceSection}>
        <div className={styles.experienceLeft}>
          <span className={styles.expBadge}>Our Experience</span>
          <h2>Built on real<br/>industry depth</h2>
          <p>Team Syntegra's extensive experience covers a broad range of industries, including finance, healthcare, and e-commerce.</p>
          <p>Every project reflects our commitment to quality, collaboration, and measurable results.</p>

          <div className={styles.expStats}>
            <div className={styles.expStat}><span>200+</span><p>Projects Delivered</p></div>
            <div className={styles.expStat}><span>10+</span><p>Industries Served</p></div>
            <div className={styles.expStat}><span>99%</span><p>Client Satisfaction</p></div>
          </div>

          <div className={styles.expTags}>
            {['Finance', 'Healthcare', 'E-Commerce', 'AI/ML', 'Logistics', 'GovTech'].map(t => (
              <span key={t} className={styles.expTag}>{t}</span>
            ))}
          </div>
        </div>

        <div className={styles.experienceRight}>
          <div className={styles.expCardWide}>
            <div className={styles.expCardIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0070f3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </div>
            <div>
              <h4>Financial Services Cloud Optimization</h4>
              <p>Revamped cloud infrastructure for a leading bank — cut costs by 40% and improved deployment frequency by 3x.</p>
              <span className={styles.expTag2}>Finance · AWS · Terraform</span>
            </div>
          </div>
          <div className={styles.expCardRow}>
            <div className={styles.expCard}>
              <div className={styles.expCardIcon}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h4>Health Care Data Security</h4>
              <p>Implemented advanced security measures ensuring full compliance with healthcare regulations across 5 hospitals.</p>
              <span className={styles.expTag2}>Healthcare · Security · Compliance</span>
            </div>
            <div className={styles.expCard}>
              <div className={styles.expCardIcon}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
              </div>
              <h4>E-Commerce Platform Scaling</h4>
              <p>Scaled infrastructure to handle 5x peak traffic — zero downtime during Black Friday with Kubernetes autoscaling.</p>
              <span className={styles.expTag2}>E-Commerce · K8s · CI/CD</span>
            </div>
          </div>
        </div>
      </section>


      <section className={styles.testimonialsSection}>
        <p className={styles.sectionLabel}>Testimonials</p>
        <h2 className={styles.testimonialsHeading}>What Our Partners Are Saying</h2>
        <p className={styles.testimonialsSub}>Real results from real partnerships</p>

        <div className={styles.featuredCard}>
          <div className={styles.quoteIcon}>&ldquo;</div>
          <p className={styles.featuredQuote}>{testimonials[tIndex].quote}</p>
          <div className={styles.featuredAuthor}>
            <div className={styles.avatar} style={{ background: testimonials[tIndex].color }}>
              {testimonials[tIndex].initials}
            </div>
            <div>
              <div className={styles.authorName}>{testimonials[tIndex].name}</div>
              <div className={styles.authorRole}>{testimonials[tIndex].role}</div>
            </div>
          </div>
          <div className={styles.stars}>{'★★★★★'}</div>
        </div>

        <div className={styles.tNav}>
          <button className={styles.tNavBtn} onClick={() => setTIndex(i => (i === 0 ? testimonials.length - 1 : i - 1))}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <span className={styles.tCounter}>{tIndex + 1} / {testimonials.length}</span>
          <button className={styles.tNavBtn} onClick={() => setTIndex(i => (i === testimonials.length - 1 ? 0 : i + 1))}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <span className={styles.ctaBadge}>Start a Project</span>
          <h2>Ready to transform your infrastructure?</h2>
          <p>Let's discuss how Syntegra can help your organisation scale with confidence, security, and speed.</p>
          <div className={styles.ctaBtns}>
            <button className={styles.btnBlue} onClick={() => navigate('/contact')}>Schedule a Call</button>
            <button className={styles.btnOutlineAlt} onClick={() => navigate('/services')}>View Our Services</button>
          </div>
        </div>
      </section>

    </main>
  )
}
