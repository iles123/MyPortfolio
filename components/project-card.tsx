import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/cn";

function AbstractCover({ project }: { project: Project }) {
  return (
    <div
      className="relative size-full overflow-hidden"
      style={
        {
          background: `radial-gradient(130% 120% at 82% 0%, ${project.accent}2e, transparent 58%), var(--surface)`,
          "--project-accent": project.accent,
        } as CSSProperties
      }
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -right-16 -top-16 size-64 rounded-full border border-white/10" />
      <div className="absolute -right-6 top-6 size-40 rounded-full border border-white/10" />
      <span className="absolute right-6 top-5 font-mono text-xs tracking-[0.2em] text-content/50">
        {project.index}
      </span>
      <div className="absolute inset-x-6 bottom-6">
        <p className="font-display text-4xl leading-none text-content sm:text-5xl">{project.title}</p>
        <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">{project.subtitle}</p>
      </div>
      <div
        className="absolute left-6 top-6 h-2 w-2 rounded-full"
        style={{ backgroundColor: project.accent }}
      />
    </div>
  );
}

export default function ProjectCard({
  project,
  priority,
  className,
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn("group block", className)}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={`${project.title} — ${project.subtitle}`}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]">
            <AbstractCover project={project} />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

        <div className="absolute right-4 top-4 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-ink">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/20 bg-black/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
            {project.category}
          </span>
          {project.featured ? (
            <span className="rounded-full border border-white/20 bg-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
              Featured
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium tracking-tight transition group-hover:text-project">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
