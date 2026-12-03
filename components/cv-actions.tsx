import { Download, Mail } from "lucide-react";

export default function CvActions({ email, cvFile }: { email: string; cvFile: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      <a
        href={cvFile}
        download
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition hover:opacity-90"
      >
        <Download className="size-4" />
        Download PDF
      </a>
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm transition hover:bg-surface"
      >
        <Mail className="size-4" />
        Email
      </a>
    </div>
  );
}
