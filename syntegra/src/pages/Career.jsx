import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormValidation } from '../components/useFormValidation'
import styles from './Career.module.css'

const FORMSPREE_URL = 'https://formspree.io/f/xpwzgqkv'

const perks = [
  { title: 'Remote First',        desc: 'Work from anywhere. We measure output and impact, not office hours.',                             icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg> },
  { title: 'Continuous Learning',  desc: 'Annual learning budget, sponsored certifications, and weekly engineering knowledge sharing.',       icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg> },
  { title: 'Competitive Pay',      desc: 'Market-leading compensation, performance bonuses, and equity participation.',                      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg> },
  { title: 'Meaningful Work',      desc: 'Build infrastructure that powers real organisations across Africa and global markets.',             icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { title: 'Diverse Team',         desc: 'Collaborate with engineers, architects, and strategists from across the globe.',                   icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
  { title: 'Health & Wellbeing',   desc: 'Comprehensive health cover, mental health support, and flexible time-off policy.',                 icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg> },
]

const jobs = [
  { title: 'Senior DevOps Engineer',     type: 'Full-time', location: 'Remote',  dept: 'Engineering',    desc: 'Lead DevOps transformation projects for enterprise partners across multiple cloud environments.' },
  { title: 'Cloud Architect',             type: 'Full-time', location: 'Hybrid',  dept: 'Infrastructure', desc: 'Design and own cloud architecture across AWS, Azure, and GCP for our growing client base.' },
  { title: 'Site Reliability Engineer',   type: 'Full-time', location: 'Remote',  dept: 'Engineering',    desc: 'Ensure platform reliability, performance, and incident response at scale.' },
  { title: 'Kubernetes Specialist',       type: 'Contract',  location: 'Remote',  dept: 'Engineering',    desc: 'Build and manage production-grade Kubernetes clusters for mission-critical workloads.' },
  { title: 'Security Engineer',           type: 'Full-time', location: 'On-site', dept: 'Security',       desc: 'Drive security posture improvements and compliance frameworks across client environments.' },
  { title: 'Backend Software Engineer',   type: 'Full-time', location: 'Remote',  dept: 'Software',       desc: 'Build robust backend systems and APIs that power our internal and client-facing platforms.' },
  { title: 'Infrastructure Engineer',     type: 'Full-time', location: 'Hybrid',  dept: 'Infrastructure', desc: 'Manage and automate infrastructure provisioning using IaC best practices at scale.' },
  { title: 'Technical Project Manager',   type: 'Full-time', location: 'Remote',  dept: 'Operations',     desc: 'Coordinate delivery across engineering squads and client stakeholder teams.' },
]

const depts = ['All', ...new Set(jobs.map(j => j.dept))]

export default function Career() {
  const navigate = useNavigate()
  const [activeDept, setActiveDept] = useState('All')
  const [applyJob, setApplyJob] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', linkedin: '', message: '' })
  const [status, setStatus] = useState('idle')
  const { errors, validate, validateAll, clearErrors } = useFormValidation({ name: '', email: '', linkedin: '', message: '' })

  const filtered = activeDept === 'All' ? jobs : jobs.filter(j => j.dept === activeDept)

  const openModal = (job) => {
    setApplyJob(job)
    setStatus('idle')
    setForm({ name: '', email: '', linkedin: '', message: '' })
    clearErrors()
  }
  const closeModal = () => { setApplyJob(null); setStatus('idle'); clearErrors() }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    validate(name, value)
  }

  const handleBlur = e => validate(e.target.name, e.target.value)

  const handleSubmit = async e => {
    e.preventDefault()
    if (!validateAll({ name: form.name, email: form.email, message: form.message, linkedin: form.linkedin })) return
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, role: applyJob.title }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <span className={styles.badge}>Careers at Syntegra</span>
        <h1>Build the future.<br />Work with the best.</h1>
        <p>We are always looking for exceptional engineers, architects, and strategists who are passionate about DevOps, cloud infrastructure, and building things that matter.</p>
        <div className={styles.heroBtns}>
          <button className={styles.btnPrimary} onClick={() => document.getElementById('openRoles').scrollIntoView({ behavior: 'smooth' })}>
            View Open Roles
          </button>
        </div>
      </section>

      {/* PERKS */}
      <section className={styles.perksSection}>
        <span className={styles.badge}>Why Syntegra</span>
        <h2>A place where great work thrives</h2>
        <p className={styles.perksSub}>We invest in our people the same way we invest in our partners — with commitment, transparency, and a long-term mindset.</p>
        <div className={styles.perksGrid}>
          {perks.map(({ title, desc, icon }) => (
            <div key={title} className={styles.perkCard}>
              <div className={styles.perkIcon}>{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNS ARE PARTNERS */}
      <section className={styles.internsSection}>
        <div className={styles.internsInner}>
          <h2>Interns Are Partners</h2>
          <p>
            We view our interns as part of the bigger picture. You are not here to observe —
            you are here to contribute, collaborate, and be an integral part of our journey.
            We invest in our interns because we believe in building relationships that extend well beyond the programme.
          </p>
          <button className={styles.btnPrimary} style={{ marginTop: '32px' }} onClick={() => document.getElementById('openRoles').scrollIntoView({ behavior: 'smooth' })}>
            View Internship Roles
          </button>
        </div>
      </section>

      {/* JOB LISTINGS */}
      <section className={styles.jobsSection} id="openRoles">
        <span className={styles.badge}>Open Positions</span>
        <h2>Find your role</h2>
        <p className={styles.jobsSub}>{jobs.length} open positions across {depts.length - 1} departments</p>
        <div className={styles.filters}>
          {depts.map(d => (
            <button key={d} className={d === activeDept ? `${styles.filterBtn} ${styles.filterActive}` : styles.filterBtn} onClick={() => setActiveDept(d)}>
              {d}
            </button>
          ))}
        </div>
        <div className={styles.jobList}>
          {filtered.map(job => (
            <div key={job.title} className={styles.jobCard}>
              <div className={styles.jobLeft}>
                <h3>{job.title}</h3>
                <p>{job.desc}</p>
                <div className={styles.jobTags}>
                  <span className={styles.tagDept}>{job.dept}</span>
                  <span className={styles.tagType}>{job.type}</span>
                  <span className={styles.tagLoc}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {job.location}
                  </span>
                </div>
              </div>
              <button className={styles.btnApply} onClick={() => openModal(job)}>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* CAREER CTA */}
      <section className={styles.careerStartSection}>
        <h2>Your Career Starts Here</h2>
        <p>
          Cannot find the right role? Send your CV to{' '}
          <a href="mailto:info.syntegradtv@gmail.com">info.syntegradtv@gmail.com</a>{' '}
          and we will reach out when a suitable position opens.
        </p>
        <button className={styles.btnPrimary} onClick={() => navigate('/contact')}>Get In Touch</button>
      </section>

      {/* APPLY MODAL */}
      {applyJob && (
        <div className={styles.overlay} onClick={closeModal}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {status === 'sent' ? (
              <div className={styles.successPane}>
                <div className={styles.successIcon}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3>Application Submitted</h3>
                <p>Thank you, <strong>{form.name}</strong>. We have received your application for <strong>{applyJob.title}</strong> and will be in touch within 5 business days.</p>
                <button className={styles.btnApply} onClick={closeModal}>Close</button>
              </div>
            ) : (
              <>
                <div className={styles.modalHeader}>
                  <span className={styles.modalBadge}>{applyJob.dept}</span>
                  <h2>Apply — {applyJob.title}</h2>
                  <p>{applyJob.type} &middot; {applyJob.location}</p>
                </div>
                {status === 'error' && (
                  <p className={styles.errorMsg}>Submission failed. Please email your application to info.syntegradtv@gmail.com</p>
                )}
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formRow}>
                    <div className={[styles.formGroup, errors.name ? styles.formGroupError : ''].filter(Boolean).join(' ')}>
                      <label>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} placeholder="Your full name" />
                      {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
                    </div>
                    <div className={[styles.formGroup, errors.email ? styles.formGroupError : ''].filter(Boolean).join(' ')}>
                      <label>Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="you@company.com" />
                      {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className={[styles.formGroup, errors.linkedin ? styles.formGroupError : ''].filter(Boolean).join(' ')}>
                    <label>LinkedIn or Portfolio URL</label>
                    <input name="linkedin" value={form.linkedin} onChange={handleChange} onBlur={handleBlur} placeholder="https://linkedin.com/in/yourprofile" />
                    {errors.linkedin && <span className={styles.fieldError}>{errors.linkedin}</span>}
                  </div>
                  <div className={[styles.formGroup, errors.message ? styles.formGroupError : ''].filter(Boolean).join(' ')}>
                    <label>Why Syntegra? *</label>
                    <textarea name="message" rows={4} value={form.message} onChange={handleChange} onBlur={handleBlur} placeholder="Tell us about your experience and why this role interests you..." />
                    {errors.message && <span className={styles.fieldError}>{errors.message}</span>}
                  </div>
                  <button type="submit" className={styles.btnApply} disabled={status === 'sending'}>
                    {status === 'sending' ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
