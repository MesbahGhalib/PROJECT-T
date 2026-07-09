-- Automation event delivery audit log table for server-side dispatch outcomes.

CREATE TABLE IF NOT EXISTS public.automation_event_deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL,
  event_type TEXT NOT NULL CHECK (length(event_type) <= 100),
  source_table TEXT NOT NULL CHECK (length(source_table) <= 100),
  source_id UUID NOT NULL,
  destination TEXT NOT NULL CHECK (length(destination) <= 500),
  status TEXT NOT NULL CHECK (status IN ('pending', 'sent', 'failed', 'skipped')),
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sent_at TIMESTAMPTZ
);

ALTER TABLE public.automation_event_deliveries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.automation_event_deliveries FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.automation_event_deliveries TO service_role;

CREATE INDEX IF NOT EXISTS idx_automation_event_deliveries_event_type
  ON public.automation_event_deliveries (event_type);
CREATE INDEX IF NOT EXISTS idx_automation_event_deliveries_status
  ON public.automation_event_deliveries (status);
CREATE INDEX IF NOT EXISTS idx_automation_event_deliveries_source
  ON public.automation_event_deliveries (source_table, source_id);
CREATE INDEX IF NOT EXISTS idx_automation_event_deliveries_created_at_desc
  ON public.automation_event_deliveries (created_at DESC);

COMMENT ON TABLE public.automation_event_deliveries IS
  'Server-side delivery audit log for automation events dispatched to n8n endpoints.';
