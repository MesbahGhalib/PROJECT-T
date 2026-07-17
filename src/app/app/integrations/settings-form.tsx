"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useActionState } from "react";
import {
  sendTenantIntegrationTestEmailAction,
  updateTenantEmailIntegrationAction,
} from "./actions";
import {
  defaultTenantIntegrationSettingsState,
  type TenantIntegrationSettingsState,
} from "./state";

interface TenantEmailIntegrationFormProps {
  initialEnabled: boolean;
  initialFromEmail: string;
  initialReplyToEmail: string;
  initialNotificationEmail: string;
}

export function TenantEmailIntegrationForm({
  initialEnabled,
  initialFromEmail,
  initialReplyToEmail,
  initialNotificationEmail,
}: TenantEmailIntegrationFormProps) {
  const [state, formAction, pending] = useActionState(
    updateTenantEmailIntegrationAction,
    defaultTenantIntegrationSettingsState satisfies TenantIntegrationSettingsState,
  );
  const [testState, testAction, testPending] = useActionState(
    sendTenantIntegrationTestEmailAction,
    defaultTenantIntegrationSettingsState satisfies TenantIntegrationSettingsState,
  );

  return (
    <div className="space-y-5">
      <form action={formAction} className="space-y-5">
        <label className="border-border/70 bg-card/60 flex items-start gap-3 rounded-2xl border p-4 text-sm">
          <input
            name="enabled"
            type="checkbox"
            defaultChecked={initialEnabled}
            className="border-border mt-1 size-4 rounded"
          />
          <span>
            <span className="text-foreground block font-medium">
              Enable email integration
            </span>
            <span className="text-muted-foreground block text-xs leading-5">
              Tenant email sends are disabled until you explicitly opt in.
            </span>
          </span>
        </label>

        <div className="space-y-2">
          <label
            htmlFor="fromEmail"
            className="text-foreground text-sm font-medium"
          >
            From email
          </label>
          <Input
            id="fromEmail"
            name="fromEmail"
            defaultValue={initialFromEmail}
            placeholder="WebMayestro <noreply@example.com>"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="replyToEmail"
            className="text-foreground text-sm font-medium"
          >
            Reply-to email
          </label>
          <Input
            id="replyToEmail"
            name="replyToEmail"
            defaultValue={initialReplyToEmail}
            placeholder="support@example.com"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="notificationEmail"
            className="text-foreground text-sm font-medium"
          >
            Notification email
          </label>
          <Input
            id="notificationEmail"
            name="notificationEmail"
            defaultValue={initialNotificationEmail}
            placeholder="alerts@example.com"
          />
        </div>

        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save email integration"}
        </Button>

        {state.message ? (
          <p
            role="status"
            className={`text-sm ${state.success ? "text-green-700 dark:text-green-300" : "text-destructive"}`}
          >
            {state.message}
          </p>
        ) : null}
      </form>

      <div className="border-border/70 bg-card/50 space-y-3 rounded-2xl border p-4">
        <p className="text-foreground text-sm font-medium">Send test email</p>
        <p className="text-muted-foreground text-xs leading-5">
          Sends a tenant-scoped integration test email to the configured
          notification email.
        </p>
        <form action={testAction}>
          <Button type="submit" variant="secondary" disabled={testPending}>
            {testPending ? "Sending..." : "Send test email"}
          </Button>
        </form>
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
      </div>
    </div>
  );
}
