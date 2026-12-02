"use client";

import { motion, useReducedMotion } from "framer-motion";

export type ArchLayer = { layer: string; nodes: string[] };

export default function ArchitectureDiagram({
  layers,
  note,
}: {
  layers: ArchLayer[];
  note?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative mb-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="eyebrow">System architecture</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          Abstracted · layer model
        </span>
      </div>

      <div className="relative space-y-3">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.layer}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="grid gap-3 rounded-xl border border-line/70 bg-base/50 p-4 sm:grid-cols-[150px_1fr] sm:items-center"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium">{layer.layer}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {layer.nodes.map((node) => (
                <span
                  key={node}
                  className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-muted transition hover:border-accent/50 hover:text-content"
                >
                  {node}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <p className="relative mt-6 max-w-2xl text-[11px] leading-relaxed text-faint">
        {note ??
          "Layer-level view only. Internal business logic, scoring, and partner integrations are intentionally omitted to protect proprietary detail."}
      </p>
    </div>
  );
}
