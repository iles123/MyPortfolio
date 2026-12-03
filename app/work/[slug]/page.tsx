import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import { getAdjacent, getProject, profile, projects } from "@/lib/projects";
import ArchitectureDiagram from "@/components/architecture-diagram";
import SitemapDiagram from "@/components/sitemap-diagram";
import Gallery from "@/components/gallery";
import { Reveal } from "@/components/reveal";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Work not found" };

  const image = project.cover ?? "/media/motion/reel-poster.png";

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [{ url: image, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [image],
    },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const { prev, next } = getAdjacent(slug);
  const style = { "--project-accent": project.accent } as CSSProperties;

  return (
    <article style={style} className="pt-28 sm:pt-32">
      <div className="edge">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition hover:text-content"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          <span>{project.index}</span>
          <span className="h-px w-6 bg-line" />
          <span>{project.category}</span>
          <span className="h-px w-6 bg-line" />
          <span>{project.year}</span>
          {project.featured ? (
            <span className="rounded-full border border-project-soft px-2.5 py-1 text-project">
              Featured
            </span>
          ) : null}
        </div>

        <h1 className="mt-5 font-display text-[clamp(3.4rem,11vw,9.5rem)] leading-[0.86] tracking-[-0.04em]">
          {project.title}
        </h1>
        <p className="mt-2 font-display text-2xl italic text-project sm:text-3xl">
          {project.subtitle}
        </p>

        <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-10 grid gap-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="eyebrow mb-3">Role</p>
            <p className="text-sm leading-relaxed text-muted">{project.role}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">Tools &amp; stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.category !== "Brand & Motion" ? (
              <div className="mt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                  UI/UX tools
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Figma", "FigJam", "System Architecture and Thinking"].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div>
            <p className="eyebrow mb-3">Links</p>
            <div className="flex flex-col gap-2">
              {project.links.length > 0 ? (
                project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-content"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))
              ) : (
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `${project.title} walkthrough`,
                  )}`}
                  className="group inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-content"
                >
                  Request a walkthrough
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="edge mt-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface">
          {project.slug === "xplor-motion" ? (
            <video
              src="/media/motion/reel.mp4"
              poster="/media/motion/reel-poster.png"
              className="absolute inset-0 size-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : project.cover ? (
            <Image
              src={project.cover}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              unoptimized
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(120% 130% at 78% 0%, ${project.accent}30, transparent 55%), var(--surface)`,
              }}
            >
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[18vw] leading-none tracking-[-0.05em] text-content/10">
                  {project.title}
                </span>
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-6 sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                {project.category} · {project.year}
              </p>
              <p className="mt-1 font-display text-3xl text-white sm:text-4xl">{project.title}</p>
            </div>
            <div className="flex gap-6">
              {project.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label} className="text-right">
                  <p className="font-display text-2xl text-white">{metric.value}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/50">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="edge grid gap-4 border-b border-line py-10 sm:grid-cols-3">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <p className="font-display text-4xl text-project">{metric.value}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      <section className="edge py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">The project</p>
              <h2 className="font-display text-4xl leading-[1.02] sm:text-5xl">
                What it is, and why it works.
              </h2>
              <div className="mt-8 space-y-3">
                {project.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-project-soft text-project">
                      <Check className="size-3" />
                    </span>
                    {highlight}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            {project.body.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.04}>
                <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {project.media.length > 0 ? (
        <section className="edge border-t border-line py-16 md:py-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Selected frames</p>
              <h2 className="font-display text-4xl sm:text-5xl">The work, close up.</h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              {project.media.length} assets
            </span>
          </div>
          <Gallery items={project.media} />
        </section>
      ) : null}

      <section className="edge border-t border-line py-16 md:py-24">
        <div className="mb-10">
          <p className="eyebrow mb-3">Under the hood</p>
          <h2 className="max-w-3xl font-display text-4xl leading-[1.02] sm:text-5xl">
            Systems mapped, not exposed.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            A layer-level view of how the product is put together. Business logic and partner
            integrations are deliberately abstracted.
          </p>
        </div>

        <ArchitectureDiagram layers={project.architecture} note={project.notes[1]?.body} />

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="eyebrow mb-6">Data flow</p>
            <ol className="space-y-5">
              {project.dataflow.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line font-mono text-[10px] text-faint">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <SitemapDiagram groups={project.sitemap} />
        </div>
      </section>

      {project.notes.length > 0 ? (
        <section className="edge border-t border-line py-16 md:py-24">
          <div className="mb-10">
            <p className="eyebrow mb-3">Field notes</p>
            <h2 className="font-display text-4xl sm:text-5xl">What the work taught me.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {project.notes.map((note, index) => (
              <Reveal key={note.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  <span className="font-mono text-xs text-project">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-medium tracking-tight">{note.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{note.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <nav className="edge border-t border-line py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-line-strong"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                ← Previous
              </p>
              <p className="mt-2 font-display text-3xl transition group-hover:text-project">
                {prev.title}
              </p>
              <p className="mt-1 text-sm text-muted">{prev.subtitle}</p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group rounded-2xl border border-line bg-surface p-6 text-right transition hover:border-line-strong"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                Next →
              </p>
              <p className="mt-2 font-display text-3xl transition group-hover:text-project">
                {next.title}
              </p>
              <p className="mt-1 text-sm text-muted">{next.subtitle}</p>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </article>
  );
}
