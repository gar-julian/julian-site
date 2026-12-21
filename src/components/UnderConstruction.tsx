import { underConstruction } from "@/data/site";
import styles from "./UnderConstruction.module.css";

export function UnderConstruction() {
  const { title, body, linkLabel, href } = underConstruction;
  return (
    <aside className={styles.card} aria-labelledby="under-construction-title">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
      <img className={styles.icon} src="/icons/info.svg" alt="" width={32} height={32} />
      <div className={styles.body}>
        <div className={styles.text}>
          <h2 id="under-construction-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.message}>{body}</p>
        </div>
        <div>
          <a className={styles.button} href={href} target="_blank" rel="noreferrer">
            {linkLabel}
          </a>
        </div>
      </div>
    </aside>
  );
}
