-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL CHECK (length(name) <= 100),
    email TEXT NOT NULL CHECK (length(email) <= 255),
    business_type TEXT NOT NULL CHECK (length(business_type) <= 100),
    website TEXT CHECK (length(website) <= 255),
    message TEXT CHECK (length(message) <= 2000),
    consent BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create demo_requests table
CREATE TABLE IF NOT EXISTS demo_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL CHECK (length(name) <= 100),
    email TEXT NOT NULL CHECK (length(email) <= 255),
    company TEXT CHECK (length(company) <= 100),
    business_type TEXT NOT NULL CHECK (length(business_type) <= 100),
    use_case TEXT CHECK (length(use_case) <= 500),
    preferred_time TEXT CHECK (length(preferred_time) <= 100),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'completed')),
    consent BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL CHECK (length(name) <= 100),
    email TEXT NOT NULL CHECK (length(email) <= 255),
    subject TEXT NOT NULL CHECK (length(subject) <= 200),
    message TEXT NOT NULL CHECK (length(message) <= 2000),
    consent BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create demo_sessions table
CREATE TABLE IF NOT EXISTS demo_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_activity_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create demo_leads table
CREATE TABLE IF NOT EXISTS demo_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demo_session_id UUID NOT NULL REFERENCES demo_sessions(id) ON DELETE CASCADE,
    customer_name TEXT NOT NULL CHECK (length(customer_name) <= 100),
    email TEXT CHECK (length(email) <= 255),
    phone TEXT CHECK (length(phone) <= 20),
    service_needed TEXT NOT NULL CHECK (length(service_needed) <= 500),
    business_type TEXT NOT NULL CHECK (length(business_type) <= 100),
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'appointment_scheduled', 'completed')),
    source TEXT NOT NULL DEFAULT 'demo',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create demo_appointments table
CREATE TABLE IF NOT EXISTS demo_appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demo_session_id UUID NOT NULL REFERENCES demo_sessions(id) ON DELETE CASCADE,
    lead_id UUID NOT NULL REFERENCES demo_leads(id) ON DELETE CASCADE,
    appointment_date DATE NOT NULL,
    appointment_time TEXT NOT NULL,
    service TEXT NOT NULL CHECK (length(service) <= 100),
    status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create demo_followups table
CREATE TABLE IF NOT EXISTS demo_followups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    demo_session_id UUID NOT NULL REFERENCES demo_sessions(id) ON DELETE CASCADE,
    lead_id UUID NOT NULL REFERENCES demo_leads(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('email', 'sms', 'call')),
    message TEXT NOT NULL CHECK (length(message) <= 2000),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
    scheduled_at TIMESTAMPTZ,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create product_updates table
CREATE TABLE IF NOT EXISTS product_updates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL CHECK (length(title) <= 200),
    slug TEXT NOT NULL UNIQUE CHECK (length(slug) <= 200),
    summary TEXT NOT NULL CHECK (length(summary) <= 500),
    body TEXT CHECK (length(body) <= 10000),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);
CREATE INDEX IF NOT EXISTS idx_demo_requests_email ON demo_requests(email);
CREATE INDEX IF NOT EXISTS idx_contact_messages_email ON contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_demo_sessions_expires_at ON demo_sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_demo_leads_session_id ON demo_leads(demo_session_id);
CREATE INDEX IF NOT EXISTS idx_demo_appointments_session_id ON demo_appointments(demo_session_id);
CREATE INDEX IF NOT EXISTS idx_demo_followups_session_id ON demo_followups(demo_session_id);
CREATE INDEX IF NOT EXISTS idx_product_updates_slug ON product_updates(slug);
CREATE INDEX IF NOT EXISTS idx_product_updates_published_at ON product_updates(published_at) WHERE status = 'published';

-- Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_followups ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_updates ENABLE ROW LEVEL SECURITY;

-- Public read policies (NONE - no public reads!)
-- We'll use server-side inserts only!
-- Public insert policies (allow inserts, no reads)
CREATE POLICY "Allow insert to waitlist" ON waitlist FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow insert to demo_requests" ON demo_requests FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow insert to contact_messages" ON contact_messages FOR INSERT TO anon WITH CHECK (true);

-- Demo session policies
-- We use server-side for everything, so service role key will have full access
-- For product_updates, allow public read of published updates
CREATE POLICY "Allow read published product_updates" ON product_updates FOR SELECT TO anon USING (status = 'published');

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_waitlist_updated_at BEFORE UPDATE ON waitlist FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_demo_requests_updated_at BEFORE UPDATE ON demo_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_demo_leads_updated_at BEFORE UPDATE ON demo_leads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_demo_appointments_updated_at BEFORE UPDATE ON demo_appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_product_updates_updated_at BEFORE UPDATE ON product_updates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to clean up expired demo sessions
CREATE OR REPLACE FUNCTION cleanup_expired_demo_sessions()
RETURNS void AS $$
BEGIN
    DELETE FROM demo_sessions WHERE expires_at < NOW();
END;
$$ language 'plpgsql';
