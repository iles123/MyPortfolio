"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { useRef } from "react";

export default function Reel() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [1.18, 1, 1.06]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const overlay = useTransform(scrollYProgress, [0.1, 0.4], [0.1, 0.55]);

  return (
    <section id="reel" className="relative py-16 md:py-24">
      <div className="edge">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full border border-line-strong">
              <Play className="size-3.5 fill-current" />
            </span>
            <span className="eyebrow">The reel — brand film</span>
          </div>
          <span className="eyebrow hidden sm:block">Xplor Project Solutions · 2025</span>
        </div>

        <div className="group relative overflow-hidden rounded-[1.5rem] border border-line sm:rounded-[2.5rem]">
          <div className="relative aspect-[16/10] sm:aspect-[16/9]">
            <motion.video
              ref={ref}
              style={reduce ? undefined : { scale, y }}
              className="absolute inset-0 size-full object-cover"
              src="/media/motion/reel.mp4"
              poster="/media/motion/reel-poster.png"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <motion.div
              style={reduce ? undefined : { opacity: overlay }}
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-transparent to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 text-white sm:p-10">
              <span className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur">
                Motion identity
              </span>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-2xl font-display text-4xl leading-[0.95] text-balance sm:text-6xl">
                  The work moves before it speaks.
                </h2>
                <p className="max-w-xs text-xs leading-relaxed text-white/70 sm:text-sm">
                  Type as image, contrast as pacing. A brand film built to make a practical
                  business feel cinematic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
