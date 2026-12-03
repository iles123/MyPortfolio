import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/lib/projects";
import CvActions from "@/components/cv-actions";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae for ${profile.name} — design engineer and software engineer.`,
};

export default function CvPage() {
  return (
    <div className="bg-base text-content print:bg-white print:text-black">
      <div className="edge py-16 sm:py-20 print:py-0">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="group mb-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition hover:text-content print:hidden"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back to portfolio
          </Link>

          <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8 print:border-neutral-300">
            <div>
              <p className="eyebrow print:text-neutral-600">Curriculum vitae</p>
              <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl print:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-sm text-muted print:text-neutral-700">
                {profile.roles.join(" · ")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted print:text-neutral-700">
                <span>{profile.email}</span>
                <span className="print:hidden">·</span>
                <span>github.com/{profile.githubHandle}</span>
                <span className="print:hidden">·</span>
                <span>{profile.location}</span>
              </div>
            </div>
            <CvActions email={profile.email} cvFile={profile.cv} />
          </header>

          <section className="border-b border-line py-8 print:border-neutral-300 print:py-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint print:text-neutral-500">
              Profile
            </h2>
            <div className="mt-4 space-y-3">
              {profile.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-pretty text-sm leading-relaxed text-muted print:text-[12px] print:leading-relaxed print:text-neutral-800"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className="border-b border-line py-8 print:border-neutral-300 print:py-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint print:text-neutral-500">
              Toolkit
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {profile.toolkit.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-line bg-surface p-4 print:border-neutral-300 print:bg-white"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint print:text-neutral-500">
                    {group.group}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted print:text-neutral-800">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-b border-line py-8 print:border-neutral-300 print:py-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint print:text-neutral-500">
              Selected work
            </h2>
            <div className="mt-5 space-y-5">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="grid gap-2 break-inside-avoid sm:grid-cols-[130px_1fr] sm:gap-6 print:grid-cols-[120px_1fr]"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint print:text-neutral-500">
                    {project.year} · {project.category}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight print:text-[12px]">
                      {project.title} — <span className="font-normal">{project.subtitle}</span>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted print:text-[11px] print:text-neutral-800">
                      {project.summary}
                    </p>
                    <p className="mt-1.5 text-[11px] text-faint print:text-[10px] print:text-neutral-500">
                      {project.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border-b border-line py-8 print:border-neutral-300 print:py-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint print:text-neutral-500">
              Capabilities
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted print:text-[12px] print:text-neutral-800">
              {profile.capabilities.join(" · ")}
            </p>
          </section>

          <section className="py-8 print:py-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint print:text-neutral-500">
              Contact
            </h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm print:text-[12px]">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 text-muted transition hover:text-content print:text-neutral-800"
              >
                {profile.email}
                <ArrowUpRight className="size-3.5 print:hidden" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-muted transition hover:text-content print:text-neutral-800"
              >
                github.com/{profile.githubHandle}
                <ArrowUpRight className="size-3.5 print:hidden" />
              </a>
              <span className="text-muted print:text-neutral-800">{profile.location}</span>
            </div>
            <p className="mt-6 text-xs text-faint print:hidden">
              Tip: use “Save as PDF” in the print dialog to download this CV.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
