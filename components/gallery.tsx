"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/cn";

type Media = { src: string; alt: string; span?: "wide" | "tall" | "normal" };

const aspect: Record<NonNullable<Media["span"]>, string> = {
  wide: "md:col-span-2 aspect-[16/9]",
  tall: "aspect-[3/4]",
  normal: "aspect-[4/3]",
};

export default function Gallery({ items }: { items: Media[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback(
    (direction: number) => {
      setSelected((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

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

  const active = selected === null ? null : items[selected];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <button
            key={item.src + index}
            type="button"
            onClick={() => setSelected(index)}
            className={cn(
              "group relative overflow-hidden rounded-xl border border-line bg-surface",
              aspect[item.span ?? "normal"],
            )}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 backdrop-blur">
              {item.alt}
            </span>
          </button>
        ))}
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
            <div className="flex items-center justify-between p-5">
              <p className="max-w-md truncate text-sm text-white/80">{active.alt}</p>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>

            <div
              className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 pb-10"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative h-full w-full"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  unoptimized
                  sizes="90vw"
                  className="object-contain"
                />
              </motion.div>

              {items.length > 1 ? (
                <>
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
                </>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
