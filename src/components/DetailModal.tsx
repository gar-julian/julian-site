"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Entry } from "@/data/site";
import { RichText } from "./RichText";
import styles from "./DetailModal.module.css";

type Props = {
  entry?: Entry;
  label?: string;
  onClose: () => void;
  onNavigate: (entryId: string) => void;
};

export function DetailModal({ entry, label, onClose, onNavigate }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (entry && !dialog.open) dialog.showModal();
    if (!entry && dialog.open) dialog.close();
    panelRef.current?.scrollTo({ top: 0 });
  }, [entry]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {entry ? (
        <div ref={panelRef} className={styles.panel}>
          <div className={styles.heading}>
            <p className={styles.label}>{label}</p>
            <h2 id="detail-title" className={styles.title}>
              {entry.title}
            </h2>
          </div>

          <div className={styles.hero}>
            {entry.heroImage ? (
              <Image src={entry.heroImage.src} alt={entry.heroImage.alt} fill sizes="430px" />
            ) : (
              <div className={styles.heroPlaceholder} aria-hidden>
                <span className={styles.heroPlaceholderTitle}>HERO PHOTO</span>
                <span className={styles.heroPlaceholderHint}>16:9 landscape</span>
              </div>
            )}
          </div>

          <div className={styles.about}>
            {entry.details.map((group, i) => (
              <div key={i} className={styles[group.tone]}>
                <RichText blocks={group.blocks} onNavigate={onNavigate} />
              </div>
            ))}
          </div>

          <hr className={styles.divider} />

          <div className={styles.footer}>
            <button type="button" className={styles.close} onClick={onClose} autoFocus>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
