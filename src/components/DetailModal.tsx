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
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (entry && !dialog.open) dialog.showModal();
    if (!entry && dialog.open) dialog.close();
    panelRef.current?.scrollTo({ top: 0 });
    // Following a link to another entry removes the focused link.
    closeRef.current?.focus();
  }, [entry]);

  // Every way of closing goes through the dialog's own `close` event, so
  // `onClose` runs exactly once.
  const closeDialog = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDialog();
      }}
    >
      {entry ? (
        <div ref={panelRef} className={styles.panel}>
          {/* Before the heading so it is the first thing focused, and stays put. */}
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={closeDialog}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <div className={styles.heading}>
            <p className={styles.label}>{label}</p>
            <h2 id="detail-title" className={styles.title}>
              {entry.title}
            </h2>
          </div>

          {entry.heroImage && (
            <div className={styles.hero}>
              <Image src={entry.heroImage.src} alt={entry.heroImage.alt} fill sizes="430px" />
            </div>
          )}

          <div className={styles.about}>
            {entry.details.map((group, i) => (
              <div key={i} className={styles[group.tone]}>
                <RichText blocks={group.blocks} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
