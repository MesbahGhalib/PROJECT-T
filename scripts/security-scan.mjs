import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const roots = ["src", "public", ".next/static"];
const textExtensions = new Set([
  ".js",
  ".mjs",
  ".html",
  ".json",
  ".txt",
  ".map",
  ".tsx",
  ".css",
]);
const forbiddenNames = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "TURNSTILE_SECRET_KEY",
  "FORM_ABUSE_SECRET",
  "N8N_WEBHOOK_SECRET",
  "RESEND_API_KEY",
  "EXTERNAL_AI_API_KEY",
  "LUMI_NVIDIA_API_KEY",
  "LUMI_OPENROUTER_API_KEY",
  "LUMI_COMPATIBLE_API_KEY",
  "LUMI_N8N_WEBHOOK_SECRET",
];
const configuredSecrets = forbiddenNames
  .map((name) => process.env[name])
  .filter((value) => typeof value === "string" && value.length >= 8);
const findings = [];

function scan(path) {
  if (!existsSync(path)) return;
  const stat = statSync(path);
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) scan(join(path, entry));
    return;
  }
  if (!textExtensions.has(extname(path))) return;
  const content = readFileSync(path, "utf8");
  for (const secret of configuredSecrets) {
    if (content.includes(secret))
      findings.push(`${path}: configured secret value`);
  }
  if (
    path.startsWith(".next/static") ||
    path.startsWith("src") ||
    path.startsWith("public")
  ) {
    for (const name of forbiddenNames) {
      if (content.includes(name))
        findings.push(`${path}: server-only key name ${name}`);
    }
  }
}

for (const root of roots) scan(root);
if (findings.length) {
  console.error(findings.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    "Secret scan passed: no configured secrets or server-only key names in public artifacts.",
  );
}
