"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, Target, Search, Palette, Network, GitBranch, Lightbulb, TrendingUp, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type Section = { key: string; label: string; icon: typeof Target; body: string };

export function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock scroll + pause Lenis while open; restore on close.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [onClose]);

  const cs = project.caseStudy;
  const sections: Section[] = [
    { key: "problem", label: "The Problem", icon: Target, body: cs.problem },
    { key: "research", label: "Research", icon: Search, body: cs.research },
    { key: "design", label: "Design", icon: Palette, body: cs.design },
    { key: "architecture", label: "Architecture", icon: Network, body: cs.architecture },
    { key: "process", label: "Development Process", icon: GitBranch, body: cs.process },
    { key: "result", label: "Result & Impact", icon: TrendingUp, body: cs.result },
  ];

  const content = (
    <motion.div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />

      <motion.div
        ref={panelRef}
        className="relative z-10 my-0 w-full max-w-4xl overflow-hidden rounded-none border-border bg-card sm:my-4 sm:rounded-3xl sm:border"
        initial={{ y: 28, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 28, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Header cover */}
        <div className={cn("relative h-40 w-full bg-gradient-to-br sm:h-52", project.accent)}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:26px_26px] opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
          <button
            ref={closeRef}
            onClick={onClose}
            className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
            aria-label="Close case study"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <p className="font-mono text-xs uppercase tracking-wider text-white/80">
              {project.role} · {project.year}
            </p>
            <h2 id="case-study-title" className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              {project.title}
            </h2>
            <p className="text-white/80">{project.subtitle}</p>
          </div>
        </div>

        <div className="max-h-[calc(100dvh-11rem)] overflow-y-auto p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:max-h-[calc(100dvh-13rem)] sm:p-8">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-border bg-background/50 p-4 text-center">
                <p className="font-display text-xl font-bold text-accent sm:text-2xl">{m.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Tech */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          {/* Narrative sections */}
          <div className="mt-8 space-y-7">
            {sections.map((s) => (
              <section key={s.key}>
                <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-foreground">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-accent">
                    <s.icon className="h-4 w-4" />
                  </span>
                  {s.label}
                </h3>
                <p className="mt-2.5 pl-0 text-sm leading-relaxed text-muted-foreground sm:pl-[2.6rem] sm:text-base">
                  {s.body}
                </p>
              </section>
            ))}

            {/* Key technical decisions */}
            <section>
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-accent">
                  <Lightbulb className="h-4 w-4" />
                </span>
                Key Technical Decisions
              </h3>
              <ul className="mt-3 space-y-2.5 pl-0 sm:pl-[2.6rem]">
                {cs.decisions.map((d) => (
                  <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {project.links && project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {l.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );

  // Portal to <body> so the modal escapes the deck's transformed track and its
  // `position: fixed` is relative to the viewport, not the translated panel.
  return typeof document !== "undefined" ? createPortal(content, document.body) : null;
}
