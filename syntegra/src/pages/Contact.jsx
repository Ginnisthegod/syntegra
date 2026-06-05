import { useState } from 'react'
import { useFormValidation } from '../components/useFormValidation'
import styles from './Contact.module.css'

const FORMSPREE_URL = 'https://formspree.io/f/xpwzgqkv'

const INIT = { name: '', email: '', company: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm]     = useState(INIT)
  const [status, setStatus] = useState('idle')
  const { errors, validate, validateAll, clearErrors } = useFormValidation(INIT)

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    validate(name, value)
  }

  const handleBlur = e => validate(e.target.name, e.target.value)

  const handleSubmit = async e => {
    e.preventDefault()
    if (!validateAll(form)) return
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const handleReset = () => { setStatus('idle'); setForm(INIT); clearErrors() }

  const field = (name, hasError) => [
    styles.formGroup,
    hasError ? styles.formGroupError : '',
  ].filter(Boolean).join(' ')

  return (
    <main className={styles.page}>

      <section className={styles.hero}>
        <span className={styles.badge}>Get In Touch</span>
        <h1>Let's build something<br />great together</h1>
        <p>Whether you have a project in mind or just want to explore what's possible — we'd love to hear from you.</p>
      </section>

      <section className={styles.content}>

        <div className={styles.infoCol}>
          <h2>Contact Information</h2>
          <p className={styles.infoSub}>Reach out through any of the channels below and our team will respond within 24 hours.</p>

          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div><h4>Office</h4><p>173 Ogudu Road, Lagos, Nigeria</p></div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.21 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
              </div>
              <div><h4>Phone</h4><p>+234 916 155 4000</p></div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div><h4>Email</h4><p>info.syntegradtv@gmail.com</p></div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
              </div>
              <div><h4>Hours</h4><p>Mon – Fri, 9am – 6pm WAT</p></div>
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://www.linkedin.com/company/syntegra-io/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://x.com/Syntegra_" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.instagram.com/syntegra_global_consulting_inc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://web.facebook.com/SyntegraFacilitiesServices" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
          </div>

          <a href="https://wa.me/2349161554000" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat on WhatsApp
          </a>
        </div>

        <div className={styles.formCol}>
          {status === 'sent' ? (
            <div className={styles.successBox}>
              <div className={styles.successIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you, <strong>{form.name}</strong>. We will be in touch at <strong>{form.email}</strong> within 24 hours.</p>
              <button className={styles.btnPrimary} onClick={handleReset}>Send Another</button>
            </div>
          ) : (
            <>
              <h3>Send us a message</h3>
              <p className={styles.formSub}>Fill in the form and we'll get back to you promptly.</p>
              {status === 'error' && (
                <p className={styles.submitError}>Something went wrong. Please email us at info.syntegradtv@gmail.com</p>
              )}
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={field('name', !!errors.name)}>
                    <label>Full Name *</label>
                    <input name="name" placeholder="Your full name" value={form.name} onChange={handleChange} onBlur={handleBlur} />
                    {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
                  </div>
                  <div className={field('email', !!errors.email)}>
                    <label>Email Address *</label>
                    <input name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} onBlur={handleBlur} />
                    {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Company (optional)</label>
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
                <div className={field('message', !!errors.message)}>
                  <label>Message *</label>
                  <textarea name="message" rows={5} placeholder="Tell us about your project or challenge..." value={form.message} onChange={handleChange} onBlur={handleBlur} />
                  {errors.message && <span className={styles.fieldError}>{errors.message}</span>}
                </div>
                <button type="submit" className={styles.btnPrimary} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                  {status !== 'sending' && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

      </section>

      <section className={styles.mapSection}>
        <iframe
          title="Syntegra Office"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.3!2d3.3853!3d6.5833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8d9f0e7b0001%3A0x0!2s173+Ogudu+Road%2C+Lagos%2C+Nigeria!5e0!3m2!1sen!2sng!4v1700000000000"
          width="100%" height="100%" style={{ border: 0 }}
          allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  )
}
