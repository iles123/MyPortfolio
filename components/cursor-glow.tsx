"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 25, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 25, mass: 0.6 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function move(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
    }

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-0 hidden size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[90px] md:block print:hidden"
    >
      <div className="size-full rounded-full bg-accent/20" />
    </motion.div>
  );
}
