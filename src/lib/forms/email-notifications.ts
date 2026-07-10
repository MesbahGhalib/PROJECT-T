import "server-only";

import { publicCompanyProfile } from "@/config/company";
import { sendTenantEmailNotification } from "@/lib/integrations/email";
import type {
  ContactMessageInput,
  DemoRequestInput,
  WaitlistInput,
} from "@/lib/validations";

const notificationRecipients = Array.from(
  new Set([
    publicCompanyProfile.publicEmail,
    publicCompanyProfile.businessEmail,
  ]),
);

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatLabel(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function buildNotificationBody(input: {
  title: string;
  recordId: string;
  fields: Record<string, string | null | undefined>;
}) {
  const entries = Object.entries(input.fields).filter(([, value]) =>
    Boolean(value?.trim()),
  );
  const text = [
    input.title,
    "",
    `Record ID: ${input.recordId}`,
    ...entries.map(([key, value]) => `${formatLabel(key)}: ${value}`),
  ].join("\n");

  const rows = entries
    .map(
      ([key, value]) => `
        <tr>
          <th align="left" style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(
            formatLabel(key),
          )}</th>
          <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(
            value ?? "",
          )}</td>
        </tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0f172a;line-height:1.5;">
      <h1 style="font-size:20px;margin:0 0 12px;">${escapeHtml(input.title)}</h1>
      <p style="margin:0 0 16px;color:#475569;">Record ID: ${escapeHtml(input.recordId)}</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e2e8f0;">
        ${rows}
      </table>
    </div>`;

  return { text, html };
}

async function notifyRecipients(input: {
  organizationId?: string;
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}) {
  await Promise.allSettled(
    notificationRecipients.map((recipientEmail) =>
      sendTenantEmailNotification({
        organizationId: input.organizationId,
        recipientEmail,
        subject: input.subject,
        text: input.text,
        html: input.html,
        replyTo: input.replyTo,
      }),
    ),
  );
}

export async function notifyWaitlistSubmission(input: {
  id: string;
  values: Omit<WaitlistInput, "honeypot" | "turnstileToken">;
  organizationId?: string | null;
}) {
  const { text, html } = buildNotificationBody({
    title: "New early access request",
    recordId: input.id,
    fields: {
      name: input.values.name,
      email: input.values.email,
      business_type: input.values.business_type,
      website: input.values.website,
      message: input.values.message,
    },
  });

  await notifyRecipients({
    organizationId: input.organizationId ?? undefined,
    subject: "[WebMayestro] New early access request",
    text,
    html,
    replyTo: input.values.email,
  });
}

export async function notifyDemoRequestSubmission(input: {
  id: string;
  values: Omit<DemoRequestInput, "honeypot" | "turnstileToken">;
  organizationId?: string | null;
}) {
  const { text, html } = buildNotificationBody({
    title: "New demo request",
    recordId: input.id,
    fields: {
      name: input.values.name,
      email: input.values.email,
      company: input.values.company,
      business_type: input.values.business_type,
      use_case: input.values.use_case,
      preferred_time: input.values.preferred_time,
    },
  });

  await notifyRecipients({
    organizationId: input.organizationId ?? undefined,
    subject: "[WebMayestro] New demo request",
    text,
    html,
    replyTo: input.values.email,
  });
}

export async function notifyContactSubmission(input: {
  id: string;
  values: Omit<ContactMessageInput, "honeypot" | "turnstileToken">;
  organizationId?: string | null;
}) {
  const { text, html } = buildNotificationBody({
    title: "New contact message",
    recordId: input.id,
    fields: {
      name: input.values.name,
      email: input.values.email,
      subject: input.values.subject,
      message: input.values.message,
    },
  });

  await notifyRecipients({
    organizationId: input.organizationId ?? undefined,
    subject: `[WebMayestro] ${input.values.subject}`,
    text,
    html,
    replyTo: input.values.email,
  });
}
