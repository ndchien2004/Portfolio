"use client";

import { GraduationCap, Briefcase } from "lucide-react";
import { timeline, type TimelineItem } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { Badge } from "@/components/ui/Badge";
import { useIsDeckEnabled } from "@/lib/hooks";

function KindIcon({ kind }: { kind: TimelineItem["kind"] }) {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-accent">
      {kind === "education" ? <GraduationCap className="h-4 w-4" /> : <Briefcase className="h-4 w-4" />}
    </span>
  );
}

function TimelineCard({ item, compact }: { item: TimelineItem; compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm transition-colors hover:border-accent/40">
      <div className="flex items-center gap-2">
        <KindIcon kind={item.kind} />
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {item.period}
        </span>
      </div>
      <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-foreground">
        {item.title}
      </h3>
      <p className="text-xs text-accent">{item.org}</p>
      <p className={`mt-2 text-xs leading-relaxed text-muted-foreground ${compact ? "line-clamp-3" : ""}`}>
        {item.summary}
      </p>
      {item.tech && item.tech.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tech.slice(0, 4).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------- Horizontal (desktop) -------------------------- */

function HorizontalTimeline() {
  return (
    <div className="flex h-full items-stretch pl-[6vw] pr-[10vw]">
      {/* Intro */}
      <div className="flex w-[340px] shrink-0 flex-col justify-center pr-10">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-6 bg-accent/60" aria-hidden />
          03 / Journey
        </span>
        <TextReveal
          as="h2"
          text="From gifted maths to shipping software."
          className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
        />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          The projects and milestones that built my engineering foundation — scroll right to walk
          the timeline.
        </p>
      </div>

      {/* Nodes */}
      {timeline.map((item, i) => {
        const top = i % 2 === 0;
        return (
          <div key={item.title} className="grid h-full w-[300px] shrink-0 grid-rows-[1fr_2.75rem_1fr]">
            <div className="flex items-end justify-center px-2.5 pb-2">
              {top && (
                <Reveal y={26} className="w-full">
                  <TimelineCard item={item} compact />
                  <span className="mx-auto block h-5 w-px bg-border" aria-hidden />
                </Reveal>
              )}
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" aria-hidden />
              <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
            </div>

            <div className="flex items-start justify-center px-2.5 pt-2">
              {!top && (
                <Reveal y={26} className="w-full">
                  <span className="mx-auto block h-5 w-px bg-border" aria-hidden />
                  <TimelineCard item={item} compact />
                </Reveal>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------- Vertical (fallback) -------------------------- */

function VerticalTimeline() {
  return (
    <div className="container relative">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-6 bg-accent/60" aria-hidden />
          03 / Journey
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground">
          From gifted maths to shipping software.
        </h2>
      </div>

      <ol className="relative mt-10 space-y-6 pl-8">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border" aria-hidden />
        {timeline.map((item) => (
          <li key={item.title} className="relative">
            <span
              className="absolute -left-[29px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background"
              aria-hidden
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <Reveal y={20}>
              <TimelineCard item={item} />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  const deck = useIsDeckEnabled();
  return deck ? <HorizontalTimeline /> : <VerticalTimeline />;
}
