import Link from "next/link";
import { ArrowUp, Github, Mail } from "lucide-react";
import { profile } from "@/lib/projects";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Design", href: "/#design" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "CV", href: profile.cv, external: true },
  { label: "Web CV", href: profile.cvPage },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line print:hidden">
      <div className="edge py-10">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full border border-line-strong font-mono text-[11px] tracking-widest">
                  {profile.initials}
                </span>
                <span className="text-sm font-medium">
                  {profile.shortName}
                  <span className="text-muted"> / portfolio</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Design engineering and full-stack development from {profile.location}.
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="text-sm text-muted transition hover:text-content"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-content"
              >
                <Github className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-content"
              >
                <Mail className="size-4" />
              </a>
              <a
                href="#top"
                aria-label="Back to top"
                className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-content"
              >
                <ArrowUp className="size-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              © 2026 {profile.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              Designed &amp; built with Next.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
