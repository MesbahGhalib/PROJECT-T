"use client";

import { Button } from "@/components/ui/button";
import {
  CRM_LEAD_STATUSES,
  type CrmLead,
  type CrmLeadStatus,
} from "@/lib/crm-types";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { updateCrmLeadStatusAction } from "./actions";

function labelForStatus(status: CrmLeadStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function labelForSource(source: CrmLead["source_table"]) {
  return source.replace(/_/g, " ");
}

export function CrmInbox({ leads }: { leads: CrmLead[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  function updateLead(leadId: string, status: CrmLeadStatus) {
    setUpdatingId(leadId);
    setMessage("");
    startTransition(async () => {
      const result = await updateCrmLeadStatusAction({ leadId, status });
      setMessage(result.message);
      setUpdatingId(null);
      if (result.success) {
        router.refresh();
      }
    });
  }

  if (leads.length === 0) {
    return (
      <div className="text-muted-foreground py-10 text-center text-sm">
        No inbound leads yet. New website submissions will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {message ? (
        <p role="status" className="text-sm">
          {message}
        </p>
      ) : null}
      <div className="divide-border overflow-hidden rounded-lg border">
        {leads.map((lead) => (
          <article
            key={lead.id}
            className="bg-card grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_11rem] lg:items-start"
          >
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-foreground text-sm font-semibold">
                  {lead.customer_name}
                </h2>
                <span className="bg-muted text-muted-foreground rounded px-2 py-0.5 text-xs capitalize">
                  {labelForSource(lead.source_table)}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                {[lead.email, lead.company, lead.business_type]
                  .filter(Boolean)
                  .join(" | ")}
              </p>
              {lead.subject ? (
                <p className="text-foreground text-sm font-medium">
                  {lead.subject}
                </p>
              ) : null}
              {lead.message ? (
                <p className="text-muted-foreground max-w-3xl text-sm leading-6 whitespace-pre-wrap">
                  {lead.message}
                </p>
              ) : null}
              <p className="text-muted-foreground text-xs">
                Received {new Date(lead.created_at).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
              <label className="sr-only" htmlFor={`status-${lead.id}`}>
                Lead status for {lead.customer_name}
              </label>
              <select
                id={`status-${lead.id}`}
                defaultValue={lead.status}
                disabled={isPending && updatingId === lead.id}
                onChange={(event) =>
                  updateLead(lead.id, event.target.value as CrmLeadStatus)
                }
                className="border-input bg-background h-9 min-w-32 rounded-md border px-3 text-sm"
              >
                {CRM_LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {labelForStatus(status)}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={isPending && updatingId === lead.id}
                onClick={() => updateLead(lead.id, "contacted")}
              >
                {updatingId === lead.id ? "Saving..." : "Mark contacted"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
