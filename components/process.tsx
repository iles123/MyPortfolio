"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";

const finePointerQuery = "(pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const query = window.matchMedia(finePointerQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getFinePointer() {
  return window.matchMedia(finePointerQuery).matches;
}

function getFinePointerServer() {
  return false;
}

type Tone = "yellow" | "pink" | "blue" | "green" | "orange";

type Note = { text: string; tone: Tone; rotate: number };

type Phase = {
  title: string;
  caption: string;
  notes: Note[];
};

const phases: Phase[] = [
  {
    title: "Discover",
    caption: "Understand the problem",
    notes: [
      { text: "Talk to real users", tone: "yellow", rotate: -2 },
      { text: "Map the actual problem", tone: "blue", rotate: 1.5 },
      { text: "Business goals + limits", tone: "pink", rotate: -1 },
      { text: "Define success", tone: "green", rotate: 2 },
    ],
  },
  {
    title: "Define",
    caption: "Decide what matters",
    notes: [
      { text: "Scope the MVP", tone: "blue", rotate: -1.5 },
      { text: "User flows", tone: "orange", rotate: 2 },
      { text: "Edge cases first", tone: "yellow", rotate: 1 },
      { text: "Agree and sign off", tone: "pink", rotate: -2 },
    ],
  },
  {
    title: "Design",
    caption: "Make it legible",
    notes: [
      { text: "Wireframe the risky bits", tone: "pink", rotate: 2 },
      { text: "Design tokens", tone: "green", rotate: -1 },
      { text: "Motion = meaning", tone: "yellow", rotate: 1.5 },
      { text: "Prototype in code", tone: "blue", rotate: -2 },
    ],
  },
  {
    title: "Build",
    caption: "Make it real",
    notes: [
      { text: "Typed API contract", tone: "green", rotate: -2 },
      { text: "Ship in slices", tone: "blue", rotate: 1 },
      { text: "States, not screens", tone: "orange", rotate: -1.5 },
      { text: "Review + QA", tone: "yellow", rotate: 2 },
    ],
  },
  {
    title: "Ship",
    caption: "Learn in public",
    notes: [
      { text: "Launch and measure", tone: "orange", rotate: 1.5 },
      { text: "Iterate weekly", tone: "pink", rotate: -1 },
      { text: "Docs and handoff", tone: "green", rotate: 2 },
      { text: "Keep it fast", tone: "blue", rotate: -1.5 },
    ],
  },
];

const reasons = [
  {
    title: "One loop, not two handoffs",
    body: "Design and implementation sit in the same head, so decisions survive the build — because there isn't a handoff.",
  },
  {
    title: "Systems before screens",
    body: "Flows, states, tokens, and architecture come first, so the interface scales past the first release.",
  },
  {
    title: "Built for real conditions",
    body: "Auth, latency, empty states, and edge cases are part of the work, not a later ticket.",
  },
];

export default function Process() {
  const boardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    getFinePointerServer,
  );

  return (
    <section id="process" className="relative py-16 md:py-24">
      <div className="edge">
        <SectionHeading
          index="01"
          eyebrow="How I work"
          title={
            <>
              From sticky note to <span className="font-display italic text-accent">shipped</span>.
            </>
          }
          description="A working software development lifecycle — research, definition, design, build, and launch — run as one continuous loop."
        />

        <div className="grid gap-5 lg:grid-cols-[1.6fr_0.4fr]">
          <div
            ref={boardRef}
            className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-6"
          >
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />

            <div className="relative mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                Product sprint / board 01
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                <MousePointer2 className="size-3" />
                {finePointer ? "drag a note" : "a working board"}
              </span>
            </div>

            <div className="relative grid grid-cols-2 gap-3 md:grid-cols-5">
              {phases.map((phase, phaseIndex) => (
                <div key={phase.title} className="flex flex-col gap-2.5">
                  <div className="border-b border-line pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-faint">
                        {String(phaseIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">
                        {phase.title}
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] text-muted">{phase.caption}</p>
                  </div>

                  {phase.notes.map((note, noteIndex) => (
                    <motion.div
                      key={note.text}
                      drag={finePointer && !reduce}
                      dragConstraints={boardRef}
                      dragElastic={0.12}
                      dragMomentum={false}
                      whileDrag={{ scale: 1.06, rotate: 0, zIndex: 40, cursor: "grabbing" }}
                      initial={reduce ? false : { opacity: 0, y: 14, rotate: note.rotate + 4 }}
                      whileInView={{ opacity: 1, y: 0, rotate: note.rotate }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.5,
                        delay: phaseIndex * 0.06 + noteIndex * 0.05,
                      }}
                      className={cn(
                        "sticky-note cursor-grab select-none",
                        `note-${note.tone}`,
                      )}
                    >
                      {note.text}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Discover → Define → Design → Build → Ship
              </span>
              <span className="text-[11px] text-muted">
                Every phase leaves an artefact, not a vibe.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Reveal>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="eyebrow mb-5">Why work with me</p>
                <div className="space-y-5">
                  {reasons.map((reason, index) => (
                    <div key={reason.title} className="flex gap-3">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line font-mono text-[10px] text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-medium leading-snug">{reason.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{reason.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-2xl bg-accent p-5 text-accent-ink">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
                <p className="relative font-mono text-[9px] uppercase tracking-[0.2em] opacity-70">
                  Working together
                </p>
                <p className="relative mt-3 font-display text-3xl leading-[1.02]">
                  Design + engineering, one loop.
                </p>
                <Link
                  href="#contact"
                  className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-accent-ink px-4 py-2.5 text-xs font-medium text-accent transition hover:opacity-90"
                >
                  Start a project
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-faint">
                Figma · FigJam · Next.js · React · Python · FastAPI · SQL
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
