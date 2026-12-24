import type { Section } from "@/data/site";
import styles from "./JumpNav.module.css";

export function JumpNav({ sections }: { sections: Section[] }) {
  return (
    <nav className={styles.nav} aria-label="Sections">
      <ul className={styles.links}>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>{section.title.toLowerCase()}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
