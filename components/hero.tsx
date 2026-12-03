"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { profile } from "@/lib/projects";
import Marquee from "./marquee";

const stats = [
  { value: "11", label: "selected projects" },
  { value: "05", label: "core disciplines" },
  { value: "’26", label: "available for work" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-32 sm:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-60 mask-fade-b" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="edge relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            <span className="eyebrow">{profile.availability}</span>
          </div>
          <span className="eyebrow hidden sm:block">{profile.location}</span>
        </motion.div>

        <motion.div style={reduce ? undefined : { y: nameY, opacity: fade }} className="mt-12 sm:mt-16">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
          >
            Oladejo Emmanuel
          </motion.p>

          <h1 className="mt-2 font-display text-[clamp(3.6rem,13.5vw,12.5rem)] leading-[0.82] tracking-[-0.04em]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                Tamilore
              </motion.span>
            </span>
            <span className="mt-1 flex items-baseline gap-4">
              <motion.span
                className="font-display italic text-accent"
                initial={reduce ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                designs
              </motion.span>
              <motion.span
                className="hidden text-[0.42em] font-sans not-italic text-muted sm:block"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
              >
                &amp; builds
              </motion.span>
            </span>
          </h1>
        </motion.div>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1.05fr_0.95fr] md:items-end">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="flex flex-wrap items-center gap-3 md:justify-end"
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition hover:opacity-90"
            >
              View selected work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </Link>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition hover:bg-surface"
            >
              Start a project
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-muted transition hover:border-line-strong hover:text-content"
            >
              <FileText className="size-4" />
              View CV
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 mt-16">
        <div className="edge flex items-end justify-between gap-6 pb-8">
          <dl className="flex flex-wrap gap-x-10 gap-y-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 + i * 0.1 }}
              >
                <dt className="font-display text-3xl leading-none sm:text-4xl">{stat.value}</dt>
                <dd className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dd>
              </motion.div>
            ))}
          </dl>

          <div className="hidden items-center gap-3 text-muted md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
            <span className="grid size-9 place-items-center rounded-full border border-line">
              <ArrowDown className="size-3.5 animate-bounce" />
            </span>
          </div>
        </div>

        <div className="border-y border-line py-4">
          <Marquee
            slow
            items={[
              <span key="a" className="font-display text-2xl italic sm:text-3xl">
                Design engineering
              </span>,
              <span key="b" className="font-display text-2xl italic sm:text-3xl">
                Full-stack engineering
              </span>,
              <span key="c" className="font-display text-2xl italic sm:text-3xl">
                Brand &amp; motion
              </span>,
              <span key="d" className="font-display text-2xl italic sm:text-3xl">
                Realtime &amp; 3D
              </span>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}
