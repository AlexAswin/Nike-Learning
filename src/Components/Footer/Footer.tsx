import styles from "./Footer.module.css";

export default function Footer() {
  return (
      <footer className={styles.footer}>
        <p className={styles.copyright}>
          © 2026 Nikee, Inc. All rights reserved
        </p>
        <div className={styles.links}>
          <a href="#">Terms of Use</a>
          <a href="#">Nike Privacy Policy</a>
          <a href="#">Store Claim Policy</a>
        </div>
      </footer>
  );
}
