import styles from './styles/HowItWorks.module.css'

const steps = [
  { number: "01", title: "Post a Shipment", desc: "Enterprise posts delivery requirement — goods, route, timeline." },
  { number: "02", title: "Get Matched", desc: "Verified truck operators nearby receive the job and accept." },
  { number: "03", title: "Track & Pay", desc: "Real-time GPS tracking. Payment released on delivery confirmation." }
]

const HowItWorks = () => {
  return (
    <section className={styles.howItWorks}>
      <h2 className={styles.title}>How It Works</h2>
      <p className={styles.subtitle}>Simple. Transparent. Reliable.</p>
      <div className={styles.steps}>
        {steps.map((step) => (
          <div key={step.number} className={styles.stepBox}>
            <span className={styles.stepNumber}>{step.number}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks