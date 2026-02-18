"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.logoGroup}>
          <Link href="/" className={styles.logoLink}>
            <img className={styles.logo} src="/abcblacklogo.svg" alt="AlphaBioCell logo" />
          </Link>
        </div>

        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/events">Events</Link>
          <Link href="/board">Board</Link>
          <Link href="/alphaforge">AlphaForge</Link>
        </div>

        <button className={styles.menuBtn} onClick={() => setOpen((v) => !v)} type="button">
          Menu
        </button>
      </nav>

      <div className={`${styles.full} ${open ? styles.fullOpen : ""}`}>
        <div className={styles.fullInner}>
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/events" onClick={() => setOpen(false)}>
            Events
          </Link>
          <Link href="/board" onClick={() => setOpen(false)}>
            Board
          </Link>
          <Link href="/alphaforge" onClick={() => setOpen(false)}>
            AlphaForge
          </Link>
        </div>
      </div>
    </>
  );
}
