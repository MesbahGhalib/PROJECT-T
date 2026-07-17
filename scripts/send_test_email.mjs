#!/usr/bin/env node
/* Send a single test email using Resend API. */
if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
  console.error("Missing RESEND_API_KEY or RESEND_FROM_EMAIL");
  process.exit(1);
}

const key = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM_EMAIL;
const to = process.argv[2] || "creativewebmayestro@gmail.com";

async function main() {
  const payload = {
    from,
    to,
    subject: "WebMayestro — test email",
    html: `<p>This is an automated test email from WebMayestro sent at ${new Date().toISOString()}.</p>`,
  };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  console.log("resend status", res.status);
  console.log("response", data);
  process.exit(res.ok ? 0 : 2);
}

main().catch((err) => {
  console.error("error sending test email", err);
  process.exit(2);
});
