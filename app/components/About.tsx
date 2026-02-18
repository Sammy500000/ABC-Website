import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.kicker}>About AlphaBioCell</p>
        <h2>Breathe in Opportunity</h2>
        <p>
          AlphaBioCell is a student innovation community at VIT focused on biotechnology,
          translational research, and interdisciplinary problem solving.
        </p>
        <p>
          We host challenges, research programs, and collaborative projects that empower students to
          build real-world biotech solutions.
        </p>
      </div>
    </section>
  );
}
