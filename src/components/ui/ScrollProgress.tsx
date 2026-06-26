"use client";

import { useEffect, useState } from "react";
import { useIsDeckEnabled } from "@/lib/hooks";

/**
 * Thin reading-progress bar pinned to the top of the viewport. Shown only in the
 * vertical (mobile / tablet) experience — the desktop deck has its own DeckNav
 * progress indicator. Uses a compositor-friendly scaleX transform updated inside
 * a rAF, so it stays smooth even on low-power phones.
 */
export function ScrollProgress() {
  const deck = useIsDeckEnabled();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (deck) return;
    let raf = 0;
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [deck]);

  if (deck) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5" aria-hidden>
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-accent to-amber-400"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
