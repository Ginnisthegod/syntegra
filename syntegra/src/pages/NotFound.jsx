import { useNavigate } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <span className={styles.code}>404</span>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className={styles.btns}>
          <button className={styles.btnPrimary} onClick={() => navigate('/')}>Go Home</button>
          <button className={styles.btnOutline} onClick={() => navigate('/contact')}>Contact Us</button>
        </div>
      </div>
    </main>
  )
}
