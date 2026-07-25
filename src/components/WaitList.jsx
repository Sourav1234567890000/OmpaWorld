import { useState } from 'react'
import styles from './styles/Waitlist.module.css'

const Waitlist = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (email) setSubmitted(true)
  }

  return (
    <section className={styles.waitlist}>
      <h2 className={styles.title}>Be First to Launch With Us</h2>
      <p className={styles.subtitle}>Join the waitlist. Get early access when Ompa World goes live.</p>
      {submitted ? (
        <p className={styles.success}>You're on the list. We'll be in touch.</p>
      ) : (
        <div className={styles.form}>
          <input
            className={styles.input}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className={styles.btn} onClick={handleSubmit}>
            Join Waitlist
          </button>
        </div>
      )}
    </section>
  )
}

export default Waitlist