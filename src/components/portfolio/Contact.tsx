import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function validateContact(v: { name: string; email: string; subject: string; message: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email.";
  if (v.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

const placeholders = { name: "Your name", email: "you@example.com", subject: "Internship opportunity, collaboration…" } as const;

const field = "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm placeholder:text-muted-foreground/70 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"" | "opened">("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validateContact(values);
    setErrors(e);
    if (Object.keys(e).length) return;
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  const contacts = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: MapPin, label: profile.location },
    { Icon: Github, label: "github.com/sadiashova", href: profile.github, ext: true },
    { Icon: Linkedin, label: "linkedin.com/in/sadia-zaman", href: profile.linkedin, ext: true },
  ];

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <section id="contact" className={standalone ? "relative overflow-hidden pt-32 pb-24 md:pt-40" : "py-24"}>
      {standalone && (
        <>
          <div aria-hidden className="grid-lines absolute inset-0" />
          <div aria-hidden className="animate-drift absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
          <div aria-hidden className="animate-drift absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl [animation-delay:-7s]" />
        </>
      )}
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">Contact</p>
          <Heading className="text-4xl font-extrabold leading-tight sm:text-6xl">Have a project in mind? <span className="text-gradient animate-gradient">Let's connect.</span></Heading>
          <p className="mt-4 text-muted-foreground">Open to internships, junior developer roles, research collaborations, and conversations about software and AI.</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-sm text-success">
            <span className="h-2 w-2 rounded-full bg-success" /> Available for opportunities
          </div>
          <ul className="mt-8 space-y-3">
            {contacts.map(({ Icon, label, href, ext }) => (
              <li key={label}>
                {href ? (
                  <span className="inline-flex items-center gap-2">
                    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group inline-flex items-center gap-3 text-foreground/85 hover:text-foreground">
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-border transition group-hover:border-primary"><Icon className="h-4 w-4" /></span>{label}
                    </a>
                    {Icon === Mail && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label={copied ? "Email copied" : "Copy email address"}
                        className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    )}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-3 text-foreground/85">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-border"><Icon className="h-4 w-4" /></span>{label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="surface space-y-4 rounded-3xl p-6 sm:p-8">
            {(["name", "email", "subject"] as const).map((k) => (
              <div key={k}>
                <label htmlFor={k} className="mb-1.5 block text-sm font-medium capitalize">{k}</label>
                <input id={k} autoComplete={k === "subject" ? "off" : k} placeholder={placeholders[k]} type={k === "email" ? "email" : "text"} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={field} />
                {errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea id="message" rows={5} placeholder="Tell me a little about the role, project, or idea…" value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={field} />
              {errors.message && <p id="message-err" className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">
              <Send className="h-4 w-4" /> Send via email app
            </button>
            <p role="status" className="text-center text-xs text-muted-foreground">
              {status === "opened"
                ? "Your email app should open with the message ready — press send there to deliver it."
                : "This form opens your email app with your message pre-filled."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
