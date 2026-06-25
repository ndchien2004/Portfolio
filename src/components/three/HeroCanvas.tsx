"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

// The 3D scene is heavy and browser-only — load it client-side, after paint.
const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

/** Static gradient that stands in for the 3D field (fallback / reduced motion). */
function StaticBackdrop() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute left-1/2 top-1/3 h-[55vh] w-[55vh] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 h-[40vh] w-[40vh] rounded-full bg-amber-500/10 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.6)_1px,transparent_1px)] [background-size:34px_34px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    </div>
  );
}

export function HeroCanvas() {
  const reduceMotion = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  // Defer mounting the canvas briefly so the hero text paints first (LCP).
  // setTimeout (not rAF) so it still fires when the tab isn't actively painting.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <StaticBackdrop />
      {ready && !reduceMotion ? (
        // Definitely-sized wrapper so R3F's container measures full width on mount.
        <div className="absolute inset-0 h-full w-full motion-safe:animate-[fade-up_1.2s_ease-out]">
          <HeroScene />
        </div>
      ) : null}
      {/* Vignettes: keep the text side legible, let the field breathe on the right,
          and fade cleanly into the next section at the bottom. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
}
