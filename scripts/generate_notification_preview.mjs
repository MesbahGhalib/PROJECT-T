#!/usr/bin/env node
/* Generate a preview of the tenant notification email and save to test-results/emails/ */
import fs from "fs";
import path from "path";

const outDir = path.resolve(process.cwd(), "test-results", "emails");
fs.mkdirSync(outDir, { recursive: true });

async function build() {
  // Attempt to import the project's email builder. Fall back to a simple template.
  let html = "";
  try {
    const mod = await import("../src/lib/forms/email-notifications.js");
    if (mod && mod.buildTenantNotificationHtml) {
      html = mod.buildTenantNotificationHtml({
        recipientName: "WebMayestro",
        submission: {
          name: "Demo User",
          email: "demo@example.com",
          message:
            "This is a preview of an automated notification for Namecheap forwarding.",
        },
      });
    }
  } catch {
    // ignore and use fallback
  }

  if (!html) {
    html = `
      <html><body>
      <h1>WebMayestro Notification Preview</h1>
      <p>This is a preview email that would be sent to the owner when a demo request is received.</p>
      <pre>${JSON.stringify({ name: "Demo User", email: "demo@example.com", message: "Preview" }, null, 2)}</pre>
      </body></html>
    `;
  }

  const file = path.join(outDir, `notification-preview-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  console.log("Wrote preview to", file);
}

build().catch((err) => {
  console.error("Failed to build preview", err);
  process.exit(2);
});
