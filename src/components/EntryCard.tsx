import Image from "next/image";
import { cardButtonLabel, type Entry } from "@/data/site";
import styles from "./EntryCard.module.css";

type Props = { entry: Entry; onOpen: () => void };

export function EntryCard({ entry, onOpen }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.image}>
        {entry.cardImage ? (
          <Image src={entry.cardImage.src} alt={entry.cardImage.alt} width={160} height={160} />
        ) : (
          <Image
            src="/images/card-placeholder.png"
            alt=""
            width={160}
            height={160}
            className={styles.placeholder}
          />
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.text}>
          <h3 className={styles.title}>{entry.title}</h3>
          <p className={styles.summary}>{entry.summary}</p>
        </div>
        <div>
          <button
            type="button"
            className={styles.button}
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={`${cardButtonLabel}: ${entry.title}`}
          >
            {cardButtonLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
