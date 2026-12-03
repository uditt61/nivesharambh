-- Nivesh Arambh PostgreSQL Schema (Compatible with Neon, Supabase, and Vercel Postgres)
-- Note: The application also runs CREATE TABLE IF NOT EXISTS automatically on first query.

CREATE TABLE IF NOT EXISTS na_leads (
  id TEXT PRIMARY KEY,
  form_type TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT '',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_na_leads_created_at ON na_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_na_leads_form_type ON na_leads (form_type);

CREATE TABLE IF NOT EXISTS na_site_settings (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS na_uploaded_images (
  filename TEXT PRIMARY KEY,
  mime_type TEXT NOT NULL,
  bytes BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
