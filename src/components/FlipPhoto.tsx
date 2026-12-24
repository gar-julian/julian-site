"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Photo } from "@/data/site";
import styles from "./FlipPhoto.module.css";

/** How long the back picture stays up before flipping back. */
const SHOW_BACK_MS = 5000;
/** Matches the flip transition in FlipPhoto.module.css. */
const FLIP_MS = 600;

/** Fisher–Yates shuffle; returns a new array. */
function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const HINT_SEEN_KEY = "flip-hint-seen";
let firstVisit: boolean | undefined;

/** Whether this browser has yet to see the flip hint. Fixed for the page load,
 *  so marking it as seen doesn't cut the hint short. */
function isFirstVisit(): boolean {
  if (firstVisit === undefined) {
    try {
      firstVisit = localStorage.getItem(HINT_SEEN_KEY) === null;
    } catch {
      firstVisit = true; // Storage is blocked: show it.
    }
  }
  return firstVisit;
}

const noSubscription = () => () => {};

type Props = { front: Photo; backs: readonly Photo[] };

/** Click to flip to a random back picture for 5 seconds, or click again to flip
 *  back sooner. Back pictures are drawn from a shuffled deck, so every one is
 *  shown before any repeats. */
export function FlipPhoto({ front, backs }: Props) {
  const [flipped, setFlipped] = useState(false);
  const [back, setBack] = useState<Photo | null>(null);
  const deck = useRef<Photo[]>([]);
  const lastSrc = useRef<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const showHint = useSyncExternalStore(noSubscription, isFirstVisit, () => false);

  useEffect(() => {
    try {
      localStorage.setItem(HINT_SEEN_KEY, "1");
    } catch {
      // Storage is blocked: the hint shows again next time.
    }
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const canFlip = backs.length > 0;

  function drawNext() {
    if (deck.current.length === 0) {
      const next = shuffled(backs);
      // Don't show the same picture twice in a row across reshuffles.
      if (next.length > 1 && next[0].src === lastSrc.current) next.push(next.shift()!);
      deck.current = next;
    }
    const photo = deck.current.shift() ?? null;
    lastSrc.current = photo?.src ?? null;
    setBack(photo);
  }

  // Pick the first back picture on hover/focus so it can load before the click.
  function prepare() {
    if (canFlip && back === null) drawNext();
  }

  function flipBack() {
    setFlipped(false);
    // Swap in the next picture once the back is hidden again, so it can
    // load before the next click.
    timer.current = window.setTimeout(drawNext, FLIP_MS);
  }

  function handleClick() {
    if (!canFlip) return;
    window.clearTimeout(timer.current);
    if (flipped) {
      flipBack();
      return;
    }
    if (back === null) drawNext();
    setFlipped(true);
    timer.current = window.setTimeout(flipBack, SHOW_BACK_MS);
  }

  return (
    <div>
      <div className={`${styles.photo} ${flipped ? styles.flipped : ""}`}>
        <button
          type="button"
          className={styles.card}
          onClick={handleClick}
          onPointerEnter={prepare}
          onFocus={prepare}
          aria-disabled={!canFlip}
          aria-label={flipped ? `${back?.alt ?? front.alt}. Click to flip back.` : `${front.alt}. Click to flip.`}
        >
          <span className={`${styles.face} ${styles.front}`}>
            <Image
              src={front.src}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="290px"
            />
          </span>
          <span className={`${styles.face} ${styles.back}`}>
            {back && <Image key={back.src} src={back.src} alt="" fill sizes="290px" />}
          </span>
        </button>
      </div>
      {canFlip && (
        <p className={`${styles.hint} ${showHint ? styles.hintVisible : ""}`} aria-hidden>
          tap to flip
        </p>
      )}
    </div>
  );
}
