import { createFileRoute } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { Page, PageHeader } from "@/components/portfolio/fx";
import { ProjectsGallery } from "@/components/portfolio/Sections";
import { ContactCTA } from "@/components/portfolio/Home";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  head: () =>
    pageHead({
      title: "Projects — Sadia Zaman",
      description: "Full-stack projects by Sadia Zaman, each with a live demo, source code and a case study: CivicPulse, SilentAlert, Gatherly and SubSphere.",
      path: "/projects",
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Selected work"
        title={<>Projects I've <span className="text-gradient animate-gradient">built.</span></>}
        intro={`${projects.length} full-stack projects, each deployed and live. Open a demo, read the code, or dive into the case study.`}
      >
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:border-primary"
        >
          <Github className="h-4 w-4" /> All repositories on GitHub
        </a>
      </PageHeader>
      <ProjectsGallery />
      <ContactCTA />
    </Page>
  );
}
