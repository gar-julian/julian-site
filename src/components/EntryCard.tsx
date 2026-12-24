import Image from "next/image";
import { cardButtonLabel, hasDetails, type Entry } from "@/data/site";
import styles from "./EntryCard.module.css";

type Props = { entry: Entry; onOpen: () => void };

export function EntryCard({ entry, onOpen }: Props) {
  return (
    <article className={styles.card}>
      {entry.cardImage && (
        <Image
          src={entry.cardImage.src}
          alt={entry.cardImage.alt}
          width={96}
          height={96}
          className={styles.image}
        />
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{entry.title}</h3>
        <p className={styles.summary}>{entry.summary}</p>
        {entry.date && <p className={styles.date}>{entry.date}</p>}
        {hasDetails(entry) && (
          <button
            type="button"
            className={styles.button}
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={`${cardButtonLabel}: ${entry.title}`}
          >
            {cardButtonLabel}
          </button>
        )}
      </div>
    </article>
  );
}
