"use client";

import { entriesById, type Section } from "@/data/site";
import { EntryCard } from "./EntryCard";
import { DetailModal } from "./DetailModal";
import { useHashEntry } from "./useHashEntry";
import styles from "./Portfolio.module.css";

export function Portfolio({ sections }: { sections: Section[] }) {
  const { openId, open, close } = useHashEntry();
  const current = openId ? entriesById[openId] : undefined;

  return (
    <>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2 className={styles.heading}>{section.title}</h2>
          <div className={styles.cards}>
            {section.entries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} onOpen={() => open(entry.id)} />
            ))}
          </div>
        </section>
      ))}
      <DetailModal
        entry={current?.entry}
        label={current?.section.label}
        onClose={close}
        onNavigate={open}
      />
    </>
  );
}
