import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/projects";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-20 md:py-28">
      <div className="edge">
        <SectionHeading
          index="04"
          eyebrow="About"
          title={
            <>
              Designer of systems. Engineer of <span className="font-display italic text-accent">feel</span>.
            </>
          }
          description="Software engineer by training, design engineer in practice. Based in Lagos, working wherever the product is."
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute -right-16 top-1/4 size-64 rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">{profile.location}</span>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Available
                    </span>
                  </div>

                  <div>
                    <p className="font-display text-[9rem] leading-[0.7] tracking-[-0.06em] text-content/90 sm:text-[11rem]">
                      OT
                    </p>
                    <div className="mt-6 border-t border-line pt-4">
                      <p className="text-sm font-medium leading-tight">{profile.name}</p>
                      <p className="mt-1 text-xs text-muted">{profile.roles.join(" · ")}</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4 text-sm transition hover:border-line-strong"
              >
                <span className="text-muted">github.com/{profile.githubHandle}</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <div>
            <div className="space-y-5">
              {profile.bio.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.06}>
                  <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 space-y-0">
              {profile.principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.05}>
                  <div className="group grid gap-3 border-t border-line py-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                    <span className="font-mono text-xs text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium tracking-tight transition group-hover:text-accent">
                        {principle.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <p className="eyebrow mb-4">Capabilities</p>
              <div className="flex flex-wrap gap-2">
                {profile.capabilities.map((capability) => (
                  <span
                    key={capability}
                    className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted transition hover:border-accent/50 hover:text-content"
                  >
                    {capability}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <p className="eyebrow mb-4">Toolkit</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {profile.toolkit.map((group) => (
                  <div key={group.group} className="rounded-xl border border-line bg-surface p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                      {group.group}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-line bg-base/60 px-2 py-1 text-[11px] text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
