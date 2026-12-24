"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { entriesById } from "@/data/site";

const HASH_CHANGE = "entryhashchange";

function subscribe(onChange: () => void) {
  const events = ["hashchange", "popstate", HASH_CHANGE];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}

/** The entry id in the URL hash, or null when the hash isn't an entry. */
function readEntryId(): string | null {
  const id = window.location.hash.slice(1);
  return Object.hasOwn(entriesById, id) ? id : null;
}

/** Keeps the open details popup in the URL (`#signalspotter`), so it can be
 *  linked to and the browser's Back button closes it. */
export function useHashEntry() {
  const openId = useSyncExternalStore(subscribe, readEntryId, () => null);
  // Whether opening added a history entry that closing should step back over.
  const pushed = useRef(false);

  const open = useCallback((id: string) => {
    if (readEntryId()) {
      // Moving between popups: stay on one history entry, so Back closes.
      window.history.replaceState(null, "", `#${id}`);
    } else {
      window.history.pushState(null, "", `#${id}`);
      pushed.current = true;
    }
    window.dispatchEvent(new Event(HASH_CHANGE));
  }, []);

  const close = useCallback(() => {
    const wasPushed = pushed.current;
    pushed.current = false;
    if (!readEntryId()) return; // Already closed by Back.
    if (wasPushed) {
      window.history.back();
    } else {
      // Arrived by direct link: there may be no page of ours to go back to.
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new Event(HASH_CHANGE));
    }
  }, []);

  return { openId, open, close };
}
