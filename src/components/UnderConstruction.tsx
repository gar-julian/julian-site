import { underConstruction } from "@/data/site";
import styles from "./UnderConstruction.module.css";

export function UnderConstruction() {
  const { title, body, linkLabel, href } = underConstruction;
  return (
    <aside className={styles.banner} aria-label="Site status">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
      <img src="/icons/info.svg" alt="" width={20} height={20} />
      <p>
        <strong>{title}</strong> {body}{" "}
        <a href={href} target="_blank" rel="noreferrer">
          {linkLabel}
        </a>
      </p>
    </aside>
  );
}
