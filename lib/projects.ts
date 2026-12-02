export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured?: boolean;
  accent: string;
  cover?: string;
  summary: string;
  body: string[];
  role: string;
  stack: string[];
  highlights: string[];
  metrics: { value: string; label: string }[];
  notes: { title: string; body: string }[];
  links: { label: string; href: string }[];
  media: { src: string; alt: string; span?: "wide" | "tall" | "normal" }[];
  architecture: { layer: string; nodes: string[] }[];
  dataflow: string[];
  sitemap: { group: string; pages: string[] }[];
};

export type DesignWork = {
  src: string;
  title: string;
  discipline: string;
  year: string;
  span: "wide" | "tall" | "normal";
  accent?: string;
};

export const profile = {
  name: "Oladejo Emmanuel Tamilore",
  shortName: "Tamilore",
  initials: "OT",
  roles: ["Product Designer", "Full-Stack Engineer", "Brand & Motion"],
  tagline:
    "I design and build digital products where the interface, the system, and the story move as one.",
  location: "Lagos, Nigeria",
  availability: "Open to select work — 2026",
  email: "dejotammy@gmail.com",
  github: "https://github.com/iles123",
  githubHandle: "iles123",
  bio: [
    "I am a product designer and full-stack engineer working across fintech, commerce, gaming, and real estate. My practice sits between the screen and the server: interface systems that feel inevitable, and the architecture that keeps them honest at scale.",
    "I move from research and brand, through high-fidelity interface design and motion, into production code — React, Next.js, React Native, Python, FastAPI, realtime systems, and data. I care about the moment a product stops being a mockup and starts behaving.",
  ],
  principles: [
    {
      title: "Design the system, not the screen",
      body: "Every flow is a small architecture. I map the sitemap, the states, and the edges before a single pixel is polished.",
    },
    {
      title: "Motion is meaning",
      body: "Animation is used to explain change — hierarchy, cause, and consequence — never as decoration for its own sake.",
    },
    {
      title: "Build what you design",
      body: "Prototypes that survive contact with real data, real auth, and real latency. Design and engineering as one loop.",
    },
  ],
  capabilities: [
    "Product & UX strategy",
    "Interface systems & design tokens",
    "Brand identity & art direction",
    "Motion & interactive prototypes",
    "Next.js / React / TypeScript",
    "Python / FastAPI / SQL",
    "Realtime & 3D (WebGL, WebSockets)",
    "Design-to-code handoff",
  ],
};

export const categories = [
  "All",
  "Fintech",
  "Commerce",
  "Real Estate",
  "Gaming",
  "Mobility",
  "Media",
  "EdTech",
  "AgTech",
  "Brand & Motion",
  "Food",
];

export const projects: Project[] = [
  {
    slug: "spade-core-banking",
    index: "01",
    title: "Spade",
    subtitle: "A core banking control room",
    category: "Fintech",
    year: "2025",
    featured: true,
    accent: "#a78bfa",
    summary:
      "A next-generation core banking interface for accounts, transfers, ledgers, and operator oversight — designed to make money movement legible and auditable.",
    body: [
      "Spade is a banking operations product built around a simple idea: money should never move invisibly. Customers see clean balances and statements; operators see the same truth through ledgers, limits, and audit trails.",
      "I led the product design and interface system — from the brand mark and dark/light themes, through onboarding, transfers, and statement generation, into a Next.js front end wired to a Python banking service.",
      "The result is a calm, high-trust interface for a domain that is usually loud: dense data, careful permissions, and zero ambiguity about what happened and when.",
    ],
    role: "Product design, brand system, front-end engineering",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Python", "FastAPI", "SQL"],
    highlights: [
      "Role-aware dashboard for customers and operators",
      "Ledger-first transaction views with statement export",
      "Brand system spanning mobile-era marks and dark UI",
      "Permissioned actions and an auditable change trail",
    ],
    metrics: [
      { value: "2", label: "themes, one token system" },
      { value: "1", label: "source of ledger truth" },
      { value: "PDF", label: "statements on demand" },
    ],
    notes: [
      {
        title: "Trust is a layout problem",
        body: "Balances are the loudest thing on the screen, but confidence comes from the quiet parts: consistent currency formatting, visible timestamps, and a ledger that always reconciles.",
      },
      {
        title: "Abstracted for privacy",
        body: "The architecture shown here is a simplified, layer-level model. Internal scoring, settlement logic, and partner integrations are intentionally omitted.",
      },
    ],
    links: [{ label: "Brand case on GitHub", href: "https://github.com/iles123" }],
    media: [
      { src: "/media/spade/dark.png", alt: "Spade dark brand lockup", span: "wide" },
      { src: "/media/spade/light-1.png", alt: "Spade light theme exploration" },
      { src: "/media/spade/dark-2.png", alt: "Spade dark theme exploration" },
      { src: "/media/social/spade-01.png", alt: "Spade social campaign" },
      { src: "/media/social/spade-02.png", alt: "Spade social campaign" },
    ],
    architecture: [
      { layer: "Experience", nodes: ["Customer app", "Operator console", "Statement export"] },
      { layer: "Client logic", nodes: ["Session & role guard", "Typed API client", "Optimistic ledgers"] },
      { layer: "Services", nodes: ["Auth service", "Accounts", "Transfers", "Statements"] },
      { layer: "Data", nodes: ["Transactional DB", "Audit log", "Object storage"] },
    ],
    dataflow: [
      "A role-aware session is established once and scoped to the workspace.",
      "Transfers are validated, authorised, and written against a single ledger.",
      "Every mutation appends an audit record readable by operators.",
      "Statements are generated from the canonical ledger, never from cached balances.",
    ],
    sitemap: [
      { group: "Public", pages: ["Landing", "Sign in", "Create account"] },
      { group: "Customer", pages: ["Overview", "Accounts", "Transfers", "Statements", "Profile"] },
      { group: "Operator", pages: ["Control room", "Customers", "Ledger", "Audit", "Settings"] },
    ],
  },
  {
    slug: "kijoni-real-estate",
    index: "02",
    title: "Kijoni",
    subtitle: "Find your kind of home",
    category: "Real Estate",
    year: "2025",
    featured: true,
    accent: "#c8ff4d",
    cover: "/media/kijoni/01.png",
    summary:
      "A property marketplace and agent workspace that makes listing, discovery, and the decision to move feel considered rather than transactional.",
    body: [
      "Kijoni is a real estate platform built around the emotional weight of moving. The brand, the listing experience, and the agent tooling were designed together so that discovery feels curated and the handoff to an agent feels human.",
      "I worked across identity, UI, and the front end — building a responsive listing system, saved searches, agent dashboards, and an analytics layer, with a Python API and realtime updates for enquiries.",
      "The visual language borrows from editorial real-estate print: generous type, warm neutrals, and photography that leads. The interface stays out of the way of the home.",
    ],
    role: "Brand, product design, front-end engineering",
    stack: ["React", "Vite", "TypeScript", "MUI", "Framer Motion", "Python", "SignalR"],
    highlights: [
      "Editorial listing system with saved search and compare",
      "Agent workspace for enquiries, listings, and performance",
      "Realtime enquiry updates over SignalR",
      "Campaign-ready brand and social system",
    ],
    metrics: [
      { value: "3", label: "campaign directions" },
      { value: "Live", label: "enquiry updates" },
      { value: "1", label: "brand across web + social" },
    ],
    notes: [
      {
        title: "Photography is the product",
        body: "Listings are designed as spreads: image-first, quiet metadata, and one clear next step. The UI recedes so the space can be imagined.",
      },
      {
        title: "Agent and seeker share a spine",
        body: "Both sides read from the same listing model, so an edit by an agent is instantly and correctly reflected in discovery.",
      },
    ],
    links: [{ label: "Explore on GitHub", href: "https://github.com/iles123" }],
    media: [
      { src: "/media/kijoni/01.png", alt: "Kijoni property hero", span: "wide" },
      { src: "/media/kijoni/02.png", alt: "Kijoni listing detail", span: "tall" },
      { src: "/media/kijoni/03.png", alt: "Kijoni search experience", span: "tall" },
      { src: "/media/kijoni/04.png", alt: "Kijoni agent dashboard" },
      { src: "/media/kijoni/05.png", alt: "Kijoni mobile screens" },
      { src: "/media/social/kijoni-01.png", alt: "Kijoni social campaign" },
    ],
    architecture: [
      { layer: "Experience", nodes: ["Seeker web", "Agent workspace", "Social system"] },
      { layer: "Client logic", nodes: ["Search & filters", "Saved state", "Realtime channel"] },
      { layer: "Services", nodes: ["Listings", "Enquiries", "Agents", "Media"] },
      { layer: "Data", nodes: ["Relational DB", "Search index", "Media storage"] },
    ],
    dataflow: [
      "Agents publish listings into a shared property model.",
      "Seekers query and filter a search index, not the raw database.",
      "Enquiries open a realtime channel between seeker and agent.",
      "Media is served from object storage with responsive derivatives.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Buy", "Rent", "Listing", "Agents"] },
      { group: "Seeker", pages: ["Saved", "Compare", "Enquiries", "Profile"] },
      { group: "Agent", pages: ["Dashboard", "Listings", "Leads", "Analytics"] },
    ],
  },
  {
    slug: "boju-boju-arena",
    index: "03",
    title: "Boju-Boju",
    subtitle: "A 3D hide-and-seek arena",
    category: "Gaming",
    year: "2025",
    featured: true,
    accent: "#ff5a36",
    cover: "/media/posters/boju-poster.svg",
    summary:
      "A multiplayer 3D hide-and-seek prototype with realtime rooms, camouflage mechanics, peer voice, and a mobile-first tactical HUD.",
    body: [
      "Boju-Boju is a browser-based 3D arena where players hide, seek, and camouflage in timed rounds. It is an exercise in realtime systems and playful interaction design — the kind of product where latency, camera, and feedback are the experience.",
      "I designed the game HUD, lobby, and round flow, and built the front end with React Three Fiber, Rapier physics, and Zustand, plus a FastAPI WebSocket backend for room state and phase transitions.",
      "The interface targets landscape mobile first: a tactical HUD, drag-to-aim look pad, and clear phase timers, with peer voice over a WebRTC mesh.",
    ],
    role: "Product design, gameplay UX, front-end + realtime engineering",
    stack: ["React", "Three.js", "R3F", "Rapier", "Zustand", "FastAPI", "WebSockets", "WebRTC"],
    highlights: [
      "Lobby, matchmaking, and password-protected rooms",
      "Round phases: hiding → seeking → ended",
      "Camouflage, tagging, spectator camera, PWA shell",
      "Peer voice chat and synthesized SFX",
    ],
    metrics: [
      { value: "30s", label: "hide phase" },
      { value: "180s", label: "seek phase" },
      { value: "P2P", label: "voice mesh" },
    ],
    notes: [
      {
        title: "Designing for the ping",
        body: "In realtime games, the UI is a latency instrument. Phase timers, tag confirmation, and reconnection states are designed to be truthful even when the network is not.",
      },
      {
        title: "Mobile is the arena",
        body: "The HUD is built for thumbs in landscape: large targets, a look pad, and a rotate-device gate rather than a compromised portrait layout.",
      },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/iles123/Boju-Boju-hide-and-seek-arena",
      },
    ],
    media: [
      { src: "/media/posters/boju-poster.svg", alt: "Boju-Boju Arena poster", span: "wide" },
    ],
    architecture: [
      { layer: "Experience", nodes: ["3D arena", "Tactical HUD", "Lobby & rooms"] },
      { layer: "Client logic", nodes: ["Game state (Zustand)", "Physics (Rapier)", "Camera modes"] },
      { layer: "Realtime", nodes: ["Room WebSocket", "Presence", "WebRTC voice mesh"] },
      { layer: "Services", nodes: ["Auth", "Matchmaking", "Room manager"] },
      { layer: "Data", nodes: ["Sessions", "Room state", "Telemetry"] },
    ],
    dataflow: [
      "Players authenticate and join or create a room from the lobby.",
      "The room manager assigns teams and drives phase transitions.",
      "Client state syncs over a single room WebSocket at a fixed tick.",
      "Voice is negotiated peer-to-peer with a reconnection announcement.",
    ],
    sitemap: [
      { group: "Entry", pages: ["Landing", "Sign in", "Lobby"] },
      { group: "Play", pages: ["Quick match", "Create room", "Join by code", "Arena"] },
      { group: "Meta", pages: ["Settings", "Paint / loadout", "How to play"] },
    ],
  },
  {
    slug: "stitch-and-style",
    index: "04",
    title: "Stitch & Style",
    subtitle: "A made-to-measure marketplace",
    category: "Commerce",
    year: "2026",
    featured: true,
    accent: "#e2c9a6",
    summary:
      "A fashion marketplace where customers save a fit profile once and shop tailors and brands that build to those measurements.",
    body: [
      "Stitch & Style connects customers, tailors, and brands around fit. Instead of re-entering measurements for every order, a customer keeps one detailed profile that makers can build against.",
      "I designed and built the full product: role-based onboarding, measurement capture, media-rich listings, orders, and a subscription and boost model for sellers — a Next.js front end with a FastAPI backend and JWT auth.",
      "The commerce model is deliberately fair: sellers subscribe for tools and credits, and a modest fee applies only when something sells.",
    ],
    role: "Product design, full-stack engineering",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "FastAPI", "SQLAlchemy", "JWT"],
    highlights: [
      "Reusable 14-point fit profile",
      "Photo + video listings for tailors and brands",
      "Orders, status tracking, and seller credits",
      "Subscriptions, boosts, and a fair sale fee",
    ],
    metrics: [
      { value: "14", label: "measurement points" },
      { value: "4", label: "role-based workspaces" },
      { value: "8%", label: "only when it sells" },
    ],
    notes: [
      {
        title: "Media is the storefront",
        body: "For clothing, a still photo is not enough. Listings support up to six photos or videos, validated and stored through the API so the storefront works across devices.",
      },
      {
        title: "Next step: object storage",
        body: "Media currently travels as encoded data for the prototype. A production build would move uploads to object storage with signed URLs and image derivatives.",
      },
    ],
    links: [{ label: "View repository", href: "https://github.com/iles123/Fashion-idea" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Customer studio", "Tailor studio", "Brand studio", "Admin"] },
      { layer: "Client logic", nodes: ["Session hook", "Typed API client", "Media capture"] },
      { layer: "Services", nodes: ["Auth", "Measurements", "Products", "Orders", "Subscriptions"] },
      { layer: "Data", nodes: ["Relational DB", "Media payloads", "Reset tokens"] },
    ],
    dataflow: [
      "A customer registers and saves a measurement profile.",
      "Sellers publish products and activate a plan for boost credits.",
      "Customers place orders against a saved fit profile.",
      "Orders move through clear statuses visible to both sides.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Shop", "Sellers", "How it works"] },
      { group: "Customer", pages: ["Dashboard", "Measurements", "Orders"] },
      { group: "Seller", pages: ["Dashboard", "Products", "Plans & fees", "Clients"] },
      { group: "Admin", pages: ["Control room", "Email outbox"] },
    ],
  },
  {
    slug: "busco-ride",
    index: "05",
    title: "Busco",
    subtitle: "Ride-hailing and parcel logistics",
    category: "Mobility",
    year: "2025",
    accent: "#ffd84d",
    summary:
      "A mobility platform covering OTP-secured trips, seat bookings with QR tickets, parcel delivery, and live tracking.",
    body: [
      "Busco is a two-sided mobility product: drivers publish trips, riders book seats and receive QR tickets, and senders move parcels with live tracking and next-of-kin alerts.",
      "I worked across the rider and driver interfaces, the map experience, and the API contract, using MapLibre for mapping and a FastAPI backend with OTP auth, email/SMS hooks, and an admin oversight layer.",
      "The hard part is not the map — it is trust. OTP identity, ticket integrity, and clear escalation paths are designed into the flow from the start.",
    ],
    role: "Product design, front-end, API design",
    stack: ["Next.js", "React", "MapLibre GL", "QR", "FastAPI", "SQLAlchemy", "OTP"],
    highlights: [
      "OTP authentication over email and SMS",
      "Seat booking with verifiable QR tickets",
      "Parcel quotes, delivery, and live tracking",
      "Admin oversight and safety alerts",
    ],
    metrics: [
      { value: "QR", label: "signed tickets" },
      { value: "OTP", label: "two-factor entry" },
      { value: "Live", label: "parcel tracking" },
    ],
    notes: [
      {
        title: "Maps are a permission surface",
        body: "Location is only requested when it changes the outcome. The map explains proximity and ETA without turning the trip into surveillance.",
      },
      {
        title: "Safety is a flow",
        body: "Next-of-kin alerts and ticket verification are not settings — they are steps in the journey, timed to when they matter.",
      },
    ],
    links: [{ label: "Explore on GitHub", href: "https://github.com/iles123" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Rider app", "Driver app", "Admin"] },
      { layer: "Client logic", nodes: ["Map & geolocation", "Ticket wallet", "OTP flow"] },
      { layer: "Services", nodes: ["Auth / OTP", "Trips", "Bookings", "Parcels", "Alerts"] },
      { layer: "Integrations", nodes: ["Email", "SMS", "Maps"] },
      { layer: "Data", nodes: ["Relational DB", "Ticket records"] },
    ],
    dataflow: [
      "A rider verifies identity with a one-time code.",
      "Trips and seat inventory are published by drivers.",
      "A booking issues a signed QR ticket tied to the trip.",
      "Parcel events fan out to tracking and next-of-kin alerts.",
    ],
    sitemap: [
      { group: "Public", pages: ["Landing", "Sign in", "Book"] },
      { group: "Rider", pages: ["Search trips", "Ticket", "Parcels", "History"] },
      { group: "Driver", pages: ["Trips", "Seats", "Earnings"] },
      { group: "Admin", pages: ["Oversight", "Alerts", "Reports"] },
    ],
  },
  {
    slug: "flickx-africa",
    index: "06",
    title: "Flickx Africa",
    subtitle: "A home for African film",
    category: "Media",
    year: "2025",
    accent: "#ff3d3d",
    summary:
      "A streaming and learning platform for African film and creative talent — catalogue discovery, watchlists, and creator-led courses.",
    body: [
      "Flickx Africa is a media platform for African film and creative education. It brings catalogue discovery, watchlists, and creator-led learning into one identity.",
      "I designed the interface and built the front end with React, Vite, and Framer Motion, backed by a learning-management API — focusing on a cinematic browsing rhythm and a clear path from watching to learning.",
      "The brand leans into contrast and motion: deep reds, full-bleed stills, and transitions that feel like cuts rather than page loads.",
    ],
    role: "Product design, brand direction, front-end",
    stack: ["React", "Vite", "TypeScript", "Framer Motion", "React Router", "Python API"],
    highlights: [
      "Cinematic catalogue and watchlist flows",
      "Creator-led course and learning modules",
      "Brand system for film and education",
      "Motion-led browsing transitions",
    ],
    metrics: [
      { value: "2", label: "products in one identity" },
      { value: "Film", label: "first visual language" },
      { value: "Motion", label: "as transition" },
    ],
    notes: [
      {
        title: "Cut, don't load",
        body: "Transitions borrow from editing grammar — match cuts and reveals — so navigating the catalogue feels like watching, not clicking.",
      },
      {
        title: "Two audiences, one spine",
        body: "Viewers and learners share navigation and identity while the content model stays distinct, keeping the product coherent as it grows.",
      },
    ],
    links: [{ label: "View repository", href: "https://github.com/iles123/Flickx-Website" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Catalogue", "Watchlist", "Learning", "Profile"] },
      { layer: "Client logic", nodes: ["Routing", "Motion layer", "Media state"] },
      { layer: "Services", nodes: ["Content", "Accounts", "Courses", "Progress"] },
      { layer: "Data", nodes: ["Content DB", "Media CDN", "Progress store"] },
    ],
    dataflow: [
      "Viewers browse a curated catalogue by collection and genre.",
      "Watchlists and progress persist per account.",
      "Courses reuse the same identity and navigation as film.",
      "Media is delivered from a CDN with adaptive playback.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Films", "Collections", "Learn"] },
      { group: "Viewer", pages: ["Watchlist", "Film", "Profile"] },
      { group: "Learner", pages: ["Courses", "Lesson", "Progress"] },
    ],
  },
  {
    slug: "spicy-eats",
    index: "07",
    title: "Spicy Eats",
    subtitle: "A food brand built to move",
    category: "Food",
    year: "2025",
    accent: "#ff6b2c",
    cover: "/media/spicy/01.png",
    summary:
      "A food delivery brand and storefront with a warm, high-energy identity spanning packaging, social, web, and a delivery app.",
    body: [
      "Spicy Eats is a food brand and ordering experience. The work spans identity, packaging, social campaigns, and a responsive storefront — designed to survive the trip from kitchen to doorstep.",
      "I built the brand around heat and motion: a flame mark, saturated spice tones, and photography that feels immediate, then carried that language into a fast ordering flow.",
      "The result is a system that works as well on a van as it does on a phone screen — consistent, appetising, and unmistakably Spicy.",
    ],
    role: "Brand identity, packaging, product design, front-end",
    stack: ["React", "Next.js", "Vite", "TypeScript", "Tailwind", "Motion"],
    highlights: [
      "Identity, packaging, and delivery van system",
      "Social campaign templates",
      "Responsive ordering storefront",
      "Motion-led menu and product cards",
    ],
    metrics: [
      { value: "360°", label: "brand system" },
      { value: "Web", label: "ordering flow" },
      { value: "Print", label: "packaging ready" },
    ],
    notes: [
      {
        title: "Appetite is a colour decision",
        body: "The palette is tuned for warmth and urgency without tipping into noise. Heat is communicated through accent and motion, not clutter.",
      },
      {
        title: "One system, many surfaces",
        body: "Packaging, van, social, and screen share type, colour, and spacing rules so the brand holds together wherever it appears.",
      },
    ],
    links: [{ label: "View repository", href: "https://github.com/iles123/Spicyeats" }],
    media: [
      { src: "/media/spicy/01.png", alt: "Spicy Eats brand board", span: "wide" },
      { src: "/media/spicy/02.png", alt: "Spicy Eats packaging", span: "tall" },
      { src: "/media/spicy/03.png", alt: "Spicy Eats menu", span: "tall" },
      { src: "/media/spicy/mockup.png", alt: "Spicy Eats storefront mockup", span: "wide" },
      { src: "/media/spicy/van.png", alt: "Spicy Eats delivery van" },
      { src: "/media/spicy/tote.png", alt: "Spicy Eats tote bag" },
    ],
    architecture: [
      { layer: "Experience", nodes: ["Storefront", "Menu", "Checkout", "Social"] },
      { layer: "Client logic", nodes: ["Cart state", "Order flow", "Motion layer"] },
      { layer: "Services", nodes: ["Menu", "Orders", "Payments"] },
      { layer: "Data", nodes: ["Catalogue", "Order records"] },
    ],
    dataflow: [
      "The menu is curated as a shared catalogue with media.",
      "Customers build a cart and confirm an order.",
      "Orders are routed to the kitchen with status updates.",
      "Social templates pull from the same brand tokens.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Menu", "Story", "Locations"] },
      { group: "Order", pages: ["Cart", "Checkout", "Tracking"] },
      { group: "Brand", pages: ["Campaigns", "Packaging", "Press"] },
    ],
  },
  {
    slug: "agri-invest",
    index: "08",
    title: "Agri Invest",
    subtitle: "Capital for the next harvest",
    category: "AgTech",
    year: "2026",
    accent: "#6ee7a8",
    summary:
      "An agricultural investment platform that connects backers with vetted farm cycles through clear, risk-aware interfaces.",
    body: [
      "Agri Invest is a platform for funding agricultural cycles. Backers explore vetted opportunities, understand timelines and risk, and follow a cycle from funding to harvest.",
      "I designed the product model and built the interface with Next.js — prioritising clarity over hype: transparent terms, honest risk language, and a portfolio view that shows where capital actually sits.",
      "Agriculture is seasonal and uncertain; the interface has to be calm about both.",
    ],
    role: "Product design, front-end engineering",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    highlights: [
      "Vetted opportunity listings with terms",
      "Portfolio and cycle tracking",
      "Risk-aware, plain-language content",
      "Responsive, accessible interface",
    ],
    metrics: [
      { value: "Cycle", label: "as the core model" },
      { value: "Clear", label: "risk language" },
      { value: "1", label: "portfolio view" },
    ],
    notes: [
      {
        title: "Honesty scales",
        body: "Investment interfaces age badly when they oversell. The tone here is deliberately plain: what is funded, what could go wrong, and when to expect an outcome.",
      },
    ],
    links: [{ label: "Explore on GitHub", href: "https://github.com/iles123" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Opportunities", "Portfolio", "Cycle detail"] },
      { layer: "Client logic", nodes: ["Filters", "Projections", "KYC states"] },
      { layer: "Services", nodes: ["Opportunities", "Investments", "Payouts"] },
      { layer: "Data", nodes: ["Opportunity DB", "Ledger", "Documents"] },
    ],
    dataflow: [
      "Opportunities are published with terms and risk notes.",
      "Backers commit capital against a specific cycle.",
      "The portfolio tracks positions, timelines, and outcomes.",
      "Payouts reconcile against the cycle record.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Opportunities", "How it works"] },
      { group: "Investor", pages: ["Portfolio", "Opportunity", "Documents"] },
    ],
  },
  {
    slug: "prepbase",
    index: "09",
    title: "Prepbase",
    subtitle: "A study workspace that thinks with you",
    category: "EdTech",
    year: "2025",
    accent: "#4da3ff",
    summary:
      "An exam-prep platform combining structured study, AI assistance, and a collaborative whiteboard for working through problems.",
    body: [
      "Prepbase is a study workspace for exam preparation. It blends structured practice, AI-assisted explanations, and an embedded whiteboard for working problems out visually.",
      "I worked on the interface system and front end — an MUI and Radix foundation, realtime streaming responses, and an Excalidraw-powered canvas that turns a study session into something closer to a desk.",
      "The design goal was focus: fewer distractions, clearer progress, and tools that feel like part of the page rather than apps bolted on.",
    ],
    role: "Product design, front-end engineering",
    stack: ["Next.js", "React", "TypeScript", "MUI", "Radix", "Excalidraw", "SSE"],
    highlights: [
      "Structured practice and progress tracking",
      "Streaming AI explanations",
      "Embedded collaborative whiteboard",
      "Accessible component system",
    ],
    metrics: [
      { value: "SSE", label: "streamed answers" },
      { value: "Canvas", label: "in-context" },
      { value: "1", label: "focused workspace" },
    ],
    notes: [
      {
        title: "Tools inside the page",
        body: "The whiteboard is not a separate destination. Keeping it in context is what makes explanation and practice feel like one activity.",
      },
    ],
    links: [{ label: "Explore on GitHub", href: "https://github.com/iles123" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Study", "Practice", "Whiteboard", "Progress"] },
      { layer: "Client logic", nodes: ["Question state", "Streamed responses", "Canvas state"] },
      { layer: "Services", nodes: ["Content", "AI gateway", "Progress"] },
      { layer: "Data", nodes: ["Question bank", "Session logs"] },
    ],
    dataflow: [
      "Learners select a topic and begin a structured session.",
      "The AI gateway streams explanations token by token.",
      "The whiteboard captures working alongside the prompt.",
      "Progress is recorded per topic and surfaced as readiness.",
    ],
    sitemap: [
      { group: "Public", pages: ["Home", "Subjects", "Pricing"] },
      { group: "Learner", pages: ["Dashboard", "Practice", "Whiteboard", "Progress"] },
    ],
  },
  {
    slug: "betapay",
    index: "10",
    title: "Betapay",
    subtitle: "A wallet for everyday money",
    category: "Fintech",
    year: "2025",
    accent: "#00e0b8",
    summary:
      "A mobile wallet experience built with Expo and React Native — onboarding, balances, transfers, and a calm, glassy interface.",
    body: [
      "Betapay is a mobile-first wallet concept built with Expo and React Native. The work focused on a fast, legible money experience: onboarding, balances, transfers, and activity, with a clean glass-and-gradient visual language.",
      "I designed the flows and built the app shell with Expo Router and Supabase, exploring how much trust can be carried by typography and restraint rather than heavy chrome.",
      "It is a study in making fintech feel light without making it feel unserious.",
    ],
    role: "Product design, mobile engineering",
    stack: ["React Native", "Expo", "Expo Router", "Supabase", "TypeScript"],
    highlights: [
      "Mobile onboarding and wallet home",
      "Balances, transfers, and activity",
      "Glass and gradient design language",
      "Supabase-backed data layer",
    ],
    metrics: [
      { value: "iOS", label: "& Android shell" },
      { value: "Glass", label: "visual language" },
      { value: "Fast", label: "onboarding" },
    ],
    notes: [
      {
        title: "Light, not loose",
        body: "Calm fintech still needs precision: consistent number formatting, obvious primary actions, and states that never leave the user guessing.",
      },
    ],
    links: [{ label: "View repository", href: "https://github.com/iles123/betapay" }],
    media: [],
    architecture: [
      { layer: "Experience", nodes: ["Onboarding", "Wallet", "Transfer", "Activity"] },
      { layer: "Client logic", nodes: ["Auth session", "Balance state", "Navigation"] },
      { layer: "Services", nodes: ["Auth", "Accounts", "Transfers"] },
      { layer: "Data", nodes: ["Managed backend", "Secure storage"] },
    ],
    dataflow: [
      "Users complete a short onboarding and create a session.",
      "Balances and activity load into a single wallet home.",
      "Transfers validate and confirm with clear, reversible states.",
      "Secure storage keeps session material on device.",
    ],
    sitemap: [
      { group: "Auth", pages: ["Welcome", "Sign up", "Sign in"] },
      { group: "Wallet", pages: ["Home", "Transfer", "Activity", "Profile"] },
    ],
  },
  {
    slug: "xplor-motion",
    index: "11",
    title: "Xplor",
    subtitle: "A brand film in motion",
    category: "Brand & Motion",
    year: "2025",
    featured: true,
    accent: "#f5f0e6",
    cover: "/media/motion/reel-poster.png",
    summary:
      "A motion identity and brand film for Xplor Project Solutions — built to make a practical business feel cinematic.",
    body: [
      "Xplor Project Solutions needed a brand moment, not a brochure. I designed and produced a motion identity and film — building the frames programmatically and scoring the edit — to introduce the business with weight and momentum.",
      "The system uses rhythm, scale, and hard cuts to turn a set of services into a narrative. It was delivered in landscape, square, and vertical cuts for web and social.",
      "This is the same motion language that shapes this portfolio: type as image, contrast as pacing, and transitions that carry meaning.",
    ],
    role: "Art direction, motion design, production",
    stack: ["Motion design", "Generative frames", "Sound design", "Video"],
    highlights: [
      "Brand film in three aspect ratios",
      "Programmatic frame system",
      "Original soundtrack and edit",
      "Social-ready variants",
    ],
    metrics: [
      { value: "3", label: "aspect ratios" },
      { value: "1", label: "brand film" },
      { value: "Original", label: "score" },
    ],
    notes: [
      {
        title: "Motion as identity",
        body: "A logo is static; a brand is how it enters and leaves. The film defines those transitions so every later asset inherits the same rhythm.",
      },
    ],
    links: [{ label: "Explore on GitHub", href: "https://github.com/iles123" }],
    media: [
      { src: "/media/motion/reel-poster.png", alt: "Xplor brand film poster", span: "wide" },
    ],
    architecture: [
      { layer: "Concept", nodes: ["Narrative", "Storyboard", "Rhythm"] },
      { layer: "Production", nodes: ["Frame system", "Edit", "Sound"] },
      { layer: "Delivery", nodes: ["Landscape", "Square", "Vertical"] },
    ],
    dataflow: [
      "The narrative is scored to a rhythm before visuals.",
      "Frames are generated from a shared type and colour system.",
      "The edit is cut to the soundtrack for pacing.",
      "Exports are derived per platform without re-authoring.",
    ],
    sitemap: [
      { group: "Film", pages: ["Landscape", "Square", "Vertical"] },
      { group: "Assets", pages: ["Poster", "Social cuts", "Soundtrack"] },
    ],
  },
];

export const designWorks: DesignWork[] = [
  {
    src: "/media/kijoni/01.png",
    title: "Kijoni — property hero",
    discipline: "Real Estate · UI",
    year: "2025",
    span: "wide",
    accent: "#c8ff4d",
  },
  {
    src: "/media/spade/dark.png",
    title: "Spade — brand lockup",
    discipline: "Fintech · Brand",
    year: "2025",
    span: "normal",
    accent: "#a78bfa",
  },
  {
    src: "/media/spicy/01.png",
    title: "Spicy Eats — brand board",
    discipline: "Food · Brand",
    year: "2025",
    span: "tall",
    accent: "#ff6b2c",
  },
  {
    src: "/media/keepsake/01-home.svg",
    title: "Keepsake — voice home",
    discipline: "Product · Voice UI",
    year: "2025",
    span: "normal",
    accent: "#8bd4ff",
  },
  {
    src: "/media/kijoni/03.png",
    title: "Kijoni — search",
    discipline: "Real Estate · UI",
    year: "2025",
    span: "tall",
    accent: "#c8ff4d",
  },
  {
    src: "/media/spade/light-1.png",
    title: "Spade — light system",
    discipline: "Fintech · Brand",
    year: "2025",
    span: "normal",
    accent: "#a78bfa",
  },
  {
    src: "/media/social/kijoni-02.png",
    title: "Kijoni — campaign",
    discipline: "Real Estate · Social",
    year: "2025",
    span: "normal",
    accent: "#c8ff4d",
  },
  {
    src: "/media/spicy/mockup.png",
    title: "Spicy Eats — storefront",
    discipline: "Food · Web",
    year: "2025",
    span: "wide",
    accent: "#ff6b2c",
  },
  {
    src: "/media/posters/defense-poster.png",
    title: "Final Year — defense poster",
    discipline: "Editorial · Poster",
    year: "2025",
    span: "tall",
    accent: "#f5f0e6",
  },
  {
    src: "/media/logos/concept-a.png",
    title: "Logo study — concept A",
    discipline: "Identity",
    year: "2025",
    span: "normal",
  },
  {
    src: "/media/logos/monogram.png",
    title: "Monogram exploration",
    discipline: "Identity",
    year: "2025",
    span: "normal",
  },
  {
    src: "/media/posters/boju-poster.svg",
    title: "Boju-Boju — arena poster",
    discipline: "Gaming · Poster",
    year: "2025",
    span: "tall",
    accent: "#ff5a36",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacent(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
