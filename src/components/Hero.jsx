import React from "react";
import Navbar from "./Navbar";
import styles from "./styles/Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <Navbar />

{/* hero content */}
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1 className={styles.headline}>
            India's Logistics Marketplace for Truck Owners
          </h1>
          <p className={styles.subheadline}>
            Ompa World connects verified truck operators with enterprises across
            India — real-time tracking, secure payments, and built-in financing.
          </p>
          <div className={styles.buttons}>
            <button className={styles.startShipping}>Start Shipping</button>
            <button className={styles.trackShipment}>Track Shipment</button>
          </div>
        </div>

{/* hero image */}
        <div className={styles.heroVisual}>
          <img
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800"
            alt="Logistics truck"
            className={styles.heroImage}
          />
        </div>
      </div>

 {/* stats */}
     <div className={styles.heroStats}>
        <div className={styles.statBox}>
          <h3>10K+</h3>
          <p>Operators</p>
        </div>
        <div className={styles.statBox}>
          <h3>500+</h3>
          <p>Routes</p>
        </div>
        <div className={styles.statBox}>
          <h3>99%</h3>
          <p>On-time Delivery</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
