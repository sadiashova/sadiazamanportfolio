export const SITE_URL = "https://sadiazamanportfolio.vercel.app";

/** Title, description, Open Graph and canonical tags for one page. */
export function pageHead({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${path}` },
      { property: "og:image", content: `${SITE_URL}/images/sadia.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
  };
}
