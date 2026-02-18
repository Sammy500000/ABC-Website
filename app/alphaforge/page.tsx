import SmoothScrollProvider from "../components/SmoothScrollProvider";
import styles from "./page.module.css";
import Link from "next/link";

export default function AlphaForgePage() {
  return (
    <SmoothScrollProvider>
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Flagship Program</p>
          <h1>AlphaForge</h1>
          <p className={styles.description}>
            AlphaForge is AlphaBioCell&apos;s innovation vertical focused on turning biotech ideas into
            viable prototypes through mentorship, rapid validation, and interdisciplinary execution.
          </p>
        </section>

        <section className={styles.grid}>
          <article className={styles.card}>
            <h2>Mission</h2>
            <p>
              Build a launchpad for student innovators solving healthcare, sustainability, and
              biosystems problems with science-driven engineering.
            </p>
          </article>
          <article className={styles.card}>
            <h2>Projects</h2>
            <ul>
              <li>AI-augmented drug discovery workflows</li>
              <li>Diagnostics and biosensing concepts</li>
              <li>Bio-material and circular biotech prototypes</li>
            </ul>
          </article>
          <article className={styles.card}>
            <h2>How We Work</h2>
            <p>
              Teams move from ideation to pitch through guided sprints, expert reviews, and demo-day
              presentations.
            </p>
          </article>
        </section>

        <div className={styles.ctaWrap}>
          <Link className={styles.cta} href="mailto:alphabiocell@gmail.com?subject=Join%20AlphaForge">
            Join AlphaForge
          </Link>
        </div>
      </main>
    </SmoothScrollProvider>
  );
}
