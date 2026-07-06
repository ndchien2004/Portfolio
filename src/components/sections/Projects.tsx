import { projects } from "@/lib/data";
import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./projects/ProjectCard";

export function Projects() {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[45vh] w-[45vh] accent-glow" aria-hidden />

      <div className="container relative">
        <div className="grid items-center gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
          {/* Intro */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-6 bg-accent/60" aria-hidden />
                04 / Selected Work
              </span>
            </Reveal>
            <TextReveal
              as="h2"
              text="Projects built end-to-end."
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Each one opens into a full case study — the problem, the architecture, and the
                decisions behind it.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 font-mono text-sm text-muted-foreground">
                {String(projects.length).padStart(2, "0")} projects · click to open
              </p>
            </Reveal>
          </div>

          {/* Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
