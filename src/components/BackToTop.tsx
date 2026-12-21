"use client";

import styles from "./BackToTop.module.css";

export function BackToTop() {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Back to Top
    </button>
  );
}
