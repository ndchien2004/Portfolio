"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsDeckEnabled } from "@/lib/hooks";
import { DeckNav, type DeckSection } from "./DeckNav";
import { cn } from "@/lib/utils";

/**
 * Turns its children (a row of <Panel> elements) into a horizontally-scrolling
 * deck on desktop: the container pins while the wheel drives the track left,
 * snapping to each panel. On smaller / reduced-motion devices it renders the
 * same panels as a normal vertical page.
 *
 * Navigation: exposes `window.__deckGoToId(id)` so the navbar/footer anchors
 * can jump to a panel; falls back to scrollIntoView when the deck is off.
 */
export function HorizontalDeck({
  children,
  sections,
}: {
  children: React.ReactNode;
  sections: DeckSection[];
}) {
  const enabled = useIsDeckEnabled();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-panel]"));
    const idToIndex = new Map(panels.map((p, i) => [p.id, i]));

    const getScrollAmount = () => Math.max(1, track.scrollWidth - window.innerWidth);

    const tween = gsap.to(track, { x: () => -getScrollAmount(), ease: "none" });

    // Snap targets: the start of every panel, plus — for panels wider than the
    // viewport (the Journey timeline) — the position where its right edge meets
    // the viewport, so the deck can settle cleanly at both ends of a wide panel.
    const snapPoints = () => {
      const amt = getScrollAmount();
      const vw = window.innerWidth;
      const points: number[] = [];
      panels.forEach((p) => {
        points.push(Math.min(p.offsetLeft / amt, 1));
        if (p.offsetWidth > vw * 1.25) {
          points.push(Math.min((p.offsetLeft + p.offsetWidth - vw) / amt, 1));
        }
      });
      return Array.from(new Set(points)).sort((a, b) => a - b);
    };

    // Interior ranges of wide panels — while the scroll position is inside one of
    // these, snapping is disabled so the Journey timeline (longer than the screen)
    // can be scrolled through freely and rest wherever the user lets go.
    const freeRanges = () => {
      const amt = getScrollAmount();
      const vw = window.innerWidth;
      const ranges: [number, number][] = [];
      panels.forEach((p) => {
        if (p.offsetWidth > vw * 1.25) {
          ranges.push([
            p.offsetLeft / amt,
            Math.min((p.offsetLeft + p.offsetWidth - vw) / amt, 1),
          ]);
        }
      });
      return ranges;
    };

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: () => "+=" + getScrollAmount(),
      pin: true,
      scrub: 1,
      animation: tween,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      snap: {
        snapTo: (value) => {
          // Free scroll inside a wide panel — return the position unchanged.
          for (const [start, end] of freeRanges()) {
            if (value > start && value < end) return value;
          }
          const points = snapPoints();
          return points.reduce(
            (best, p) => (Math.abs(p - value) < Math.abs(best - value) ? p : best),
            points[0]
          );
        },
        duration: { min: 0.2, max: 0.55 },
        delay: 0.04,
        ease: "power2.inOut",
      },
      onUpdate: (self) => {
        setProgress(self.progress);
        const x = self.progress * getScrollAmount();
        let idx = 0;
        panels.forEach((p, i) => {
          if (x >= p.offsetLeft - window.innerWidth * 0.5) idx = i;
        });
        activeRef.current = idx;
        setActive(idx);
      },
    });

    const goTo = (index: number) => {
      const target = panels[index];
      if (!target) return;
      const amt = getScrollAmount();
      const y = st.start + (Math.min(target.offsetLeft, amt) / amt) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    };

    // Anchor navigation hook used by navbar/footer.
    (window as unknown as { __deckGoToId?: (id: string) => void }).__deckGoToId = (id) => {
      const i = idToIndex.get(id.replace(/^#/, ""));
      goTo(i ?? 0); // unknown ids (e.g. "main") jump to the first panel
    };
    (window as unknown as { __deckGoTo?: (i: number) => void }).__deckGoTo = goTo;

    // Honor an initial URL hash on load (e.g. arriving from /work/[slug] via
    // "/#work") — jump to that panel once ScrollTrigger has measured the track.
    const initialId = window.location.hash.replace(/^#/, "");
    let initialHashTimer = 0;
    if (initialId && idToIndex.has(initialId)) {
      initialHashTimer = window.setTimeout(() => goTo(idToIndex.get(initialId) ?? 0), 420);
    }

    // Keyboard paging.
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goTo(Math.min(activeRef.current + 1, panels.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goTo(Math.max(activeRef.current - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refreshId);
      window.clearTimeout(initialHashTimer);
      window.removeEventListener("keydown", onKey);
      delete (window as unknown as { __deckGoToId?: (id: string) => void }).__deckGoToId;
      delete (window as unknown as { __deckGoTo?: (i: number) => void }).__deckGoTo;
      st.kill();
      tween.kill();
    };
    // `active` intentionally excluded — keyboard handler reads it via closure on
    // each effect run; re-running on every scroll would thrash ScrollTrigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return (
    <div ref={containerRef} className={cn("deck", enabled ? "deck--horizontal" : "deck--vertical")}>
      <div ref={trackRef} className="deck-track">
        {children}
      </div>
      {enabled && (
        <DeckNav
          sections={sections}
          active={active}
          progress={progress}
          onJump={(i) => (window as unknown as { __deckGoTo?: (i: number) => void }).__deckGoTo?.(i)}
        />
      )}
    </div>
  );
}
