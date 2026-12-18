import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { projects } from "@/data/projects";
import { validateContact } from "@/components/portfolio/Contact";
import { presentedCount } from "@/data/research";

describe("portfolio", () => {
  it("has detail routes for every project with correct links", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const slug of ["civicpulse", "silentalert", "gatherly", "subsphere"]) {
      expect(router.matchRoutes(`/projects/${slug}`).at(-1)?.routeId).toBe("/projects/$slug");
    }
    expect(projects.find((p) => p.slug === "gatherly")?.live).toBe("https://gatherly-nine-alpha.vercel.app/");
    const civic = projects.find((p) => p.slug === "civicpulse");
    expect(civic?.live).toBe("https://civicpulse-khaki.vercel.app/");
    expect(civic?.github).toBe("https://github.com/sadiashova/CIVICPULSE");
    expect(projects.find((p) => p.slug === "subsphere")?.github).toBe("https://github.com/sadiashova/SubSphere");
  });
  it("counts the four presented papers", () => {
    expect(presentedCount).toBe(4);
  });
  it("rejects an invalid contact email", () => {
    expect(validateContact({ name: "Ann", email: "bad", subject: "Hello", message: "A long enough message" }).email).toBeDefined();
  });
});
