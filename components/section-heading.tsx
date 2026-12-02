import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "left" | "between";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "between",
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          {index ? <span className="font-mono text-xs text-faint">{index}</span> : null}
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-px flex-1 bg-line" />
        </div>
      </Reveal>
      <div
        className={cn(
          "mt-6 flex flex-col gap-6",
          align === "between" && "md:flex-row md:items-end md:justify-between",
        )}
      >
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl font-display text-4xl leading-[1.02] text-balance sm:text-5xl md:text-6xl">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">{description}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
