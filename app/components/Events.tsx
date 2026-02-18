"use client";

import { useMemo, useState } from "react";
import styles from "./events.module.css";
import { eventsData, type EventItem } from "@/lib/events";

export function Events() {
  const [active, setActive] = useState<EventItem | null>(null);
  const events = useMemo(() => eventsData, []);

  return (
    <section className={styles.eventsSection}>
      <div className={styles.eventsContainer}>
        <p className={styles.kicker}>Events</p>
        <h1 className={styles.eventsTitle}>Panoramic Event Archive</h1>
        <p className={styles.eventsSubtitle}>
          Explore the flagship events where AlphaBioCell members build, debate, and prototype
          biotech ideas.
        </p>

        <div className={styles.posterRail}>
          {events.map((event) => (
            <button
              key={event.id}
              type="button"
              className={styles.posterCard}
              onClick={() => setActive(event)}
              style={{ backgroundImage: `url(${event.poster})` }}
            >
              <span className={styles.posterOverlay} />
              <span className={styles.posterContent}>
                <small>{event.category}</small>
                <strong>{event.title}</strong>
                <em>{event.date}</em>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div className={styles.modalBackdrop} onClick={() => setActive(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div
              className={styles.modalHeader}
              style={{ backgroundImage: `linear-gradient(#020814d9, #020814f0), url(${active.poster})` }}
            >
              <p>{active.category}</p>
              <h2>{active.title}</h2>
              <span>{active.date}</span>
            </div>

            <div className={styles.modalBody}>
              <p>{active.description}</p>
              <div className={styles.gallery}>
                {active.gallery.map((image, index) => (
                  <img key={`${active.id}-${index}`} src={image} alt={`${active.title} gallery ${index + 1}`} />
                ))}
              </div>
            </div>

            <button type="button" className={styles.closeBtn} onClick={() => setActive(null)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
