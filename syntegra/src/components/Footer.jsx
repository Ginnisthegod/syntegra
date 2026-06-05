import { useNavigate } from 'react-router-dom'
import styles from './Footer.module.css'

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="16" stroke="#00bfff" strokeWidth="1.2" strokeDasharray="2.5 2.5" opacity="0.6"/>
      <circle cx="18" cy="18" r="9"  stroke="#00bfff" strokeWidth="1"   strokeDasharray="2 2"   opacity="0.4"/>
      <circle cx="18" cy="18" r="3"  fill="#00bfff"/>
      <circle cx="18" cy="2"  r="2"  fill="#00bfff"/>
      <circle cx="18" cy="34" r="2"  fill="#00bfff"/>
      <circle cx="2"  cy="18" r="2"  fill="#00bfff"/>
      <circle cx="34" cy="18" r="2"  fill="#00bfff"/>
      <circle cx="6"  cy="6"  r="1.5" fill="#00bfff" opacity="0.7"/>
      <circle cx="30" cy="6"  r="1.5" fill="#00bfff" opacity="0.7"/>
      <circle cx="6"  cy="30" r="1.5" fill="#00bfff" opacity="0.7"/>
      <circle cx="30" cy="30" r="1.5" fill="#00bfff" opacity="0.7"/>
    </svg>
  )
}

const company   = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Career', '/career'], ['Contact Us', '/contact']]
const resources = [['DevOps Consulting', '/services'], ['Cloud Solutions', '/services'], ['Security', '/services'], ['CI/CD Automation', '/services'], ['Monitoring', '/services']]
const legal     = [['Privacy Policy', '/contact'], ['Terms of Use', '/contact'], ['Support Policy', '/contact']]

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>

        {/* Col 1 — Logo + Socials */}
        <div className={styles.brandCol}>
          <div className={styles.brand} onClick={() => navigate('/')}>
            <LogoIcon />
            <span>Syntegra</span>
          </div>
          <div className={styles.socials}>
            {/* Instagram */}
            <a href="https://www.instagram.com/syntegra_global_consulting_inc/" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            {/* Twitter / X */}
            <a href="https://x.com/Syntegra_" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/company/syntegra-io/" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://web.facebook.com/SyntegraFacilitiesServices" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2 — Company */}
        <div className={styles.col}>
          <h4>Company</h4>
          <ul>
            {company.map(([label, path]) => (
              <li key={label} onClick={() => navigate(path)}>{label}</li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Resources */}
        <div className={styles.col}>
          <h4>Resources</h4>
          <ul>
            {resources.map(([label, path]) => (
              <li key={label} onClick={() => navigate(path)}>{label}</li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Legal */}
        <div className={styles.col}>
          <h4>Legal</h4>
          <ul>
            <li key="privacy">Privacy Policy</li>
            <li key="terms">Terms of Use</li>
            <li key="support">Support Policy</li>
          </ul>
        </div>

        {/* Col 5 — Contact */}
        <div className={styles.col}>
          <h4>Contact Us</h4>
          <ul>
            <li className={styles.contactItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,marginTop:'2px'}}>
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>173 OGUDU ROAD,<br/>LAGOS, NIGERIA</span>
            </li>
            <li className={styles.contactItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00bfff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.21 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
              </svg>
              <span>+234 916 155 4000</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p>© Syntegra DTV 2026. All rights reserved.</p>
      </div>
    </footer>
  )
}
