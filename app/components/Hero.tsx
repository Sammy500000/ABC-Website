"use client";

import dynamic from "next/dynamic";
import styles from "./hero.module.css";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  {
    ssr: false,
  },
);

export default function Hero() {
  return (
    <section className={styles.page1}>
      <div className={styles.center}>
        <div className={styles.left}>
          <h3>
            We cultivate biotech innovators through events, research, and interdisciplinary
            collaboration.
          </h3>
        </div>
        <div className={styles.right}>
          <h1>
            BIOLOGY <br />
            MEETS <br />
            INNOVATION
          </h1>
        </div>
      </div>

      <div className={styles.heroShape}>
        <div className={styles.hero1} />
        <div className={styles.hero2} />
        <div className={styles.hero3} />
      </div>

      <LottiePlayer
        autoplay
        loop
        speed={0.8}
        src="/DNAHelix2.json"
        className={`${styles.lottieFacultyBg} ${styles.helix1}`}
      />
      <LottiePlayer
        autoplay
        loop
        speed={0.8}
        src="/DNAHelix.json"
        className={`${styles.lottieFacultyBg} ${styles.helix2}`}
      />
    </section>
  );
}
