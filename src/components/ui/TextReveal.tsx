"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  text: string;
  className?: string;
  /** Delay before the first word animates in. */
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "p" | "span";
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Splits text into words and reveals each from behind a clipping mask.
 * Pure CSS transforms — cheap and readable. The full string is exposed to
 * assistive tech via aria-label while the per-word spans are aria-hidden.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  as = "span",
}: TextRevealProps) {
  const words = text.split(" ");
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="mr-[0.25em] inline-block overflow-hidden align-bottom last:mr-0"
          aria-hidden
        >
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
