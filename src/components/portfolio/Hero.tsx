import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { IconType } from "react-icons";
import { SiNextdotjs, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import { TbBrain } from "react-icons/tb";
import { profile, timeline } from "@/data/profile";
import { projects } from "@/data/projects";
import { researchItems } from "@/data/research";
import { CountUp } from "./fx";
import { ResumeButton, SocialIcons } from "./SocialIcons";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: projects.length, label: "Live projects" },
  { value: researchItems.length, label: "Research papers" },
  { value: timeline.filter((t) => t.kind === "Research Presentation").length, label: "Accepted abstracts" },
];

/** Types each role letter by letter, pauses, deletes it, then types the next. */
function useTypewriter(words: readonly string[], enabled: boolean) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!enabled) {
      setText(words[0] ?? "");
      return;
    }
    let word = 0;
    let len = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[word] ?? "";
      len += deleting ? -1 : 1;
      setText(w.slice(0, len));
      if (!deleting && len === w.length) {
        deleting = true;
        timer = setTimeout(tick, 1700);
      } else if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        timer = setTimeout(tick, 350);
      } else {
        timer = setTimeout(tick, deleting ? 38 : 80);
      }
    };
    timer = setTimeout(tick, 1100);
    return () => clearTimeout(timer);
  }, [words, enabled]);
  return text;
}

type Chip = { Icon: IconType; label: string; pos: string; depth: number; color: string; float: number };

const chips: Chip[] = [
  { Icon: SiReact, label: "React", pos: "-left-10 top-12", depth: 28, color: "text-[#61dafb]", float: 5 },
  { Icon: SiNextdotjs, label: "Next.js", pos: "-right-8 top-6", depth: -22, color: "text-foreground", float: 6.5 },
  { Icon: TbBrain, label: "AI / NLP", pos: "-right-12 top-1/2", depth: 34, color: "text-primary", float: 5.5 },
  { Icon: SiTypescript, label: "TypeScript", pos: "-left-14 bottom-24", depth: -26, color: "text-[#3178c6]", float: 6 },
  { Icon: SiNodedotjs, label: "Node.js", pos: "-right-6 bottom-6", depth: 20, color: "text-[#5fa04e]", float: 7 },
];

/** A tech badge that bobs up and down and drifts with the mouse (parallax). */
function FloatingChip({ chip, mx, my, index, reduce }: { chip: Chip; mx: MotionValue<number>; my: MotionValue<number>; index: number; reduce: boolean }) {
  const x = useTransform(mx, (v) => v * chip.depth);
  const y = useTransform(my, (v) => v * chip.depth);
  const { Icon } = chip;
  return (
    <motion.div style={{ x, y }} className={`absolute z-20 hidden sm:block ${chip.pos}`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { delay: 0.9 + index * 0.12, duration: 0.5 },
          scale: { delay: 0.9 + index * 0.12, duration: 0.5, ease },
          y: { duration: chip.float, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 },
        }}
        className="glass flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold shadow-card"
      >
        <Icon className={`h-4 w-4 ${chip.color}`} aria-hidden />
        {chip.label}
      </motion.div>
    </motion.div>
  );
}

function AnimatedName({ reduce }: { reduce: boolean }) {
  const words = ["Hi,", "I'm", "Sadia"];
  let n = 0;
  return (
    <h1 aria-label="Hi, I'm Sadia Zaman." className="mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
      <span aria-hidden>
        {words.map((w) => (
          <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom">
            {[...w].map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15 + n++ * 0.035, duration: 0.7, ease }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        ))}
        <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="text-gradient animate-gradient inline-block"
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.55, duration: 0.8, ease }}
          >
            Zaman.
          </motion.span>
        </span>
      </span>
    </h1>
  );
}

export function Hero() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const typed = useTypewriter(profile.roles, !reduce);

  // Mouse position inside the hero, from -0.5 to 0.5 on each axis.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 110, damping: 18, mass: 0.6 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-11, 11]);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (reduce) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const fadeUp = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7, ease } };

  return (
    <section ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative flex min-h-[min(100svh,60rem)] items-center overflow-hidden pt-28 pb-24 md:pt-32">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="hero-spotlight absolute inset-0" />
      <div aria-hidden className="animate-drift absolute -left-40 top-10 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="animate-drift absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl [animation-delay:-6s]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 md:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p {...fadeUp(0)} className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Open to internships &amp; junior roles
          </motion.p>

          <AnimatedName reduce={reduce} />

          <motion.p {...fadeUp(0.75)} className="mt-6 flex min-h-[2.25rem] flex-wrap items-baseline gap-x-2 text-xl sm:text-2xl">
            <span className="text-foreground/80">I'm a</span>
            <span className="sr-only">{profile.roles.join(", ")}</span>
            <span aria-hidden className="font-display font-bold text-gradient">
              {typed}
            </span>
            <span aria-hidden className="animate-blink -ml-1 inline-block h-[1.1em] w-[3px] translate-y-[0.15em] rounded-full bg-accent" />
          </motion.p>

          <motion.p {...fadeUp(0.9)} className="mt-5 max-w-xl text-muted-foreground">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(1.05)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110"
            >
              View My Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <ResumeButton />
          </motion.div>

          <motion.div {...fadeUp(1.15)} className="mt-8 flex items-center gap-4">
            <SocialIcons />
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
          </motion.div>

          <motion.dl {...fadeUp(1.25)} className="mt-10 grid max-w-md grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/40 backdrop-blur">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-3 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                  <CountUp to={s.value} />
                </dd>
                <dd className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Photo: rotating gradient ring, 3D tilt with the mouse, floating tech badges */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease }}
          className="relative mx-auto w-full max-w-[22rem]"
          style={{ perspective: 1100 }}
        >
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
            <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-gradient-brand opacity-30 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.25rem] p-[3px] shadow-glow">
              <div
                aria-hidden
                className="animate-spin-slow absolute left-1/2 top-1/2 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,var(--primary),var(--electric),var(--accent),transparent_55%,var(--primary))]"
              />
              <div className="relative overflow-hidden rounded-[calc(2.25rem-3px)] bg-card">
                {/* Profile photo — replace public/images/sadia.jpg to change it */}
                <img src="/images/sadia.jpg" alt="Portrait of Sadia Zaman" className="aspect-[4/5] w-full object-cover object-[50%_20%]" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/70 to-transparent" />
              </div>
            </div>
            <motion.div
              style={{ translateZ: 50 }}
              initial={reduce ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease }}
              className="glass absolute -bottom-5 -left-5 z-20 rounded-2xl px-4 py-3 shadow-card"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Currently</p>
              <p className="text-sm font-semibold">Final-year CSE · MIU</p>
            </motion.div>
          </motion.div>
          {chips.map((c, i) => (
            <FloatingChip key={c.label} chip={c} mx={sx} my={sy} index={i} reduce={reduce} />
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#home-next"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-muted-foreground/40 pt-2">
          <span className="animate-scroll-dot h-2 w-1 rounded-full bg-accent" />
        </span>
      </motion.a>
    </section>
  );
}
