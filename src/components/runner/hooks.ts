"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { audioSrc } from "@/domain/drill/types";

const RM_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
}

/** Plays recorded clips from /audio/g1/<slug>/<id>.mp3. A missing file is silent, never an error for the child. */
export function useAudio(slug: string) {
  const ref = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (ref.current) {
      ref.current.pause();
      ref.current = null;
    }
  }, []);

  const play = useCallback(
    (clipId: string) => {
      stop();
      const el = new Audio(audioSrc(slug, clipId));
      ref.current = el;
      el.addEventListener("error", () => console.debug(`[audio] missing clip: ${clipId}`));
      void el.play().catch(() => undefined); // blocked autoplay or missing file
    },
    [slug, stop],
  );

  useEffect(() => stop, [stop]);
  return { play, stop };
}

/** Last result per drill, kept on this device only. Wrapped because storage can be blocked. */
export type Saved = { mode: string; band: string; label: string; accuracy: number };
const key = (slug: string) => `dw:progress:${slug}`;
export function loadSaved(slug: string): Saved | null {
  try {
    const raw = localStorage.getItem(key(slug));
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}
export function saveResult(slug: string, value: Saved): void {
  try {
    localStorage.setItem(key(slug), JSON.stringify(value));
  } catch {
    /* ignore */
  }
}
