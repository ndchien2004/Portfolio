"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { about, profile, stats } from "@/lib/data";
import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function About() {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute right-0 top-0 h-[40vh] w-[40vh] accent-glow" aria-hidden />
      <div className="container relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Left — portrait */}
          <Reveal className="order-1">
            <div className="relative mx-auto w-full max-w-[300px] lg:max-w-[340px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
                <Image
                  src={profile.photo}
                  alt={`${profile.name}, Frontend Developer`}
                  fill
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <p className="font-display text-base font-semibold text-white">{profile.name}</p>
                    <p className="text-xs text-white/70">{profile.role}</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-3 -top-3 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-xl shadow-black/10 sm:block">
                <p className="font-display text-2xl font-bold text-accent">{stats[0].value}</p>
                <p className="text-[11px] text-muted-foreground">{stats[0].label}</p>
              </div>
            </div>
          </Reveal>

          {/* Right — story */}
          <div className="order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-6 bg-accent/60" aria-hidden />
                01 / About
              </span>
            </Reveal>
            <TextReveal
              as="h2"
              text={about.heading}
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
            />

            <RevealGroup className="mt-5 space-y-3">
              {about.paragraphs.slice(0, 2).map((p, i) => (
                <RevealItem key={i}>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {p}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>

            <RevealGroup className="mt-5 grid gap-3 sm:grid-cols-2">
              {about.strengths.map((s) => (
                <RevealItem key={s.title}>
                  <div className="group h-full rounded-2xl border border-border bg-card/40 p-4 transition-colors hover:border-accent/40">
                    <p className="font-display text-sm font-semibold text-foreground">{s.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1}>
              <p className="mt-5 flex items-start gap-2.5 text-sm italic text-foreground/80">
                <Quote className="h-4 w-4 shrink-0 translate-y-0.5 text-accent" />
                {about.philosophy}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
