import type { Section } from "@/data/site";
import styles from "./JumpNav.module.css";

export function JumpNav({ sections }: { sections: Section[] }) {
  return (
    <nav className={styles.nav} aria-label="Sections">
      <strong>jump to: </strong>
      {sections.map((section, i) => (
        <span key={section.id}>
          <a href={`#${section.id}`}>{section.title.toLowerCase()}</a>
          {i < sections.length - 1 ? " " : null}
        </span>
      ))}
    </nav>
  );
}
