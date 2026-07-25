import styles from "./styles/Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navLogo}>OmpaWorld</div>
      <div className={styles.navLinks}>
        <span className={styles.navLink}>Track Order</span>
        <span className={styles.navLink}>Services</span>
        <span className={styles.navLink}>Solutions</span>
        <span className={styles.navLink}>About</span>
      </div>
    </nav>
  );
};

export default Navbar;
