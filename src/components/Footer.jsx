import styles from './styles/Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.logo}>OmpaWorld</p>
      <p className={styles.tagline}>Connecting India's Logistics. One Route at a Time.</p>
      <p className={styles.copy}>© 2024 Ompa World. All rights reserved.</p>
    </footer>
  )
}

export default Footer