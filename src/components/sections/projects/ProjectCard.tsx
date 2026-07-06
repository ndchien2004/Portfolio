"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { useIsTouch, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** Returns the live-site URL for a project, if one is set in its links. */
function liveUrl(project: Project) {
  return project.links?.find((l) => l.label === "Visit site")?.href;
}

/**
 * Card cover. If the project has a real screenshot it renders that — a live,
 * Vercel-style preview of the deployed homepage — inside a browser-chrome frame.
 * Otherwise it falls back to the abstract, on-brand motif.
 */
function ProjectCover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden bg-gradient-to-br", project.accent)}>
        {/* Browser chrome bar */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 border-b border-white/10 bg-black/40 px-3 py-2 backdrop-blur-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/70">
            {liveUrl(project)?.replace(/^https?:\/\//, "")}
          </span>
        </div>
        <Image
          src={project.image}
          alt={`${project.title} — live homepage preview`}
          fill
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-gradient-to-br", project.accent)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      {/* faux UI motif */}
      <div className="absolute inset-x-6 bottom-6 top-8 rounded-xl border border-white/20 bg-black/10 backdrop-blur-[2px]">
        <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <div className="space-y-2 p-4">
          <div className="h-2 w-2/3 rounded-full bg-white/30" />
          <div className="h-2 w-1/2 rounded-full bg-white/20" />
          <div className="mt-4 flex gap-2">
            <div className="h-8 w-16 rounded-md bg-white/25" />
            <div className="h-8 w-10 rounded-md bg-white/15" />
          </div>
        </div>
      </div>
      <span className="absolute right-5 top-5 font-display text-5xl font-bold text-white/90 mix-blend-overlay">
        {project.title.charAt(0)}
      </span>
    </div>
  );
}

export function ProjectCard({
  project,
  large,
}: {
  project: Project;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const reduceMotion = usePrefersReducedMotion();
  const disabled = isTouch || reduceMotion;
  const live = liveUrl(project);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (disabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={disabled ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className={cn(
        "group relative block w-full overflow-hidden rounded-3xl border border-border bg-card text-left transition-colors duration-300 hover:border-accent/40 [transform-style:preserve-3d]",
        large ? "sm:grid sm:grid-cols-2 sm:items-stretch" : ""
      )}
    >
      {/* Stretched link — the whole card navigates to the case-study page. */}
      <Link
        href={`/work/${project.slug}`}
        aria-label={`Open case study: ${project.title}`}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
      />

      {/* Cover */}
      <div
        className={cn(
          "relative w-full overflow-hidden",
          large ? "aspect-[16/9] sm:aspect-auto sm:h-full sm:min-h-[20rem]" : "aspect-[16/9]"
        )}
      >
        <ProjectCover project={project} />
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label={`Visit ${project.title} live site (opens in a new tab)`}
          >
            Visit site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {/* Body */}
      <div className={cn("p-6", large && "sm:flex sm:flex-col sm:justify-center sm:p-8")}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {project.role}
          </span>
          <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold text-foreground sm:text-2xl">
          {project.title}
          <span className="ml-2 text-base font-normal text-muted-foreground">{project.subtitle}</span>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, large ? 6 : 4).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          Read case study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.div>
  );
}
