-- Local-development sample data only. These records are attached to a reserved
-- session ID and are not customer, revenue, or production-usage claims.
INSERT INTO public.demo_sessions (id, expires_at)
VALUES ('00000000-0000-4000-8000-000000000001', NOW() + INTERVAL '24 hours')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.demo_leads (
  id,
  demo_session_id,
  customer_name,
  service_needed,
  business_type,
  status,
  source
)
VALUES (
  '00000000-0000-4000-8000-000000000002',
  '00000000-0000-4000-8000-000000000001',
  'Sample Visitor',
  'General appointment inquiry',
  'clinic',
  'appointment_scheduled',
  'demo'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.demo_appointments (
  id,
  demo_session_id,
  lead_id,
  appointment_date,
  appointment_time,
  service,
  status
)
VALUES (
  '00000000-0000-4000-8000-000000000003',
  '00000000-0000-4000-8000-000000000001',
  '00000000-0000-4000-8000-000000000002',
  CURRENT_DATE + 1,
  '10:00',
  'General consultation',
  'scheduled'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.demo_followups (
  id,
  demo_session_id,
  lead_id,
  type,
  message,
  status,
  scheduled_at
)
VALUES (
  '00000000-0000-4000-8000-000000000004',
  '00000000-0000-4000-8000-000000000001',
  '00000000-0000-4000-8000-000000000002',
  'email',
  'Sample reminder for the local demo appointment.',
  'pending',
  NOW() + INTERVAL '20 hours'
)
ON CONFLICT (id) DO NOTHING;
