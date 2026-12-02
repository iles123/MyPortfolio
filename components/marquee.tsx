import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  slow?: boolean;
  className?: string;
  separator?: ReactNode;
};

export default function Marquee({ items, slow, className, separator = "✦" }: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className={cn("relative flex overflow-hidden", className)} aria-hidden>
      <div className={cn("flex w-max shrink-0 items-center", slow ? "marquee-track-slow" : "marquee-track")}>
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap">{item}</span>
            <span className="mx-6 text-accent/70 sm:mx-9">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
