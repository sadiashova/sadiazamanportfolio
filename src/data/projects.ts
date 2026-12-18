import silentalertImg from "@/assets/silentalert.jpg.asset.json";
import gatherlyImg from "@/assets/gatherly.jpg.asset.json";
import subsphereImg from "@/assets/subsphere.jpg.asset.json";

export type ProjectMetric = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Short label shown on cards, e.g. "GovTech · Full-Stack". */
  category: string;
  /** Featured projects get the large spotlight card on the home page. */
  featured?: boolean;
  /** Quick facts shown on the card and detail page (keep to 3–4). */
  metrics: ProjectMetric[];
  summary: string;
  image: string;
  github: string;
  live: string;
  stack: string[];
  overview: string;
  problem: string;
  features: string[];
  role: string;
  challenges: string;
  future: string[];
};

/** Details sourced from each repository's README. Edit freely. */
export const projects: Project[] = [
  {
    slug: "civicpulse",
    name: "CivicPulse",
    tagline: "Smart city infrastructure management platform",
    category: "GovTech · Full-Stack",
    featured: true,
    metrics: [
      { value: "4", label: "User roles with RBAC" },
      { value: "108", label: "Seeded issues" },
      { value: "6", label: "City departments" },
      { value: "14", label: "App routes" },
    ],
    summary:
      "A GovTech platform where citizens report infrastructure damage on a GIS map and city departments triage, dispatch, and resolve it against SLA deadlines.",
    image: "/images/civicpulse.jpg",
    github: "https://github.com/sadiashova/CIVICPULSE",
    live: "https://civicpulse-khaki.vercel.app/",
    stack: ["Next.js 14 (App Router)", "React 18", "TypeScript", "Tailwind CSS", "Recharts", "REST API Routes", "Lucide React"],
    overview:
      "CivicPulse connects citizens, municipal departments, field maintenance crews, and city administrators through one transparent, GIS-enabled issue-resolution workflow. Citizens report damage with GPS coordinates and photos, managers verify and dispatch, crews work against SLA countdowns, and administrators monitor the whole city from an analytics console.",
    problem:
      "Broken streetlights, potholes, and water leaks are often reported through scattered channels, so the same issue gets logged many times, nobody can see its status, and departments have no shared view of deadlines or workload.",
    features: [
      "3-step issue wizard with GPS location, photo upload, and duplicate detection (Haversine scan within 300 m)",
      "Vector GIS incident map with GPS locator and heatmap mode",
      "Department triage queue: verify, prioritise, merge duplicates, and dispatch crews",
      "SLA countdown timers with overdue highlighting and one-click reminders",
      "Admin analytics with Recharts plus a department performance leaderboard",
      "Role-based access control enforced server-side on the issue API",
      "Printable municipal incident dossier with before/after photos and timeline",
      "Searchable issue registry with filters, debounced search, and server-side pagination",
    ],
    role: "Designed and built the platform end-to-end: the data model, the four role-specific dashboards, the issue API with server-side RBAC and status rules, and the GIS and analytics interfaces.",
    challenges:
      "Keeping four very different roles in one app without leaking permissions meant enforcing role and status-transition rules on the server, not just hiding buttons in the UI. Detecting duplicate reports needed a distance check on coordinates rather than text matching, so nearby reports of the same problem could be merged instead of piling up.",
    future: [
      "Move seed data to a hosted database with real authentication",
      "Push and SMS notifications when an issue changes status",
      "Offline-friendly mobile reporting for field crews",
    ],
  },
  {
    slug: "silentalert",
    name: "SilentAlert",
    tagline: "IoT noise monitoring for quiet zones",
    category: "IoT · Full-Stack",
    metrics: [
      { value: "Arduino", label: "Nano + MAX4466 sensors" },
      { value: "2", label: "User roles (JWT auth)" },
      { value: "PDF", label: "Report export" },
    ],
    summary:
      "An IoT acoustic noise-monitoring platform that tracks sound levels in quiet zones and flags threshold violations on a live dashboard.",
    image: silentalertImg.url,
    github: "https://github.com/sadiashova/SilentAlert",
    live: "https://gorgeous-biscotti-3a4c6a.netlify.app/",
    stack: ["JavaScript", "Tailwind CSS", "Chart.js", "Node.js", "Express", "MongoDB", "JWT", "Firebase Auth", "Arduino (C++)"],
    overview:
      "SilentAlert is a noise-monitoring platform designed around Arduino Nano nodes with MAX4466 microphone sensors, a Node.js/Express API, and a single-page dashboard for viewing zones and readings.",
    problem:
      "Quiet spaces such as libraries, hospital wards, and exam halls need a simple way to notice when noise rises above acceptable levels.",
    features: [
      "Single-page dashboard with bar, line, and doughnut charts (Chart.js)",
      "Monitored zones view with noise-threshold indicators",
      "User and admin roles with JWT + bcrypt authentication and Google Sign-In",
      "PDF report export with jsPDF",
      "Arduino Nano + MAX4466 sensor layer bridged to Node.js over USB serial",
      "Dark mode interface",
    ],
    role: "Designed and built the project end-to-end as the sole listed author — frontend, REST API, and hardware integration code.",
    challenges:
      "Bridging hardware and web meant reading a continuous USB serial stream from the Arduino and turning raw microphone samples into readable noise levels that the dashboard could chart without flooding the UI with updates.",
    future: [
      "Deploy the backend API publicly so the hosted demo uses live data",
      "Push notifications or SMS when a zone exceeds its threshold",
      "Wireless sensor nodes instead of USB serial",
    ],
  },
  {
    slug: "gatherly",
    name: "Gatherly",
    tagline: "Neighborhood gathering discovery",
    category: "Web App · Next.js",
    metrics: [
      { value: "Next.js", label: "App Router" },
      { value: "Search", label: "Category & price filters" },
      { value: "Auth", label: "Protected routes" },
    ],
    summary:
      "A responsive app for discovering local gatherings, with search, category and price filters, detail pages, and signed-in management screens.",
    image: gatherlyImg.url,
    github: "https://github.com/sadiashova/Gatherly",
    live: "https://gatherly-nine-alpha.vercel.app/",
    stack: ["Next.js (App Router)", "React", "JavaScript", "CSS", "Firebase"],
    overview:
      "Gatherly is a neighborhood-gathering discovery app built with the Next.js App Router. It includes public discovery pages, gathering details, an about page, and protected screens for adding and managing gatherings.",
    problem: "People often miss small local events because there's no simple, searchable place to find them.",
    features: [
      "Landing page with feature highlights, gathering preview, and testimonial",
      "Searchable gatherings list with category and price filters",
      "Dedicated gathering detail pages",
      "Protected add-gathering form and manage list with view/delete actions",
      "Auth context that redirects signed-out visitors to login",
      "Demo changes persisted in browser local storage",
    ],
    role: "Built the application's pages, routing, filtering, and protected management flows.",
    challenges:
      "Combining search with category and price filters had to stay fast and predictable, and protected pages had to redirect signed-out visitors cleanly without flashing private content first.",
    future: [
      "Complete Firebase email/password and Google sign-in forms",
      "Replace local storage with a persistent shared database",
    ],
  },
  {
    slug: "subsphere",
    name: "SubSphere",
    tagline: "Subscription box & e-commerce platform",
    category: "E-commerce · Full-Stack",
    metrics: [
      { value: "Prisma", label: "Typed data layer" },
      { value: "3", label: "Checkout methods" },
      { value: "Subs", label: "Pause, resume, cancel" },
    ],
    summary:
      "A full-stack subscription-box store with one-time or subscribe-and-save checkout, order tracking, and a subscription management dashboard.",
    image: subsphereImg.url,
    github: "https://github.com/sadiashova/SubSphere",
    live: "https://sub-sphere-five.vercel.app/",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "SQLite", "REST API Routes"],
    overview:
      "SubSphere is a full-stack subscription box and e-commerce web application built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Prisma with SQLite.",
    problem: "Shoppers want the flexibility to buy once or subscribe — and to pause, resume, or cancel recurring boxes without friction.",
    features: [
      "Product catalog across categories with search, filters, and sorting",
      "Toggle between one-time purchase and subscribe-and-save with delivery cadence",
      "Slide-over cart drawer and cart page with voucher support",
      "Simulated card, bKash/Nagad, and cash-on-delivery checkout",
      "Order tracking timeline and subscription pause/resume/cancel dashboard",
      "Product reviews with star ratings, backed by Next.js API routes",
    ],
    role: "Built the full-stack application — UI, API routes, and Prisma data layer.",
    challenges:
      "Supporting both one-time purchases and recurring subscriptions in the same cart and checkout meant modelling delivery cadence and subscription state carefully, so pausing or cancelling a box never affected past orders.",
    future: [
      "Integrate a real payment gateway",
      "Move from SQLite to a hosted production database",
      "User accounts with order history across devices",
    ],
  },
];

export const featuredProject: Project = projects.find((p) => p.featured) ?? projects[0]!;
export const otherProjects = projects.filter((p) => p !== featuredProject);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
