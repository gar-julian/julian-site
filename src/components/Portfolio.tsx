"use client";

import { useState } from "react";
import { entriesById, type Section } from "@/data/site";
import { EntryCard } from "./EntryCard";
import { DetailModal } from "./DetailModal";
import styles from "./Portfolio.module.css";

export function Portfolio({ sections }: { sections: Section[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = openId ? entriesById[openId] : undefined;

  return (
    <>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2 className={styles.heading}><a href="#">{section.title}</a></h2>
          <div className={styles.cards}>
            {section.entries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} onOpen={() => setOpenId(entry.id)} />
            ))}
          </div>
        </section>
      ))}
      <DetailModal
        entry={open?.entry}
        label={open?.section.label}
        onClose={() => setOpenId(null)}
        onNavigate={setOpenId}
      />
    </>
  );
}
