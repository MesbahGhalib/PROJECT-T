"use server";

import { revalidatePath } from "next/cache";
import type { z } from "zod";

import {
  createContactSubmission,
  createDemoRequestSubmission,
  createWaitlistSubmission,
  type SubmissionErrorCode,
} from "@/lib/forms/submissions";
import {
  contactMessageSchema,
  demoRequestSchema,
  waitlistSchema,
  type ContactMessageInput,
  type DemoRequestInput,
  type WaitlistInput,
} from "@/lib/validations";

type FormInput = WaitlistInput | DemoRequestInput | ContactMessageInput;

export type FormActionResult =
  | {
      success: true;
      data: { id: string | null; duplicate: boolean };
    }
  | {
      success: false;
      code: SubmissionErrorCode | "validation_failed";
      error: string;
      fieldErrors?: z.ZodFormattedError<FormInput>;
    };

const submissionErrorMessages: Record<SubmissionErrorCode, string> = {
  invalid_request: "The request could not be verified. Refresh and try again.",
  rate_limited: "Too many attempts. Please wait ten minutes and try again.",
  turnstile_failed: "Complete the spam check and try again.",
  setup_required:
    "Submissions are unavailable until Supabase and spam-protection setup is complete.",
  temporary_error: "The submission service is temporarily unavailable.",
};

function failedSubmission(code: SubmissionErrorCode): FormActionResult {
  return { success: false, code, error: submissionErrorMessages[code] };
}

export async function submitWaitlist(
  input: WaitlistInput,
): Promise<FormActionResult> {
  const validated = waitlistSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      code: "validation_failed",
      error: "Check the highlighted fields and try again.",
      fieldErrors: validated.error.format(),
    };
  }

  let result;
  try {
    result = await createWaitlistSubmission(validated.data);
  } catch {
    return failedSubmission("temporary_error");
  }
  if (!result.success) {
    return failedSubmission(result.code);
  }

  revalidatePath("/beta");
  return {
    success: true,
    data: { id: result.id, duplicate: result.duplicate },
  };
}

export async function submitDemoRequest(
  input: DemoRequestInput,
): Promise<FormActionResult> {
  const validated = demoRequestSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      code: "validation_failed",
      error: "Check the highlighted fields and try again.",
      fieldErrors: validated.error.format(),
    };
  }

  let result;
  try {
    result = await createDemoRequestSubmission(validated.data);
  } catch {
    return failedSubmission("temporary_error");
  }
  if (!result.success) {
    return failedSubmission(result.code);
  }

  revalidatePath("/demo");
  return {
    success: true,
    data: { id: result.id, duplicate: result.duplicate },
  };
}

export async function submitContactMessage(
  input: ContactMessageInput,
): Promise<FormActionResult> {
  const validated = contactMessageSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      code: "validation_failed",
      error: "Check the highlighted fields and try again.",
      fieldErrors: validated.error.format(),
    };
  }

  let result;
  try {
    result = await createContactSubmission(validated.data);
  } catch {
    return failedSubmission("temporary_error");
  }
  if (!result.success) {
    return failedSubmission(result.code);
  }

  revalidatePath("/contact");
  return {
    success: true,
    data: { id: result.id, duplicate: result.duplicate },
  };
}
