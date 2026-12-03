"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/projects";
import { cn } from "@/lib/cn";
import ThemeToggle from "./theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Design", href: "/#design" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 print:hidden">
        <div
          className={cn(
            "edge flex items-center justify-between py-4 transition-all duration-500",
            scrolled && "backdrop-blur-xl",
          )}
        >
          <div
            className={cn(
              "absolute inset-0 -z-10 border-b border-transparent transition-all duration-500",
              scrolled && "border-line bg-base/70",
            )}
          />
          <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-9 place-items-center rounded-full border border-line-strong font-mono text-[11px] tracking-widest">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              {profile.shortName}
              <span className="text-muted"> / portfolio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-muted transition hover:bg-surface hover:text-content"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-ink transition hover:opacity-90 sm:flex"
            >
              Let&apos;s talk <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-full border border-line bg-surface/60 md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-base/95 backdrop-blur-xl md:hidden print:hidden"
          >
            <div className="flex h-full flex-col justify-center gap-2 px-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-5 font-display text-5xl text-content"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={`mailto:${profile.email}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted"
              >
                {profile.email}
              </motion.a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
