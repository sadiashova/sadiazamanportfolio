import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Star } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Screenshot wrapped in a minimal browser window, so it reads as a real, running site. */
export function BrowserFrame({ project, className, eager }: { project: Project; className?: string; eager?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card", className)}>
      <div className="flex items-center gap-2 border-b border-border bg-secondary/70 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-background/60 px-3 py-0.5 font-mono text-[10px] text-muted-foreground">
          {hostOf(project.live)}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} interface screenshot`}
          loading={eager ? "eager" : "lazy"}
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[11px] font-medium text-success">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
      </span>
      Live
    </span>
  );
}

function LinkButtons({ project, size = "sm" }: { project: Project; size?: "sm" | "lg" }) {
  const pad = size === "lg" ? "px-5 py-2.5" : "px-4 py-2";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("inline-flex items-center gap-1.5 rounded-full bg-gradient-brand text-sm font-semibold text-primary-foreground transition hover:brightness-110", pad)}
      >
        Live Demo <ExternalLink className="h-3.5 w-3.5" />
      </a>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 text-sm font-semibold transition hover:border-primary", pad)}
      >
        <Github className="h-3.5 w-3.5" /> Code
      </a>
      {size === "lg" ? (
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className={cn("inline-flex items-center gap-1 rounded-full text-sm font-semibold text-muted-foreground transition hover:text-foreground", pad)}
        >
          Case study <ArrowUpRight className="h-4 w-4" />
        </Link>
      ) : (
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          aria-label={`Read the ${project.name} case study`}
          title="Case study"
          className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-foreground"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="surface group relative grid overflow-hidden rounded-3xl lg:grid-cols-[1.25fr_1fr]"
    >
      <div aria-hidden className="animate-drift absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`Read the ${project.name} case study`}
        className="relative block p-4 sm:p-6 lg:self-center lg:p-8"
      >
        <BrowserFrame project={project} className="shadow-glow" eager />
      </Link>
      <div className="relative flex flex-col p-6 pt-0 sm:p-8 sm:pt-0 lg:pl-2 lg:pt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
          <LiveBadge />
          <span className="font-mono text-[11px] text-muted-foreground">{project.category}</span>
        </div>
        <h3 className="mt-4 text-3xl font-bold sm:text-4xl">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-foreground/80">{project.summary}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-background/40 px-3 py-2.5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-display text-xl font-bold">{m.value}</dd>
              <dd className="text-[11px] leading-tight text-muted-foreground">{m.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((s) => (
            <li key={s} className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{s}</li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <LinkButtons project={project} size="lg" />
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="surface group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-glow"
    >
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="block p-3 pb-0" aria-label={`Read the ${project.name} case study`}>
        <BrowserFrame project={project} />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">{project.category}</span>
          <LiveBadge />
        </div>
        <h3 className="mt-3 text-2xl font-bold">
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="transition-colors hover:text-primary">
            {project.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm font-medium text-accent">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{s}</li>
          ))}
          {project.stack.length > 4 && (
            <li className="rounded-md px-1 py-0.5 font-mono text-[11px] text-muted-foreground">+{project.stack.length - 4}</li>
          )}
        </ul>
        <div className="mt-auto pt-6">
          <LinkButtons project={project} />
        </div>
      </div>
    </motion.article>
  );
}
