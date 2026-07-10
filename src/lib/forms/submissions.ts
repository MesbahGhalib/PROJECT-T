import "server-only";

import { getSubmissionOrganizationId } from "@/lib/auth/organization";
import { dispatchAutomationEvent } from "@/lib/automation/dispatcher";
import { createAutomationEvent } from "@/lib/automation/events";
import { env } from "@/lib/env";
import {
  notifyContactSubmission,
  notifyDemoRequestSubmission,
  notifyWaitlistSubmission,
} from "@/lib/forms/email-notifications";
import { assessFormSubmission } from "@/lib/forms/protection";
import { createServiceClient } from "@/lib/supabase";
import type {
  ContactMessageInput,
  DemoRequestInput,
  WaitlistInput,
} from "@/lib/validations";

export type SubmissionErrorCode =
  | "invalid_request"
  | "rate_limited"
  | "turnstile_failed"
  | "setup_required"
  | "temporary_error";

export type SubmissionOutcome =
  | { success: true; id: string | null; duplicate: boolean }
  | { success: false; code: SubmissionErrorCode };

function isDuplicateError(error: { code?: string } | null) {
  return error?.code === "23505";
}

async function guardSubmission(
  kind: "waitlist" | "demo-request" | "contact",
  normalizedValues: readonly string[],
  turnstileToken?: string,
) {
  if (!env.isSupabaseConfigured) {
    return { ok: false, reason: "setup_required" } as const;
  }

  return assessFormSubmission({ kind, normalizedValues, turnstileToken });
}

export async function createWaitlistSubmission(
  input: WaitlistInput,
): Promise<SubmissionOutcome> {
  const protection = await guardSubmission(
    "waitlist",
    [
      input.name,
      input.email,
      input.business_type,
      input.website ?? "",
      input.message ?? "",
    ],
    input.turnstileToken,
  );

  if (!protection.ok) {
    return { success: false, code: protection.reason };
  }

  const { honeypot: _, turnstileToken: __, ...values } = input;
  const organizationId = await getSubmissionOrganizationId();
  const { data, error } = await createServiceClient()
    .from("waitlist")
    .insert({
      ...values,
      submission_fingerprint: protection.fingerprint,
      organization_id: organizationId,
    })
    .select("id")
    .single();

  if (isDuplicateError(error)) {
    return { success: true, id: null, duplicate: true };
  }
  if (error || !data) {
    return { success: false, code: "temporary_error" };
  }

  try {
    await notifyWaitlistSubmission({
      id: data.id,
      values,
      organizationId,
    });
  } catch {
    // Email notification is non-blocking; the Supabase record is the source of truth.
  }

  try {
    await dispatchAutomationEvent(
      createAutomationEvent({
        eventType: "waitlist.created",
        sourceTable: "waitlist",
        sourceId: data.id,
        payload: {
          id: data.id,
          email: values.email,
          business_type: values.business_type,
        },
        context: organizationId
          ? { organization_id: organizationId }
          : undefined,
      }),
    );
  } catch {
    // Dispatch is intentionally non-blocking for the user workflow.
  }

  return { success: true, id: data.id, duplicate: false };
}

export async function createDemoRequestSubmission(
  input: DemoRequestInput,
): Promise<SubmissionOutcome> {
  const protection = await guardSubmission(
    "demo-request",
    [
      input.name,
      input.email,
      input.company ?? "",
      input.business_type,
      input.use_case,
      input.preferred_time ?? "",
    ],
    input.turnstileToken,
  );

  if (!protection.ok) {
    return { success: false, code: protection.reason };
  }

  const { honeypot: _, turnstileToken: __, ...values } = input;
  const organizationId = await getSubmissionOrganizationId();
  const { data, error } = await createServiceClient()
    .from("demo_requests")
    .insert({
      ...values,
      submission_fingerprint: protection.fingerprint,
      organization_id: organizationId,
    })
    .select("id")
    .single();

  if (isDuplicateError(error)) {
    return { success: true, id: null, duplicate: true };
  }
  if (error || !data) {
    return { success: false, code: "temporary_error" };
  }

  try {
    await notifyDemoRequestSubmission({
      id: data.id,
      values,
      organizationId,
    });
  } catch {
    // Email notification is non-blocking; the Supabase record is the source of truth.
  }

  try {
    await dispatchAutomationEvent(
      createAutomationEvent({
        eventType: "demo_request.created",
        sourceTable: "demo_requests",
        sourceId: data.id,
        payload: {
          id: data.id,
          email: values.email,
          business_type: values.business_type,
        },
        context: organizationId
          ? { organization_id: organizationId }
          : undefined,
      }),
    );
  } catch {
    // Dispatch is intentionally non-blocking for the user workflow.
  }

  return { success: true, id: data.id, duplicate: false };
}

export async function createContactSubmission(
  input: ContactMessageInput,
): Promise<SubmissionOutcome> {
  const protection = await guardSubmission(
    "contact",
    [input.name, input.email, input.subject, input.message],
    input.turnstileToken,
  );

  if (!protection.ok) {
    return { success: false, code: protection.reason };
  }

  const { honeypot: _, turnstileToken: __, ...values } = input;
  const organizationId = await getSubmissionOrganizationId();
  const { data, error } = await createServiceClient()
    .from("contact_messages")
    .insert({
      ...values,
      submission_fingerprint: protection.fingerprint,
      organization_id: organizationId,
    })
    .select("id")
    .single();

  if (isDuplicateError(error)) {
    return { success: true, id: null, duplicate: true };
  }
  if (error || !data) {
    return { success: false, code: "temporary_error" };
  }

  try {
    await notifyContactSubmission({
      id: data.id,
      values,
      organizationId,
    });
  } catch {
    // Email notification is non-blocking; the Supabase record is the source of truth.
  }

  try {
    await dispatchAutomationEvent(
      createAutomationEvent({
        eventType: "contact_message.created",
        sourceTable: "contact_messages",
        sourceId: data.id,
        payload: {
          id: data.id,
          email: values.email,
          subject: values.subject,
        },
        context: organizationId
          ? { organization_id: organizationId }
          : undefined,
      }),
    );
  } catch {
    // Dispatch is intentionally non-blocking for the user workflow.
  }

  return { success: true, id: data.id, duplicate: false };
}
