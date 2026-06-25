"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type DeckSection = { id: string; label: string };

/**
 * Page-dot navigation for the horizontal deck: shows every panel, highlights
 * the active one, and jumps on click. Also renders the horizontal progress bar
 * and a one-time "scroll sideways" hint.
 */
export function DeckNav({
  sections,
  active,
  progress,
  onJump,
}: {
  sections: DeckSection[];
  active: number;
  progress: number;
  onJump: (index: number) => void;
}) {
  return (
    <>
      {/* Page dots */}
      <nav
        aria-label="Sections"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        {sections.map((s, i) => {
          const isActive = i === active;
          return (
            <button
              key={s.id}
              onClick={() => onJump(i)}
              className="group flex items-center gap-3"
              aria-label={`Go to ${s.label}`}
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={cn(
                  "whitespace-nowrap font-mono text-xs tracking-wide transition-all duration-300",
                  isActive
                    ? "text-foreground opacity-100"
                    : "translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                )}
              >
                {s.label}
              </span>
              <span
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  isActive ? "w-7 bg-accent" : "w-2.5 bg-border group-hover:bg-muted-foreground"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Horizontal progress bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 hidden h-1 bg-border/40 lg:block">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-accent/60 via-accent to-accent/60"
          style={{ scaleX: Math.max(0.001, progress) }}
        />
      </div>

      {/* Counter + scroll hint */}
      <div className="fixed bottom-5 left-6 z-40 hidden items-center gap-3 lg:flex">
        <span className="font-mono text-xs text-muted-foreground">
          <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span>
          {" / "}
          {String(sections.length).padStart(2, "0")}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            →
          </motion.span>
        </span>
      </div>
    </>
  );
}
