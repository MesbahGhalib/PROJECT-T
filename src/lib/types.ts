export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  business_type: string;
  website?: string;
  message?: string;
  consent: boolean;
  created_at: string;
  updated_at: string;
}

export interface DemoLead {
  id: string;
  demo_session_id: string;
  organization_id?: string | null;
  customer_name: string;
  email?: string;
  phone?: string;
  service_needed: string;
  business_type: string;
  status: "new" | "contacted" | "appointment_scheduled" | "completed";
  source: string;
  created_at: string;
  updated_at: string;
}

export interface DemoAppointment {
  id: string;
  demo_session_id: string;
  organization_id?: string | null;
  lead_id: string;
  appointment_date: string;
  appointment_time: string;
  service: string;
  status: "scheduled" | "completed" | "cancelled";
  created_at: string;
  updated_at: string;
}

export interface DemoFollowup {
  id: string;
  demo_session_id: string;
  organization_id?: string | null;
  lead_id: string;
  type: "email" | "sms" | "call";
  message: string;
  status: "pending" | "sent" | "failed";
  scheduled_at?: string;
  sent_at?: string;
  created_at: string;
}

export interface DashboardData {
  leads: DemoLead[];
  appointments: DemoAppointment[];
  followups: DemoFollowup[];
  error?: string;
}
