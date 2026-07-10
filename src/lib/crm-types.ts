export const CRM_LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "booked",
  "closed",
  "lost",
] as const;

export type CrmLeadStatus = (typeof CRM_LEAD_STATUSES)[number];

export interface CrmLead {
  id: string;
  organization_id: string;
  source_table:
    | "waitlist"
    | "demo_requests"
    | "contact_messages"
    | "demo_leads";
  source_id: string;
  customer_name: string;
  email: string | null;
  company: string | null;
  business_type: string | null;
  subject: string | null;
  message: string | null;
  status: CrmLeadStatus;
  created_at: string;
  updated_at: string;
  last_contacted_at: string | null;
}
