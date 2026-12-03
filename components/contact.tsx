"use client";

import { Check, Copy, Github, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/lib/projects";
import { Reveal } from "./reveal";
import { RevealWords } from "./reveal";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: `github.com/${profile.githubHandle}`,
    href: profile.github,
    icon: Github,
  },
  {
    label: "Location",
    value: profile.location,
    href: null,
    icon: MapPin,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="edge">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 sm:p-10 md:p-16">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 size-80 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="eyebrow">Contact — {profile.availability}</span>
            </div>

            <h2 className="mt-8 max-w-4xl font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.03em]">
              <RevealWords text="Let's make something" />
              <br />
              <span className="italic text-accent">
                <RevealWords text="that moves." />
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted">
              Open to design engineering, brand, and full-stack work. Tell me what you are building,
              what is in the way, and what a good outcome looks like.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}?subject=Project%20enquiry`}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition hover:opacity-90"
              >
                <Mail className="size-4" />
                Start a conversation
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3.5 text-sm transition hover:bg-elevated"
              >
                {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                <span className="font-mono text-xs">{copied ? "Copied" : profile.email}</span>
              </button>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const content = (
                  <div className="flex h-full items-center gap-3 bg-base/80 p-5 transition hover:bg-elevated">
                    <span className="grid size-9 place-items-center rounded-full border border-line text-muted">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                        {channel.label}
                      </p>
                      <p className="mt-1 truncate text-sm">{channel.value}</p>
                    </div>
                  </div>
                );

                return channel.href ? (
                  <a key={channel.label} href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={channel.label}>{content}</div>
                );
              })}
            </div>

            <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="text-sm text-muted">
                Prefer async? Send a brief and I will reply within two working days.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href={profile.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-content"
                >
                  View CV
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
                <a
                  href={`mailto:${profile.email}?subject=Project%20brief`}
                  className="group inline-flex items-center gap-1.5 text-sm text-content"
                >
                  Send a brief
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
