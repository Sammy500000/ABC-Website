"use client";

import { useState } from "react";
import styles from "./board.module.css";
import { boardData, type BoardMember } from "@/lib/board";

export function Board() {
  const [active, setActive] = useState<BoardMember | null>(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.kicker}>Leadership</p>
        <h1 className={styles.title}>MEET THE BOARD</h1>
        <p className={styles.subtitle}>
          A multidisciplinary team building events, research, and innovation initiatives at
          AlphaBioCell.
        </p>

        <div className={styles.grid}>
          {boardData.map((member) => (
            <button
              key={member.id}
              type="button"
              className={styles.card}
              onClick={() => setActive(member)}
            >
              <img src={member.image} alt={member.name} />
              <div>
                <h3>{member.name}</h3>
                <p>{member.position}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div className={styles.modalBackdrop} onClick={() => setActive(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <img src={active.image} alt={active.name} className={styles.modalImage} />
            <div className={styles.modalBody}>
              <h2>{active.name}</h2>
              <h3>{active.position}</h3>
              <p>{active.bio}</p>
              <a href={`mailto:${active.contact}`}>Contact: {active.contact}</a>
              <a href={active.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn Profile
              </a>
              <button type="button" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
