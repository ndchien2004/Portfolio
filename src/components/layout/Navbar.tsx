"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { scrollToHash } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { useScrolled } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const scrolled = useScrolled(40);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(href);
  };

  // Lock background scroll (and pause Lenis) while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop while it is open.
  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 mt-[env(safe-area-inset-top)] transition-all duration-500 ease-smooth",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="container">
          <nav
            className={cn(
              "relative flex items-center justify-between rounded-full py-2 pl-2 pr-2 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 ease-smooth",
              scrolled
                ? "bg-card/50 ring-1 ring-inset ring-border/70 shadow-xl shadow-black/[0.07]"
                : "bg-card/20 ring-1 ring-inset ring-border/30 shadow-lg shadow-black/[0.03]"
            )}
          >
            {/* Glass sheen — a soft highlight along the top edge of the pill. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
            <Magnetic strength={0.25}>
              <a
                href="#"
                onClick={(e) => handleNav(e, "#main")}
                className="group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3"
                aria-label={`${profile.name} — home`}
              >
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-bold text-background transition-transform duration-300 group-hover:scale-105">
                  C
                  <span className="absolute -right-0 -top-0 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-card" />
                </span>
                <span className="font-display text-sm font-semibold tracking-tight">
                  {profile.shortName}
                </span>
              </a>
            </Magnetic>

            {/* Desktop links — sliding highlight pill follows the hovered item */}
            <ul
              className="hidden items-center gap-0.5 md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {navLinks.map((link) => (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    onMouseEnter={() => setHovered(link.href)}
                    className="relative z-10 block rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                  {hovered === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-muted"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Magnetic strength={0.4}>
                <a
                  href={profile.cvPath}
                  download
                  className="group inline-flex items-center gap-1.5 rounded-full bg-foreground py-2.5 pl-5 pr-4 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
                >
                  Resume
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            {/* Mobile toggle */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full text-foreground md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute inset-x-4 top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-border bg-card p-6"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-muted"
                    >
                      {link.label}
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={profile.cvPath}
                download
                className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-foreground px-4 py-3.5 font-medium text-background"
              >
                Download Resume
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
