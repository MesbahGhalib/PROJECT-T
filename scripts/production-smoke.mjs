const baseUrl = (
  process.env.SMOKE_BASE_URL || "https://webmayestro.tech"
).replace(/\/$/, "");

const publicRoutes = [
  "/",
  "/product",
  "/demo",
  "/dashboard-demo",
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
  "/contact",
  "/status",
];

const failures = [];

async function request(path) {
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) failures.push(`${path} returned HTTP ${response.status}`);
    return response;
  } catch (error) {
    failures.push(`${path} could not be reached (${error.name})`);
    return null;
  }
}

for (const route of publicRoutes) await request(route);

const home = await request("/");
if (home) {
  const requiredHeaders = [
    "content-security-policy",
    "strict-transport-security",
    "x-content-type-options",
    "referrer-policy",
    "permissions-policy",
    "x-frame-options",
  ];
  for (const header of requiredHeaders) {
    if (!home.headers.get(header)) failures.push(`Missing ${header} header`);
  }
}

const health = await request("/api/health");
if (health?.ok) {
  const body = await health.json();
  if (body.status !== "ok") failures.push("Health status is not ok");
  for (const service of ["database", "demo", "forms"]) {
    if (body.checks?.[service] !== "ok") {
      failures.push(`${service} health check is not ok`);
    }
  }
}

const demo = await request("/demo");
if (demo?.ok) {
  const html = await demo.text();
  if (html.includes("Interactive demo setup required")) {
    failures.push("The production demo is still in setup-required mode");
  }
}

for (const route of ["/cloud-usage", "/cost-control"]) {
  const response = await request(route);
  if (response?.ok) {
    const html = await response.text();
    if (!html.includes('name="robots" content="noindex, nofollow"')) {
      failures.push(`${route} is missing noindex, nofollow`);
    }
  }
}

const sitemap = await request("/sitemap.xml");
if (sitemap?.ok) {
  const xml = await sitemap.text();
  if (xml.includes("cloud-usage") || xml.includes("cost-control")) {
    failures.push("Reviewer-only routes appear in the sitemap");
  }
}

const robots = await request("/robots.txt");
if (robots?.ok) {
  const text = await robots.text();
  if (!text.includes("https://webmayestro.tech/sitemap.xml")) {
    failures.push("robots.txt does not reference the canonical sitemap");
  }
}

if (failures.length > 0) {
  console.error(`Production smoke test failed for ${baseUrl}:`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(
  `Production smoke test passed for ${baseUrl}: routes, services, headers, and indexing controls are healthy.`,
);
