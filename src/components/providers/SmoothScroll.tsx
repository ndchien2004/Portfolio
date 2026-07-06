"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useIsDeckEnabled, useIsTouch, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Lenis-powered smooth scrolling, mounted once at the app root.
 * Skipped for reduced-motion users and in horizontal-deck mode (there the
 * GSAP ScrollTrigger scrub + snap own the scroll feel, and running Lenis on top
 * fights the snapping). Exposes the instance on window for anchor navigation.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();
  const deckEnabled = useIsDeckEnabled();
  const isTouch = useIsTouch();

  useEffect(() => {
    // On touch devices Lenis only smooths the (absent) wheel, so its rAF loop is
    // pure overhead — native momentum scrolling is smoother. Skip it there.
    if (reduceMotion || deckEnabled || isTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Expose for anchor navigation elsewhere in the app.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reduceMotion, deckEnabled, isTouch]);

  return <>{children}</>;
}

/**
 * Scroll to a hash target. In deck mode this routes to the horizontal panel
 * navigation; otherwise it uses Lenis, falling back to native smooth scroll.
 */
export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const deckGoTo = (window as unknown as { __deckGoToId?: (id: string) => void }).__deckGoToId;
  if (deckGoTo) {
    deckGoTo(id);
    return;
  }
  const el = document.getElementById(id) ?? document.querySelector(hash);
  if (!el) {
    // Section isn't on the current page (e.g. a /work/[slug] sub-route) — send
    // the browser home to it and let the deck pick up the hash on load.
    if (window.location.pathname !== "/") window.location.href = `/${hash}`;
    return;
  }
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -80 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
