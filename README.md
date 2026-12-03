# Tamilore — Portfolio

Portfolio for **Oladejo Emmanuel Tamilore** — design engineer working across product, brand, and full-stack delivery.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion. Light and dark themes are driven by semantic CSS tokens and a `data-theme` attribute.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config in `app/globals.css`)
- **Framer Motion** for reveal, parallax, and page motion
- **lucide-react** for icons

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Static export to `out/` (type-checks + prerenders) |
| `npm run start` | Not used with static export; preview `out/` with a static server |
| `npm run lint` | Run ESLint (flat config) |

## Structure

```
app/
  layout.tsx            # metadata, fonts, theme bootstrap, nav + footer
  page.tsx              # home
  work/[slug]/page.tsx  # case studies (static params from lib/projects)
  cv/page.tsx           # web CV (Download PDF links to public/cv/*.pdf)
  globals.css           # theme tokens, Tailwind theme, utilities
  sitemap.ts / robots.ts
components/             # nav, hero, process board, work grid, gallery, diagrams…
lib/
  projects.ts           # all content: profile, projects, design works
  cn.ts
public/
  media/                # kijoni, spade, spicy, keepsake, jeho, logos, social, posters
  icon.svg
```

## Editing content

Almost everything lives in `lib/projects.ts`:

- `profile` — name, links, bio, principles, capabilities, toolkit.
- `projects` — case studies. Each entry powers a card, a `/work/[slug]` page, its gallery, architecture/sitemap diagrams, and sitemap.xml. Jeho Starter is scoped as identity + UI/UX system only; Spade is UI/UX design + Next.js frontend; Kijoni is UI/UX design + React.js frontend.
- `designWorks` — the Design Lab gallery.
- `categories` — filter chips on the work grid.

Project accents are per-project hex values applied through the `--project-accent` CSS variable.

## Theming

- Default is **dark**; users can toggle **light** in the nav.
- The choice persists in `localStorage("theme")` and is applied before paint by an inline script in `app/layout.tsx` (no flash).
- Tokens live under `:root`, `[data-theme="dark"]`, and `[data-theme="light"]` in `app/globals.css`.
- Use semantic utilities (`bg-base`, `text-content`, `text-muted`, `border-line`, `bg-accent`, `text-accent-ink`) rather than raw colors.

## Process & toolkit

The homepage includes an SDLC board (`components/process.tsx`) with draggable sticky notes across Discover → Define → Design → Build → Ship, plus a “why work with me” panel. Notes are draggable on fine-pointer devices and remain static on touch to preserve scrolling.

Tool clusters live in `profile.toolkit` and render in the About section:

- **Design** — Figma, FigJam, design systems, systems thinking, prototyping
- **Engineering** — Next.js, React, TypeScript, Python, FastAPI
- **Data** — SQL databases, SQLite, Supabase, SQLAlchemy
- **Motion** — Framer Motion, React Three Fiber, video

Each UI/UX case study also shows **Figma**, **FigJam**, and **systems thinking** alongside its build stack. Jeho Starter is documented as logo + UI/UX system only.

## Motion & media

- The homepage process board is illustrative (CSS sticky notes + Framer Motion); it is not a video.
- Project media lives under `public/media/<project>/`; galleries use `next/image` with `unoptimized` so local SVG and PNG assets render without extra loader config.

## CV

`/cv` is the web CV page, linked from the footer and sitemap. The hero, contact, and footer **CV** links open the actual PDF at `public/cv/Emmanuel_Oladejo_Software_Engineer_CV.pdf`; the web CV's **Download PDF** button opens the same file.

To update the CV, replace that file (keep the filename) or change `profile.cv` in `lib/projects.ts`. The `/cv` page is generated from the portfolio data, so update `profile`/`projects` there if you want the web version to match a new PDF.

## Intellectual property

System architecture and sitemap diagrams are intentionally **abstracted** to layer level. Internal business logic, scoring, and partner integrations are omitted. Keep them that way when editing case studies.

## Deploy (Render static site)

The build uses `output: "export"` and writes the site to `out/`.

1. Push this folder to a Git repository.
2. Render Dashboard → **New +** → **Static Site**.
3. Connect the repo, select the production branch (usually `main`), and choose **Frankfurt** for the closest region to Lagos.
4. Build command: `npm ci && npm run build`
5. Publish directory: `out`
6. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` — the Render URL or custom domain, e.g. `https://tamilore-portfolio.onrender.com`
   - `NODE_VERSION` — `22`
7. Create the static site, then test `/`, `/cv/`, the CV PDF, a case study, `/sitemap.xml`, and `/robots.txt`.
8. Add a custom domain under **Settings → Custom Domains**, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

`NEXT_PUBLIC_SITE_URL` is baked in at build time, so changing it requires a new deploy.

### Vercel (alternative)

1. Import the repo at <https://vercel.com/new>.
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
3. Deploy; Vercel serves the static export automatically.

## Notes

- Site metadata currently falls back to `https://tamilore.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the real domain before launch.
- Dependencies are on Next.js 16.5.0; `npm audit` is clean.
- Google Fonts are loaded via `<link>` tags in `app/layout.tsx` to avoid build-time network fetches. This emits a single ESLint warning (`no-page-custom-font`) but is intentional.
