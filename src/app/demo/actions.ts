"use server";

import { getCurrentOrganizationId } from "@/lib/auth/organization";
import { dispatchAutomationEvent } from "@/lib/automation/dispatcher";
import { createAutomationEvent } from "@/lib/automation/events";
import {
  isAllowedNonSensitiveText,
  SENSITIVE_DATA_GUARDRAIL_MESSAGE,
} from "@/lib/compliance-guardrails";
import type { BusinessType } from "@/lib/demo-ai";
import { getDemoAIProvider } from "@/lib/demo-ai/provider";
import { clearDemoSession, getOrCreateDemoSessionId } from "@/lib/demo-session";
import {
  addLocalDemoAppointment,
  addLocalDemoFollowup,
  addLocalDemoLead,
} from "@/lib/demo-store";
import { env } from "@/lib/env";
import {
  notifyDemoAppointmentSubmission,
  notifyDemoInquirySubmission,
} from "@/lib/forms/email-notifications";
import { createServiceClient } from "@/lib/supabase";
import type { DemoAppointment, DemoFollowup, DemoLead } from "@/lib/types";
import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const submitInquirySchema = z.object({
  customerName: z.string().min(1, "Name is required").max(100),
  email: z.string().email().max(255).optional().or(z.literal("")),
  phone: z.string().max(20).optional().or(z.literal("")),
  message: z
    .string()
    .min(1, "Message is required")
    .max(2000)
    .refine(isAllowedNonSensitiveText, {
      message: SENSITIVE_DATA_GUARDRAIL_MESSAGE,
    }),
  businessType: z.enum([
    "clinic",
    "salon",
    "coaching-center",
    "repair-shop",
    "real-estate",
  ]),
  honeypot: z.string().max(0, "Invalid submission"),
});

const bookAppointmentSchema = z.object({
  leadId: z.string().uuid(),
  appointmentDate: z.string(),
  appointmentTime: z.string(),
  service: z
    .string()
    .min(1, "Service is required")
    .refine(isAllowedNonSensitiveText, {
      message: SENSITIVE_DATA_GUARDRAIL_MESSAGE,
    }),
  honeypot: z.string().max(0, "Invalid submission"),
});

export async function submitDemoInquiry(
  prevState: unknown,
  formData: FormData,
) {
  try {
    if (!env.isDurableDemoPersistenceAvailable) {
      return {
        success: false,
        error: "Interactive demo setup is required for this deployment.",
      };
    }

    // Honeypot check
    const honeypot = formData.get("honeypot") as string;
    if (honeypot) {
      return { success: false, error: "Invalid submission" };
    }

    const validated = submitInquirySchema.safeParse({
      customerName: formData.get("customerName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      businessType: formData.get("businessType"),
      honeypot,
    });

    if (!validated.success) {
      return {
        success: false,
        error: "Validation failed",
        fieldErrors: validated.error.format(),
      };
    }

    const { honeypot: _, ...data } = validated.data;
    const sessionId = await getOrCreateDemoSessionId();
    const organizationId = await getCurrentOrganizationId();

    // Generate deterministic response
    const response = await getDemoAIProvider().generateResponse({
      ...data,
      businessType: data.businessType as BusinessType,
    });

    // Persist to Supabase (if configured)
    let leadId = randomUUID();
    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { data: insertResult, error } = await supabase
        .from("demo_leads")
        .insert({
          id: leadId,
          demo_session_id: sessionId,
          organization_id: organizationId,
          customer_name: data.customerName,
          email: data.email || null,
          phone: data.phone || null,
          service_needed: data.message,
          business_type: data.businessType,
          status: "new",
          source: "demo",
        })
        .select("id")
        .single();

      if (error) throw new Error("Unable to save the demo inquiry.");
      if (insertResult) {
        leadId = insertResult.id;
      }
    } else {
      const now = new Date().toISOString();
      addLocalDemoLead(sessionId, {
        id: leadId,
        demo_session_id: sessionId,
        customer_name: data.customerName,
        email: data.email || undefined,
        phone: data.phone || undefined,
        service_needed: data.message,
        business_type: data.businessType,
        status: "new",
        source: "demo",
        created_at: now,
        updated_at: now,
      } satisfies DemoLead);
    }

    revalidatePath("/demo");

    try {
      await notifyDemoInquirySubmission({
        id: leadId,
        values: data,
        organizationId,
        sessionId,
      });
    } catch {
      // Email notification is non-blocking; the saved lead remains the source of truth.
    }

    try {
      await dispatchAutomationEvent(
        createAutomationEvent({
          eventType: "demo_lead.created",
          sourceTable: "demo_leads",
          sourceId: leadId,
          context: {
            demo_session_id: sessionId,
            ...(organizationId ? { organization_id: organizationId } : {}),
          },
          payload: {
            id: leadId,
            business_type: data.businessType,
            has_email: Boolean(data.email),
          },
        }),
      );
    } catch {
      // Dispatch is intentionally non-blocking for the user workflow.
    }

    return {
      success: true,
      data: {
        leadId,
        response,
      },
    };
  } catch (err) {
    console.error("Demo inquiry error:", err);
    return { success: false, error: "Something went wrong" };
  }
}

export async function bookDemoAppointment(
  prevState: unknown,
  formData: FormData,
) {
  try {
    if (!env.isDurableDemoPersistenceAvailable) {
      return {
        success: false,
        error: "Interactive demo setup is required for this deployment.",
      };
    }

    const honeypot = formData.get("honeypot") as string;
    if (honeypot) {
      return { success: false, error: "Invalid submission" };
    }

    const validated = bookAppointmentSchema.safeParse({
      leadId: formData.get("leadId"),
      appointmentDate: formData.get("appointmentDate"),
      appointmentTime: formData.get("appointmentTime"),
      service: formData.get("service"),
      honeypot,
    });

    if (!validated.success) {
      return {
        success: false,
        error: "Validation failed",
        fieldErrors: validated.error.format(),
      };
    }

    const { honeypot: _, ...data } = validated.data;
    const sessionId = await getOrCreateDemoSessionId();
    const organizationId = await getCurrentOrganizationId();
    const appointmentId = randomUUID();
    const followupId = randomUUID();

    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { error } = await supabase.from("demo_appointments").insert({
        id: appointmentId,
        demo_session_id: sessionId,
        organization_id: organizationId,
        lead_id: data.leadId,
        appointment_date: data.appointmentDate,
        appointment_time: data.appointmentTime,
        service: data.service,
        status: "scheduled",
      });
      if (error) throw new Error("Unable to save the appointment.");
    } else {
      const now = new Date().toISOString();
      addLocalDemoAppointment(sessionId, {
        id: appointmentId,
        demo_session_id: sessionId,
        organization_id: organizationId ?? undefined,
        lead_id: data.leadId,
        appointment_date: data.appointmentDate,
        appointment_time: data.appointmentTime,
        service: data.service,
        status: "scheduled",
        created_at: now,
        updated_at: now,
      } satisfies DemoAppointment);
    }

    // Generate follow-up
    const followup = await getDemoAIProvider().generateFollowup(
      data.leadId,
      new Date(`${data.appointmentDate}T${data.appointmentTime}`),
    );

    if (env.isSupabaseConfigured) {
      const supabase = createServiceClient();
      const { error } = await supabase.from("demo_followups").insert({
        id: followupId,
        demo_session_id: sessionId,
        organization_id: organizationId,
        lead_id: data.leadId,
        type: followup.type,
        message: followup.message,
        status: "pending",
        created_at: new Date().toISOString(),
      });
      if (error) throw new Error("Unable to save the follow-up.");
    } else {
      addLocalDemoFollowup(sessionId, {
        id: followupId,
        demo_session_id: sessionId,
        organization_id: organizationId ?? undefined,
        lead_id: data.leadId,
        type: followup.type,
        message: followup.message,
        status: "pending",
        created_at: new Date().toISOString(),
      } satisfies DemoFollowup);
    }

    try {
      await notifyDemoAppointmentSubmission({
        id: appointmentId,
        values: {
          leadId: data.leadId,
          appointmentDate: data.appointmentDate,
          appointmentTime: data.appointmentTime,
          service: data.service,
          sessionId,
        },
        organizationId,
      });
    } catch {
      // Email notification is non-blocking; the saved appointment remains the source of truth.
    }

    try {
      await dispatchAutomationEvent(
        createAutomationEvent({
          eventType: "appointment.booked",
          sourceTable: "demo_appointments",
          sourceId: appointmentId,
          context: {
            demo_session_id: sessionId,
            ...(organizationId ? { organization_id: organizationId } : {}),
          },
          payload: {
            id: appointmentId,
            lead_id: data.leadId,
            appointment_date: data.appointmentDate,
            appointment_time: data.appointmentTime,
          },
        }),
      );
      await dispatchAutomationEvent(
        createAutomationEvent({
          eventType: "followup.created",
          sourceTable: "demo_followups",
          sourceId: followupId,
          context: {
            demo_session_id: sessionId,
            ...(organizationId ? { organization_id: organizationId } : {}),
          },
          payload: {
            id: followupId,
            lead_id: data.leadId,
            type: followup.type,
            status: "pending",
          },
        }),
      );
    } catch {
      // Dispatch is intentionally non-blocking for the user workflow.
    }

    revalidatePath("/demo");
    revalidatePath("/dashboard-demo");

    return {
      success: true,
      data: { appointmentId, followup },
    };
  } catch (err) {
    console.error("Demo appointment error:", err);
    return { success: false, error: "Something went wrong" };
  }
}

export async function resetDemo() {
  try {
    await clearDemoSession();
    revalidatePath("/demo");
    revalidatePath("/dashboard-demo");
    return { success: true };
  } catch (err) {
    console.error("Demo reset error:", err);
    return { success: false, error: "Failed to reset demo" };
  }
}
