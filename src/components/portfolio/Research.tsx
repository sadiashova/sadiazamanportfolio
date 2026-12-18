import { useState } from "react";
import { motion } from "framer-motion";
import {
  FlaskConical,
  FileText,
  ExternalLink,
  Download,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Award,
} from "lucide-react";
import { thesis, researchItems, type ResearchItem } from "@/data/research";
import { Reveal, SectionHeading } from "./Reveal";

const wrap = "mx-auto max-w-6xl px-5";

function ResearchCard({ item, index }: { item: ResearchItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = item.abstract.length > 280;

  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        whileHover={{ y: -4 }}
        className="surface flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
      >
        <div>
          {/* Header badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
              <Award className="h-3 w-3" />
              {item.venueBadge}
            </span>
            <span className="font-mono text-xs text-muted-foreground capitalize">
              {item.type}
            </span>
          </div>

          {/* Title */}
          <h3 className="mt-4 font-sans text-xl font-bold leading-snug text-foreground">
            {item.title}
          </h3>

          {/* Authors & Venue */}
          <p className="mt-2 text-xs font-medium text-muted-foreground">
            <span className="text-foreground/90">Authors:</span> {item.authors.join(", ")}
          </p>
          <p className="mt-1 text-xs text-primary/90 font-medium">
            {item.venue}
          </p>

          {/* Abstract */}
          <div className="mt-4 rounded-xl border border-border/60 bg-secondary/30 p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
              <FileText className="h-3.5 w-3.5 text-accent" />
              Abstract
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">
              {isLong && !expanded ? `${item.abstract.slice(0, 260)}...` : item.abstract}
            </p>
            {isLong && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                {expanded ? (
                  <>
                    Show less <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Read full abstract <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Keywords / Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md border border-border/70 bg-card/60 px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        {item.pdfUrl && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border/50 pt-4">
            <a
              href={item.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-secondary"
            >
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
              View PDF
            </a>
            <a
              href={item.pdfUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
          </div>
        )}
      </motion.article>
    </Reveal>
  );
}

export function Research({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section id="research" className={hideHeading ? "pb-24" : "py-24"}>
      <div className={wrap}>
        {!hideHeading && <SectionHeading
          eyebrow="Academic & Applied Research"
          title={
            <>
              Research, Publications <span className="text-gradient">&amp; Thesis.</span>
            </>
          }
          intro="Undergraduate thesis investigation in LLMs, peer-reviewed symposium abstracts, and machine learning research applied to natural language processing and geospatial data."
        />}

        {/* Standout Featured Card: Thesis */}
        <Reveal>
          <motion.div
            whileHover={{ y: -3 }}
            className="surface relative mb-12 overflow-hidden rounded-3xl border-2 border-primary/30 p-8 shadow-glow md:p-10"
          >
            <div
              aria-hidden
              className="animate-drift absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
            />
            <div
              aria-hidden
              className="animate-drift absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl [animation-delay:-4s]"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3.5 py-1 text-xs font-bold text-primary">
                  <FlaskConical className="h-4 w-4" />
                  {thesis.badge}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {thesis.type}
                </span>
              </div>

              <div className="mt-5">
                <p className="eyebrow text-accent">Thesis Topic</p>
                <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl text-foreground">
                  {thesis.topic}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground font-medium">
                  {thesis.department} · {thesis.institution}
                </p>
              </div>

              <p className="mt-4 max-w-4xl text-base leading-relaxed text-foreground/85">
                {thesis.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mr-2">
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> Key Focus:
                </span>
                {thesis.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* Subheading for Papers */}
        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold">Research Papers, Extended Abstracts &amp; Studies</h3>
        </div>

        {/* Grid of Research Papers */}
        <div className="grid gap-6 md:grid-cols-2">
          {researchItems.map((item, idx) => (
            <ResearchCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
