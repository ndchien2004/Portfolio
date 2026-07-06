import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Target,
  Search,
  Palette,
  Network,
  GitBranch,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { projects } from "@/lib/data";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} — ${project.subtitle}`;
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, images: project.image ? [project.image] : undefined },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];
  const cs = project.caseStudy;
  const live = project.links?.find((l) => l.label === "Visit site")?.href;
  const liveHost = live?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const github = project.links?.find((l) => l.label === "GitHub")?.href;

  const sections = [
    { key: "problem", label: "The Problem", icon: Target, body: cs.problem },
    { key: "research", label: "Research", icon: Search, body: cs.research },
    { key: "design", label: "Design", icon: Palette, body: cs.design },
    { key: "architecture", label: "Architecture", icon: Network, body: cs.architecture },
    { key: "process", label: "Development Process", icon: GitBranch, body: cs.process },
    { key: "result", label: "Result & Impact", icon: TrendingUp, body: cs.result },
  ];

  return (
    <div className="relative min-h-dvh bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to work
          </Link>
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Home">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
              C
              <span className="absolute -right-0 -top-0 h-2 w-2 rounded-full bg-accent ring-2 ring-background" />
            </span>
          </Link>
        </div>
      </header>

      <main id="main">
        <article className="container py-10 sm:py-14">
          {/* Hero */}
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {project.role} · {project.year}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-2 font-display text-xl text-muted-foreground sm:text-2xl">
                {project.subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.summary}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap gap-3">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm transition-transform hover:scale-[1.03]"
                  >
                    Visit live site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          {/* Big browser-framed preview */}
          {project.image && (
            <Reveal delay={0.1}>
              <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/[0.08] sm:rounded-3xl">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
                  <span className="flex shrink-0 items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400/70" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                    <span className="h-3 w-3 rounded-full bg-green-400/70" />
                  </span>
                  {liveHost && (
                    <span className="min-w-0 flex-1 truncate rounded-md bg-background px-3 py-1 text-center font-mono text-xs text-muted-foreground">
                      {liveHost}
                    </span>
                  )}
                </div>
                {live ? (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/preview relative block aspect-[16/9] w-full overflow-hidden bg-muted"
                    aria-label={`Visit ${project.title} live site (opens in a new tab)`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} — live homepage preview`}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover/preview:scale-[1.02]"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover/preview:opacity-100">
                      Visit site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ) : (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} — live homepage preview`}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </div>
                )}
              </div>
            </Reveal>
          )}

          {/* Metrics */}
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-3 gap-3 sm:gap-4">
            {project.metrics.map((m) => (
              <Reveal key={m.label}>
                <div className="rounded-2xl border border-border bg-card p-4 text-center sm:p-6">
                  <p className="font-display text-2xl font-bold text-accent sm:text-3xl">{m.value}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground sm:text-sm">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Tags */}
          <div className="mx-auto mt-8 flex max-w-5xl flex-wrap gap-2">
            {project.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          {/* Narrative */}
          <div className="mx-auto mt-14 max-w-3xl space-y-12">
            {sections.map((s) => (
              <Reveal key={s.key} as="section">
                <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-accent">
                    <s.icon className="h-5 w-5" />
                  </span>
                  {s.label}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
                  {s.body}
                </p>
              </Reveal>
            ))}

            {/* Key technical decisions */}
            <Reveal as="section">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-accent">
                  <Lightbulb className="h-5 w-5" />
                </span>
                Key Technical Decisions
              </h2>
              <ul className="mt-5 space-y-3.5">
                {cs.decisions.map((d) => (
                  <li key={d} className="flex gap-3.5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Live-site CTA */}
          {live && (
            <div className="mx-auto mt-16 max-w-3xl">
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white sm:flex-row sm:items-center",
                  project.accent
                )}
              >
                <div className="relative z-10">
                  <p className="font-mono text-xs uppercase tracking-wider text-white/80">See it in action</p>
                  <p className="mt-1 font-display text-2xl font-bold">Open the live {project.title} site</p>
                </div>
                <span className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-black transition-transform group-hover:scale-[1.03]">
                  {liveHost}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
              </a>
            </div>
          )}

          {/* Next project */}
          <div className="mx-auto mt-16 max-w-3xl border-t border-border pt-8">
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl px-2 py-3 transition-colors hover:bg-muted/50"
            >
              <span>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Next project
                </span>
                <span className="mt-1 block font-display text-xl font-semibold text-foreground">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
