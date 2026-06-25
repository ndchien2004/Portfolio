"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Mail, MapPin } from "lucide-react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { Typewriter } from "@/components/ui/Typewriter";
import { Magnetic } from "@/components/ui/Magnetic";
import { scrollToHash } from "@/components/providers/SmoothScroll";
import { profile, stats } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <div className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pb-8 pt-24">
      <HeroCanvas />

      <div className="container relative z-10">
        <div className="max-w-4xl">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <h1 className="font-display text-fluid-hero font-semibold leading-[0.95] tracking-[-0.03em]">
            <motion.span custom={1} variants={fadeUp} initial="hidden" animate="show" className="block text-foreground">
              Nguyen Duc
            </motion.span>
            <motion.span custom={2} variants={fadeUp} initial="hidden" animate="show" className="block text-gradient">
              Chien.
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 flex flex-wrap items-center gap-x-3 font-mono text-base text-muted-foreground sm:text-lg"
          >
            <span className="text-accent">&gt;</span>
            <Typewriter words={profile.roles} className="text-foreground" />
          </motion.p>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.3}>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#work");
                }}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
              >
                View my work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={profile.cvPath}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/40 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
          >
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
              <Github className="h-4 w-4" /> {profile.githubHandle}
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Stat strip */}
        <motion.dl
          custom={7}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border/60 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-background/60 px-5 py-3 backdrop-blur-sm">
              <dt className="font-display text-xl font-semibold text-foreground sm:text-2xl">{s.value}</dt>
              <dd className="mt-0.5 text-xs text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground sm:flex lg:hidden"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-accent"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </div>
  );
}
