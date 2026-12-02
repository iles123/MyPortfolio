import type { Metadata, Viewport } from "next";
import "./globals.css";
import CursorGlow from "@/components/cursor-glow";
import ScrollProgress from "@/components/scroll-progress";
import SiteNav from "@/components/site-nav";
import Footer from "@/components/footer";
import { profile } from "@/lib/projects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tamilore.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.shortName} — Product Designer & Full-Stack Engineer`,
    template: `%s — ${profile.shortName}`,
  },
  description: profile.tagline,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "product designer",
    "full-stack engineer",
    "Lagos",
    "Next.js",
    "React",
    "FastAPI",
    "UI/UX",
    "brand identity",
    "motion design",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: `${profile.shortName} — Portfolio`,
    title: `${profile.shortName} — Product Designer & Full-Stack Engineer`,
    description: profile.tagline,
    images: [{ url: "/media/motion/reel-poster.png", alt: `${profile.name} — portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} — Product Designer & Full-Stack Engineer`,
    description: profile.tagline,
    images: ["/media/motion/reel-poster.png"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#f2efe7" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain">
        <div id="top" />
        <CursorGlow />
        <ScrollProgress />
        <SiteNav />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
