"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import { TextReveal } from "@/components/ui/TextReveal";
import { Reveal } from "@/components/ui/Reveal";
import { useIsTouch, usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

function SkillNode({ name, level, index }: { name: string; level: number; index: number }) {
  const reduceMotion = usePrefersReducedMotion();
  const isTouch = useIsTouch();
  // Hold the chips still on touch screens — the constant float drains battery
  // and adds noise where there's no hover to reward it.
  const still = reduceMotion || isTouch;
  // Size + opacity scale subtly with proficiency, like a constellation.
  const scale = 0.86 + (level / 100) * 0.3;

  return (
    <motion.span
      className="inline-flex select-none items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-accent/60 hover:text-foreground"
      style={{ fontSize: `${0.78 + (level / 100) * 0.16}rem` }}
      animate={
        still
          ? undefined
          : { y: [0, index % 2 === 0 ? -4 : 4, 0] }
      }
      transition={
        still
          ? undefined
          : { duration: 4 + (index % 4), repeat: Infinity, ease: "easeInOut", delay: index * 0.12 }
      }
      whileHover={{ scale: 1.06 }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: `hsl(24 95% ${48 + (level / 100) * 22}%)`, transform: `scale(${scale})` }}
        aria-hidden
      />
      {name}
    </motion.span>
  );
}

export function Skills() {
  return (
    <div className="relative w-full">
      {/* faint accent glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[40vh] w-[40vh] accent-glow" aria-hidden />

      <div className="container relative">
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent/60" aria-hidden />
              02 / Skills
            </span>
          </Reveal>
          <TextReveal
            as="h2"
            text="A toolbox that spans the full stack."
            className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl"
          />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.05}>
              <motion.div
                className={cn(
                  "group relative h-full overflow-hidden rounded-2xl border border-border bg-card/40 p-4 transition-colors duration-300 hover:border-accent/40"
                )}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                {/* hover gradient wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 opacity-0 transition-opacity duration-500 group-hover:from-accent/[0.06] group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/40">
                      <cat.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">{cat.title}</h3>
                      <p className="text-[11px] text-muted-foreground">{cat.blurb}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, idx) => (
                      <SkillNode key={s.name} name={s.name} level={s.level} index={idx} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
