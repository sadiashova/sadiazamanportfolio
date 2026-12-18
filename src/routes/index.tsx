import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { ContactCTA, FeaturedWork, ResearchTeaser, TechMarquee, WhatIDo } from "@/components/portfolio/Home";
import { Page } from "@/components/portfolio/fx";
import { SITE_URL, pageHead } from "@/lib/seo";

const title = "Sadia Zaman — Full-Stack Developer Portfolio";
const description =
  "Portfolio of Sadia Zaman, final-year CSE student in Dhaka building full-stack web apps and exploring AI & LLM research.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({ title, description, path: "/" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sadia Zaman",
          jobTitle: "Full-Stack Developer",
          email: "mailto:sadiazaman485@gmail.com",
          address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
          alumniOf: "Manarat International University",
          url: SITE_URL,
          image: `${SITE_URL}/images/sadia.jpg`,
          sameAs: ["https://github.com/sadiashova", "https://www.linkedin.com/in/sadia-zaman-b5861b2ba/"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Page>
      <Hero />
      <TechMarquee />
      <WhatIDo />
      <FeaturedWork />
      <ResearchTeaser />
      <ContactCTA />
    </Page>
  );
}
