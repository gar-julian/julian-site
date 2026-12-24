"use client";

import styles from "./BackToTop.module.css";

export function BackToTop() {
  return (
    <button
      type="button"
      className={styles.button}
      // Smooth or instant per `scroll-behavior` in globals.css (reduced motion).
      onClick={() => window.scrollTo({ top: 0 })}
    >
      Back to Top
    </button>
  );
}
