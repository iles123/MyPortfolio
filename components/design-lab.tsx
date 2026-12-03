"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { designWorks, projects, type DesignWork } from "@/lib/projects";
import { cn } from "@/lib/cn";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import ArchitectureDiagram from "./architecture-diagram";
import SitemapDiagram from "./sitemap-diagram";

const spanClass: Record<DesignWork["span"], string> = {
  wide: "aspect-[4/3]",
  tall: "aspect-[3/4]",
  normal: "aspect-square",
};

const spade = projects.find((p) => p.slug === "spade-core-banking");

export default function DesignLab() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback((direction: number) => {
    setSelected((current) => {
      if (current === null) return current;
      return (current + direction + designWorks.length) % designWorks.length;
    });
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, close, step]);

  const active = selected === null ? null : designWorks[selected];

  return (
    <section id="design" className="relative py-20 md:py-28">
      <div className="edge">
        <SectionHeading
          index="03"
          eyebrow="Design lab"
          title={
            <>
              Identity, interface &amp; the <span className="font-display italic text-accent">in-between</span>.
            </>
          }
          description="A selection of brand systems, product surfaces, posters, and identity studies — the visual thinking behind the products."
        />

        <Reveal>
          <div className="mb-14 grid gap-4 lg:grid-cols-2">
            {spade ? (
              <>
                <SitemapDiagram groups={spade.sitemap} />
                <ArchitectureDiagram layers={spade.architecture} />
              </>
            ) : null}
          </div>
        </Reveal>

        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {designWorks.map((work, index) => (
            <Reveal key={work.src + work.title} delay={(index % 3) * 0.05} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelected(index)}
                className="group relative block w-full overflow-hidden rounded-xl border border-line bg-surface text-left break-inside-avoid"
              >
                <div className={cn("relative w-full", spanClass[work.span])}>
                  <Image
                    src={work.src}
                    alt={work.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-60 transition group-hover:opacity-90" />
                  <div className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <Maximize2 className="size-3.5" />
                  </div>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="text-sm font-medium leading-tight text-white">{work.title}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                      {work.discipline} · {work.year}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-md"
            onClick={close}
          >
            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{active.title}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                  {active.discipline} · {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>

            <div
              className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 pb-24"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative h-full w-full"
              >
                <Image
                  src={active.src}
                  alt={active.title}
                  fill
                  unoptimized
                  sizes="90vw"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous"
                className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition hover:bg-white/10"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next"
                className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition hover:bg-white/10"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2">
              {designWorks.map((work, index) => (
                <button
                  key={work.src + index}
                  type="button"
                  aria-label={`View ${work.title}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelected(index);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    index === selected ? "w-6 bg-accent" : "w-1.5 bg-white/30 hover:bg-white/60",
                  )}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
