import styles from "./faculty.module.css";

const faculty = [
  {
    name: "Dr. Ramesh Pathy Manian",
    designation: "Professor Grade I, Department of Biotechnology",
    image: "Faculty/RameshPathySir.webp",
  },
  {
    name: "Dr. Suthindiran K",
    designation: "Head of Department, Bio-Medical Sciences",
    image: "Faculty/SuthindiranSir.webp",
  },
];

export default function Faculty() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p>Faculty Coordinators</p>
        <h2>Guiding the Club&apos;s Academic Direction</h2>
      </div>
      <div className={styles.grid}>
        {faculty.map((member) => (
          <article key={member.name} className={styles.card}>
            <img src={member.image} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.designation}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
