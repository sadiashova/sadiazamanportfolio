import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/profile";
import { ResumeButton } from "./SocialIcons";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, to: string) => (to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and with Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled || open ? "glass border-x-0 border-t-0" : "border-b border-transparent")}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="group font-display text-xl font-extrabold" aria-label="Sadia Zaman — home">
          Sadia<span className="inline-block text-primary transition-transform duration-300 group-hover:scale-150">.</span>
        </Link>
        <ul className="hidden items-center gap-1 rounded-full border border-border bg-card/40 p-1 backdrop-blur md:flex">
          {navLinks.map((l) => {
            const active = isActive(pathname, l.to);
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={active ? "page" : undefined}
                  className={cn("relative block rounded-full px-4 py-1.5 text-sm transition-colors", active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {active && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-secondary ring-1 ring-primary/30" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />
                  )}
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden md:block">
          <ResumeButton variant="small" />
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-brand" />
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden md:hidden">
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((l, i) => {
                const active = isActive(pathname, l.to);
                return (
                  <motion.li key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link
                      to={l.to}
                      aria-current={active ? "page" : undefined}
                      className={cn("block rounded-xl px-4 py-3 text-lg font-medium", active ? "bg-secondary text-foreground" : "text-muted-foreground")}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                );
              })}
              <li className="pt-2">
                <ResumeButton variant="small" className="w-full" />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
