"use client";

import { ArrowUpRight, Download, Copy, Check } from "lucide-react";
import { useState } from "react";
import { contactChannels, profile } from "@/lib/data";
import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  return (
    <div className="relative flex w-full items-center">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[60vh] -translate-x-1/2 accent-glow" aria-hidden />

      <div className="container relative">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-b from-card/60 to-card/20 p-7 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-6 bg-accent/60" aria-hidden />
                06 / Contact
                <span className="h-px w-6 bg-accent/60" aria-hidden />
              </span>
            </Reveal>

            <TextReveal
              as="h2"
              text="Let's build something great together."
              className="mt-4 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-5xl"
            />

            <Reveal delay={0.1}>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                I'm actively looking for Frontend Developer roles and internships. If you think I'd
                be a good fit on your team, my inbox is open.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Magnetic strength={0.3}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
                  >
                    Get in touch
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
                <button
                  onClick={copyEmail}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/40 px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied!" : "Copy email"}
                </button>
                <Magnetic strength={0.3}>
                  <a
                    href={profile.cvPath}
                    download
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/40 px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Download className="h-4 w-4" />
                    Resume
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          {/* Channels */}
          <RevealGroup className="mx-auto mt-8 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-border bg-border/60 sm:grid-cols-2">
            {contactChannels.map((c) => {
              const isStatic = c.href === "#";
              const Wrapper = isStatic ? "div" : "a";
              return (
                <RevealItem key={c.label}>
                  <Wrapper
                    {...(!isStatic
                      ? {
                          href: c.href,
                          ...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {}),
                        }
                      : {})}
                    className="group flex h-full items-center gap-4 bg-background/60 px-5 py-5 transition-colors hover:bg-card"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-accent">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                        {c.label}
                      </span>
                      <span className="block truncate font-medium text-foreground">{c.value}</span>
                    </span>
                    {!isStatic && (
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
                    )}
                  </Wrapper>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </div>
  );
}
