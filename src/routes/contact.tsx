import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/portfolio/fx";
import { Contact } from "@/components/portfolio/Contact";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact — Sadia Zaman",
      description: "Get in touch with Sadia Zaman about internships, junior developer roles or research collaborations.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Page>
      <Contact standalone />
    </Page>
  );
}
