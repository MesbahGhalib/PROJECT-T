#!/usr/bin/env node
/* Quick environment health check for required integrations. */
const required = [
  { key: "NEXT_PUBLIC_SUPABASE_URL", desc: "Supabase URL" },
  { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", desc: "Supabase anon key" },
  { key: "SUPABASE_SERVICE_ROLE_KEY", desc: "Supabase service role key" },
  { key: "NEXT_PUBLIC_TURNSTILE_SITE_KEY", desc: "Turnstile site key" },
  { key: "TURNSTILE_SECRET_KEY", desc: "Turnstile secret key" },
  { key: "RESEND_API_KEY", desc: "Resend API key" },
];

function present(k) {
  return !!process.env[k];
}

console.log("Environment health check");
for (const r of required) {
  console.log(
    `${r.key.padEnd(30)} : ${present(r.key) ? "OK" : "MISSING"} (${r.desc})`,
  );
}

console.log("\nRecommendations:");
console.log(
  "- If any are missing, set them in your hosting environment (Vercel, etc.).",
);
console.log(
  "- Email sends are skipped unless RESEND_API_KEY + RESEND_FROM_EMAIL are configured.",
);

process.exit(0);
