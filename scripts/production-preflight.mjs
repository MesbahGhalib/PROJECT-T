const requiredVariables = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "TURNSTILE_SECRET_KEY",
  "FORM_ABUSE_SECRET",
];

const failures = [];

for (const name of requiredVariables) {
  if (!process.env[name]?.trim()) failures.push(`${name} is missing`);
}

for (const name of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SITE_URL"]) {
  const value = process.env[name]?.trim();
  if (!value) continue;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:") failures.push(`${name} must use HTTPS`);
  } catch {
    failures.push(`${name} must be a valid URL`);
  }
}

if (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() &&
  process.env.NEXT_PUBLIC_SITE_URL.trim() !== "https://webmayestro.tech"
) {
  failures.push(
    "NEXT_PUBLIC_SITE_URL must match the canonical https://webmayestro.tech URL",
  );
}

if (
  process.env.FORM_ABUSE_SECRET &&
  process.env.FORM_ABUSE_SECRET.trim().length < 32
) {
  failures.push("FORM_ABUSE_SECRET must contain at least 32 characters");
}

if (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  process.env.SUPABASE_SERVICE_ROLE_KEY &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ===
    process.env.SUPABASE_SERVICE_ROLE_KEY
) {
  failures.push("The public Supabase key must not equal the service-role key");
}

if (failures.length > 0) {
  console.error("Production preflight failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(
  `Production preflight passed: ${requiredVariables.length} required variables are present and structurally valid.`,
);
