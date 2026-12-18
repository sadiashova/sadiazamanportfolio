import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, BrainCircuit, Code2, FlaskConical, Mail, Users } from "lucide-react";
import { profile, skillGroups } from "@/data/profile";
import { featuredProject, otherProjects, projects } from "@/data/projects";
import { researchItems, thesis } from "@/data/research";
import { skillIcons } from "@/data/skillIcons";
import { Spotlight } from "./fx";
import { FeaturedProjectCard } from "./ProjectCard";
import { Reveal, SectionHeading } from "./Reveal";

const wrap = "mx-auto max-w-6xl px-5";

/** Endless strip of the tools I use. Pauses on hover. */
export function TechMarquee() {
  const items = skillGroups.flatMap((g) => g.items).filter((s) => skillIcons[s]);
  return (
    <section id="home-next" aria-label="Technologies I use" className="border-y border-border bg-card/30 py-5">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {[...items, ...items].map((s, i) => {
            const Icon = skillIcons[s]!;
            return (
              <li
                key={i}
                aria-hidden={i >= items.length}
                className="mr-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-background/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <Icon className="h-4 w-4" aria-hidden /> {s}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const services = [
  {
    Icon: Code2,
    title: "Full-stack development",
    text: "Complete web apps, from database and REST APIs to fast, responsive interfaces, built with React, Next.js, Node.js and TypeScript.",
    to: "/projects" as const,
    cta: "See my projects",
  },
  {
    Icon: BrainCircuit,
    title: "AI & NLP research",
    text: "Research on large language models and low-resource Bangla NLP: question answering, hate-speech and cyberbullying detection, and explainable AI.",
    to: "/research" as const,
    cta: "Read my research",
  },
  {
    Icon: Users,
    title: "Leadership & community",
    text: "Campus Ambassador for Programming Hero and lead volunteer at HeroUnion, with events of 800+ attendees.",
    to: "/about" as const,
    cta: "My journey",
  },
];

export function WhatIDo() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <SectionHeading eyebrow="What I do" title={<>Code, research <span className="text-gradient">&amp; community.</span></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ Icon, title, text, to, cta }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <Spotlight className="surface group h-full rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-primary/40">
                <Link to={to} className="flex h-full flex-col p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-sans text-xl font-bold tracking-normal">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedWork() {
  return (
    <section className="py-24">
      <div className={wrap}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Featured work" title={<>Things I've <span className="text-gradient">shipped.</span></>} className="mb-0" />
          <Reveal>
            <Link to="/projects" className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-primary">
              All {projects.length} projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <FeaturedProjectCard project={featuredProject} />
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {otherProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link to="/projects/$slug" params={{ slug: p.slug }} className="surface group flex items-center gap-4 rounded-2xl p-3 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
                <img src={p.image} alt="" loading="lazy" className="h-16 w-24 shrink-0 rounded-xl border border-border object-cover object-top transition duration-500 group-hover:scale-105" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold transition-colors group-hover:text-primary">{p.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{p.tagline}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResearchTeaser() {
  return (
    <section className="py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center`}>
        <Reveal>
          <p className="eyebrow mb-3">Research</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
            Making AI work for <span className="text-gradient">Bangla.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            My undergraduate thesis explores how large language models can answer domain-specific questions in Bangla. Alongside it, I've written {researchItems.length} papers and
            abstracts on NLP, explainable AI and remote sensing.
          </p>
          <div className="surface mt-6 rounded-2xl p-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <FlaskConical className="h-3.5 w-3.5" /> {thesis.badge}
            </p>
            <p className="mt-2 font-display text-lg font-bold leading-snug">{thesis.topic}</p>
          </div>
          <Link to="/research" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110">
            Explore research <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <ul className="grid gap-3">
          {researchItems.slice(0, 4).map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Spotlight className="surface rounded-2xl p-5 transition hover:border-primary/40">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  <Award className="h-3 w-3" /> {r.venueBadge}
                </p>
                <p className="mt-2 font-semibold leading-snug">{r.title}</p>
              </Spotlight>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="pb-24 pt-8">
      <div className={wrap}>
        <Reveal>
          <Spotlight className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card p-10 text-center shadow-glow sm:p-16">
            <div aria-hidden className="animate-drift absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
            <div aria-hidden className="animate-drift absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent/20 blur-3xl [animation-delay:-5s]" />
            <div className="relative">
              <p className="eyebrow">Let's work together</p>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
                Have an opportunity or idea? <span className="text-gradient animate-gradient">Let's talk.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted-foreground">I'm open to internships, junior developer roles and research collaborations.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110">
                  Get in touch <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-7 py-3.5 font-semibold transition hover:border-primary">
                  <Mail className="h-4 w-4" /> Email me
                </a>
              </div>
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
