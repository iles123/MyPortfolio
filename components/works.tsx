"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, profile, projects } from "@/lib/projects";
import { cn } from "@/lib/cn";
import ProjectCard from "./project-card";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";

export default function Works() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((project) => project.category === active);
  }, [active]);

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="edge">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Products, systems &amp; <span className="font-display italic text-accent">stories</span>.
            </>
          }
          description="Eleven projects across fintech, commerce, real estate, gaming, mobility, media, education, and design systems — designed and, where in scope, engineered end to end."
        />

        <Reveal>
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              if (category !== "All" && count === 0) return null;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs transition",
                    active === category
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-line text-muted hover:border-line-strong hover:text-content",
                  )}
                >
                  {category}
                  <span className="ml-2 font-mono text-[10px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.3) }}
              >
                <ProjectCard project={project} priority={i < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            A fuller archive — experiments, client work, and works in progress — lives on GitHub.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition hover:bg-surface"
          >
            github.com/{profile.githubHandle}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
