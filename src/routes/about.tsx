import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader } from "@/components/portfolio/fx";
import { About, Education, Experience, Skills } from "@/components/portfolio/Sections";
import { ContactCTA } from "@/components/portfolio/Home";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About — Sadia Zaman",
      description: "Sadia Zaman's story, education, skills, leadership and research journey as a final-year CSE student in Dhaka.",
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Page>
      <PageHeader eyebrow="About me" title={<>Curious builder, <span className="text-gradient animate-gradient">lifelong learner.</span></>} />
      <About />
      <Education />
      <Skills />
      <Experience />
      <ContactCTA />
    </Page>
  );
}
