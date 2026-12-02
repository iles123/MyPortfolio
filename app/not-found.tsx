import Link from "next/link";

export default function NotFound() {
  return (
    <div className="edge flex min-h-[80svh] flex-col justify-center py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-3xl font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.04em]">
        This page went <span className="italic text-accent">elsewhere</span>.
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
        The link may have moved, or the work is still in progress. Head back to the portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  );
}
