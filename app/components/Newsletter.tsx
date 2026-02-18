import styles from "./newsletter.module.css";

const stories = [
  {
    title: "Synthetic Biology Frontiers in Student Research",
    excerpt:
      "How student-led teams are using design-build-test cycles to accelerate practical biotech innovation.",
    featured: true,
  },
  {
    title: "Biotech x AI: From Models to Molecules",
    excerpt: "A concise look at machine learning applications shaping modern discovery pipelines.",
  },
  {
    title: "Sustainable Bioengineering in Campus Labs",
    excerpt: "Low-cost, high-impact experimental approaches for circular biotechnology projects.",
  },
];

export default function Newsletter() {
  const [featured, ...secondary] = stories;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p>Newsletter</p>
        <h2>Latest from AlphaBioCell</h2>
      </div>

      <div className={styles.layout}>
        <article className={styles.featuredCard}>
          <h3>{featured.title}</h3>
          <p>{featured.excerpt}</p>
        </article>

        <div className={styles.secondaryGrid}>
          {secondary.map((story) => (
            <article key={story.title} className={styles.secondaryCard}>
              <h4>{story.title}</h4>
              <p>{story.excerpt}</p>
            </article>
          ))}
        </div>
      </div>

      <button className={styles.cta} type="button">
        Submit Article
      </button>
    </section>
  );
}
