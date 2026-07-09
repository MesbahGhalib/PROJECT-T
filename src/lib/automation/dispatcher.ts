import "server-only";

import { logAutomationDeliveryAttempt } from "@/lib/automation/audit-log";
import type { AutomationEvent } from "@/lib/automation/events";
import { resolveTenantAutomationDispatchSettings } from "@/lib/automation/settings";
import {
  createAutomationHeaders,
  sanitizeAutomationError,
} from "@/lib/automation/signing";
import { env } from "@/lib/env";

export type DispatchAutomationResult = {
  status: "sent" | "failed" | "skipped";
  attempts: number;
  destination: string;
  error?: string;
};

function isAutomationEnabled(raw: string | undefined) {
  const value = (raw ?? "").trim().toLowerCase();
  return value === "1" || value === "true" || value === "yes" || value === "on";
}

function getDestination(baseUrl: string) {
  return `${baseUrl.replace(/\/$/, "")}/events`;
}

function getFallbackDispatchSettings() {
  return {
    automation_enabled: isAutomationEnabled(env.N8N_ENABLE_AUTOMATION),
    webhook_base_url: env.N8N_WEBHOOK_BASE_URL.trim(),
    source: env.N8N_WEBHOOK_BASE_URL.trim()
      ? ("environment" as const)
      : ("missing" as const),
  };
}

export async function dispatchAutomationEvent(
  event: AutomationEvent,
  options?: {
    baseUrl?: string;
    secret?: string;
    enabled?: string;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
    logImpl?: typeof logAutomationDeliveryAttempt;
  },
): Promise<DispatchAutomationResult> {
  const baseUrl = options?.baseUrl ?? env.N8N_WEBHOOK_BASE_URL;
  const secret = options?.secret ?? env.N8N_WEBHOOK_SECRET;
  const timeoutMs = options?.timeoutMs ?? 5_000;
  const fetchImpl = options?.fetchImpl ?? fetch;
  const logImpl = options?.logImpl ?? logAutomationDeliveryAttempt;
  const tenantSettings =
    (await resolveTenantAutomationDispatchSettings(
      event.context?.organization_id,
    )) ?? getFallbackDispatchSettings();
  const destinationBaseUrl =
    options?.baseUrl ?? tenantSettings.webhook_base_url ?? baseUrl;
  const destination = getDestination(
    destinationBaseUrl || "https://automation-disabled.local",
  );
  const effectiveEnabled =
    options?.enabled ?? (tenantSettings.automation_enabled ? "true" : "false");

  if (!isAutomationEnabled(effectiveEnabled)) {
    await logImpl({
      event,
      destination,
      status: "skipped",
      attempts: 0,
      lastError: "automation_disabled",
    });
    return { status: "skipped", attempts: 0, destination };
  }

  if (!destinationBaseUrl || !secret) {
    await logImpl({
      event,
      destination,
      status: "skipped",
      attempts: 0,
      lastError: "automation_configuration_missing",
    });
    return { status: "skipped", attempts: 0, destination };
  }

  const headers = createAutomationHeaders({ event, secret });
  const startedAt = Date.now();

  try {
    const response = await fetchImpl(destination, {
      method: "POST",
      headers,
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });

    if (!response.ok) {
      const statusError = `n8n_http_${response.status}`;
      await logImpl({
        event,
        destination,
        status: "failed",
        attempts: 1,
        lastError: statusError,
      });

      console.warn("Automation dispatch failed", {
        event_id: event.event_id,
        event_type: event.event_type,
        dispatch_status: "failed",
        attempt_count: 1,
        latency_ms: Date.now() - startedAt,
        error_class: statusError,
      });

      return {
        status: "failed",
        attempts: 1,
        destination,
        error: statusError,
      };
    }

    const sentAt = new Date().toISOString();
    await logImpl({
      event,
      destination,
      status: "sent",
      attempts: 1,
      sentAt,
    });

    console.info("Automation dispatch sent", {
      event_id: event.event_id,
      event_type: event.event_type,
      dispatch_status: "sent",
      attempt_count: 1,
      latency_ms: Date.now() - startedAt,
    });

    return { status: "sent", attempts: 1, destination };
  } catch (error) {
    const errorMessage = sanitizeAutomationError(
      error instanceof Error ? error.message : "unknown_dispatch_error",
      [secret],
    ).slice(0, 500);

    await logImpl({
      event,
      destination,
      status: "failed",
      attempts: 1,
      lastError: errorMessage,
    });

    console.warn("Automation dispatch failed", {
      event_id: event.event_id,
      event_type: event.event_type,
      dispatch_status: "failed",
      attempt_count: 1,
      latency_ms: Date.now() - startedAt,
      error_class: errorMessage,
    });

    return {
      status: "failed",
      attempts: 1,
      destination,
      error: errorMessage,
    };
  }
}
