"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useActionState } from "react";
import {
  sendTenantAutomationTestAction,
  updateTenantAutomationSettingsAction,
} from "./actions";
import {
  defaultTenantAutomationSettingsState,
  type TenantAutomationSettingsState,
} from "./state";

interface TenantAutomationSettingsFormProps {
  initialWebhookBaseUrl: string;
  initialAutomationEnabled: boolean;
  billingPlanLabel: string;
}

export function TenantAutomationSettingsForm({
  initialWebhookBaseUrl,
  initialAutomationEnabled,
  billingPlanLabel,
}: TenantAutomationSettingsFormProps) {
  const [state, formAction, pending] = useActionState(
    updateTenantAutomationSettingsAction,
    defaultTenantAutomationSettingsState satisfies TenantAutomationSettingsState,
  );

  const [testState, testAction, testPending] = useActionState(
    sendTenantAutomationTestAction,
    defaultTenantAutomationSettingsState satisfies TenantAutomationSettingsState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="webhookBaseUrl"
          className="text-foreground text-sm font-medium"
        >
          Webhook base URL
        </label>
        <Input
          id="webhookBaseUrl"
          name="webhookBaseUrl"
          placeholder="https://hooks.example.com/webhook"
          defaultValue={initialWebhookBaseUrl}
        />
        <p className="text-muted-foreground text-xs leading-5">
          Stored only on the server for this organization. The signing secret
          remains server-managed and is never entered here.
        </p>
        <p className="text-muted-foreground text-xs leading-5">
          Active plan: {billingPlanLabel}
        </p>
      </div>

      <label className="border-border/70 bg-card/60 flex items-start gap-3 rounded-2xl border p-4 text-sm">
        <input
          name="automationEnabled"
          type="checkbox"
          defaultChecked={initialAutomationEnabled}
          className="border-border mt-1 size-4 rounded"
        />
        <span>
          <span className="text-foreground block font-medium">
            Enable automation dispatch
          </span>
          <span className="text-muted-foreground block text-xs leading-5">
            Tenant dispatch uses this toggle together with the signed webhook
            configuration.
          </span>
        </span>
      </label>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save settings"}
      </Button>

      <Button
        type="button"
        onClick={() => testAction()}
        variant="secondary"
        disabled={testPending}
      >
        {testPending ? "Sending test..." : "Send test event"}
      </Button>

      {state.message ? (
        <p
          role="status"
          className={`text-sm ${
            state.success
              ? "text-green-700 dark:text-green-300"
              : "text-destructive"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      {testState.message ? (
        <p
          role="status"
          className={`text-sm ${
            testState.success
              ? "text-green-700 dark:text-green-300"
              : "text-destructive"
          }`}
        >
          {testState.message}
        </p>
      ) : null}
    </form>
  );
}
