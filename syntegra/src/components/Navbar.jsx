import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useConsultation } from './ConsultationContext'
import { useFormValidation } from './useFormValidation'
import styles from './Navbar.module.css'

const links = [
  { label: 'Home',     to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Career',   to: '/career' },
]

const INIT = { name: '', email: '', company: '', service: '', message: '' }

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { open, setOpen } = useConsultation()
  const [sent, setSent]         = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm]         = useState(INIT)
  const { errors, validate, validateAll, clearErrors } = useFormValidation(INIT)

  const isHome = location.pathname === '/'

  useEffect(() => { setMenuOpen(false) }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    validate(name, value)
  }

  const handleBlur = e => validate(e.target.name, e.target.value)

  const handleSubmit = e => {
    e.preventDefault()
    if (!validateAll({ name: form.name, email: form.email })) return
    setSent(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSent(false)
    setForm(INIT)
    clearErrors()
  }

  const navClass = [
    styles.navbar,
    isHome && !scrolled ? styles.navbarTransparent : styles.navbarSolid,
  ].join(' ')

  const fg = (name) => [styles.formGroup, errors[name] ? styles.formGroupError : ''].filter(Boolean).join(' ')

  return (
    <>
      <nav className={navClass}>
        <div className={styles.logo} onClick={() => navigate('/')}>Syntegra</div>
        <ul className={styles.navLinks}>
          {links.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.navActions}>
          <button className={styles.btnContact} onClick={() => navigate('/contact')}>Contact Us</button>
          <button className={styles.btnConsult} onClick={() => setOpen(true)}>Free Consultation</button>
        </div>
        <button className={styles.burger} onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span className={menuOpen ? `${styles.burgerLine} ${styles.burgerLine1Open}` : styles.burgerLine} />
          <span className={menuOpen ? `${styles.burgerLine} ${styles.burgerLine2Open}` : styles.burgerLine} />
          <span className={menuOpen ? `${styles.burgerLine} ${styles.burgerLine3Open}` : styles.burgerLine} />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={menuOpen ? `${styles.mobileMenu} ${styles.mobileMenuOpen}` : styles.mobileMenu}>
        <ul className={styles.mobileLinks}>
          {links.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} end className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink} onClick={() => setMenuOpen(false)}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.mobileBtns}>
          <button className={styles.btnContact} onClick={() => { navigate('/contact'); setMenuOpen(false) }}>Contact Us</button>
          <button className={styles.btnConsult} onClick={() => { setOpen(true); setMenuOpen(false) }}>Free Consultation</button>
        </div>
      </div>

      {/* CONSULTATION MODAL */}
      {open && (
        <div className={styles.overlay} onClick={handleClose}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={handleClose}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {sent ? (
              <div className={styles.successPane}>
                <div className={styles.successIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3>Request Received</h3>
                <p>Thank you, <strong>{form.name}</strong>. Our team will contact <strong>{form.email}</strong> within 24 hours to schedule your consultation.</p>
                <button className={styles.submitBtn} onClick={handleClose}>Close</button>
              </div>
            ) : (
              <>
                <div className={styles.modalHeader}>
                  <span className={styles.modalBadge}>Free Consultation</span>
                  <h2>Let's discuss your project</h2>
                  <p>Complete the form below and a senior engineer will follow up within 24 hours.</p>
                </div>
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formRow}>
                    <div className={fg('name')}>
                      <label>Full Name *</label>
                      <input name="name" placeholder="Your full name" value={form.name} onChange={handleChange} onBlur={handleBlur} />
                      {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
                    </div>
                    <div className={fg('email')}>
                      <label>Email Address *</label>
                      <input name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} onBlur={handleBlur} />
                      {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Company</label>
                      <input name="company" placeholder="Your company name" value={form.company} onChange={handleChange} />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Service of Interest</label>
                      <select name="service" value={form.service} onChange={handleChange}>
                        <option value="">Select a service</option>
                        <option>DevOps Consulting</option>
                        <option>Cloud Solutions</option>
                        <option>Security Solutions</option>
                        <option>Custom Software Development</option>
                        <option>CI/CD Pipeline Automation</option>
                        <option>Monitoring &amp; Observability</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Project Overview</label>
                    <textarea name="message" rows={4} placeholder="Brief description of your challenge or goal..." value={form.message} onChange={handleChange} />
                  </div>
                  <button type="submit" className={styles.submitBtn}>
                    Book Free Consultation
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
