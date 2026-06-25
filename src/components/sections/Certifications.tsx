"use client";

import { achievements } from "@/lib/data";
import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function Certifications() {
  return (
    <div className="relative w-full">
      <div className="container">
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent/60" aria-hidden />
              05 / Achievements
            </span>
          </Reveal>
          <TextReveal
            as="h2"
            text="Certifications & milestones."
            className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
          />
        </div>

        <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <RevealItem key={a.title}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-accent/40">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background text-accent transition-colors group-hover:border-accent/40">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    {a.meta}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{a.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{a.detail}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
