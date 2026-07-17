import type { MetadataRoute } from "next";

const publicRoutes = [
  "/",
  "/product",
  "/demo",
  "/use-cases",
  "/use-cases/clinics",
  "/use-cases/salons",
  "/use-cases/coaching-centers",
  "/use-cases/repair-shops",
  "/use-cases/real-estate",
  "/pricing",
  "/beta",
  "/roadmap",
  "/updates",
  "/architecture",
  "/security",
  "/data-handling",
  "/privacy",
  "/terms",
  "/about",
  "/portfolio",
  "/contact",
  "/status",
];

function getRoutePriority(route: string) {
  if (route === "/") {
    return 1;
  }

  if (
    route === "/product" ||
    route === "/demo" ||
    route === "/pricing" ||
    route.startsWith("/use-cases")
  ) {
    return 0.9;
  }

  if (route === "/privacy" || route === "/terms" || route === "/status") {
    return 0.4;
  }

  return 0.7;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `https://webmayestro.tech${route}`,
    lastModified: "2026-07-09",
    changeFrequency: "weekly",
    priority: getRoutePriority(route),
  }));
}
