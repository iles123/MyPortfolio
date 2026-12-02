"use client";

import { motion, useReducedMotion } from "framer-motion";

export type SitemapGroup = { group: string; pages: string[] };

export default function SitemapDiagram({ groups }: { groups: SitemapGroup[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mb-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="eyebrow">Information architecture</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          Sitemap · simplified
        </span>
      </div>

      <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group, gi) => (
          <motion.div
            key={group.group}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="size-2 rounded-full border border-accent bg-accent/20" />
              <span className="text-sm font-medium">{group.group}</span>
            </div>
            <ul className="space-y-0 border-l border-line pl-4">
              {group.pages.map((page) => (
                <li key={page} className="relative py-2 text-sm text-muted">
                  <span className="absolute -left-[21px] top-1/2 h-px w-3 bg-line" />
                  {page}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <p className="relative mt-6 max-w-2xl text-[11px] leading-relaxed text-faint">
        A high-level map. Detailed flows, permissions, and internal routing are abstracted.
      </p>
    </div>
  );
}
