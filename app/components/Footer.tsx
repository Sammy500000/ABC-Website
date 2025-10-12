import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.brand}>AlphaBioCell</span>
          <span className={styles.tagline}>Innovating at the intersection of biology</span>
        </div>
        <div className={styles.right}>
          <a href="https://vit.ac.in" target="_blank" rel="noopener" className={styles.link}>VIT</a>
          <a href="https://vit.ac.in/campuslife/studentswelfare" target="_blank" rel="noopener" className={styles.link}>VIT Student Welfare</a>
          <a href="https://www.instagram.com/alphabiocell/" target="_blank" rel="noopener" className={styles.link}>Instagram</a>
          <a href="mailto:alphabiocell@gmail.com" className={styles.link}>Contact</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} AlphaBioCell. All rights reserved.</span>
      </div>
    </footer>
  );
}
