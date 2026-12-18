import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Counts up from 0 to `to` the first time it scrolls into view. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, to, suffix, reduce]);
  return (
    <span ref={ref}>
      {to}
      {suffix}
    </span>
  );
}

/** A box with a soft glow that follows the mouse while hovered. */
export function Spotlight({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={cn("spotlight", className)} {...rest}>
      {children}
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

/** Wraps every page: fades and lifts the page in on navigation. */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.main
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
      className={cn("relative", className)}
    >
      {children}
    </motion.main>
  );
}

/** Big animated heading at the top of each inner page. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  const reduce = useReducedMotion();
  const item = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } };
  return (
    <header className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="animate-drift absolute -left-32 -top-10 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="animate-drift absolute -right-24 top-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl [animation-delay:-7s]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <motion.p {...item(0)} className="eyebrow inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {eyebrow}
        </motion.p>
        <motion.h1 {...item(0.08)} className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...item(0.16)} className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {intro}
          </motion.p>
        )}
        {children && <motion.div {...item(0.24)}>{children}</motion.div>}
      </div>
    </header>
  );
}
