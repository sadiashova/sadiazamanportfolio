import { createFileRoute } from "@tanstack/react-router";
import { Page, PageHeader } from "@/components/portfolio/fx";
import { Research } from "@/components/portfolio/Sections";
import { ContactCTA } from "@/components/portfolio/Home";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/research")({
  head: () =>
    pageHead({
      title: "Research — Sadia Zaman",
      description: "Undergraduate thesis on knowledge-augmented Bangla question answering with LLMs, plus papers on NLP, explainable AI and remote sensing.",
      path: "/research",
    }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Academic & applied research"
        title={<>Research, publications <span className="text-gradient animate-gradient">&amp; thesis.</span></>}
        intro="My undergraduate thesis on LLMs, peer-reviewed symposium abstracts, and machine learning research in natural language processing and geospatial data."
      />
      <Research hideHeading />
      <ContactCTA />
    </Page>
  );
}
