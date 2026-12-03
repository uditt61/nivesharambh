import postgres from 'postgres';

declare global {
  var __naPgSql: ReturnType<typeof postgres> | undefined;
  var __naDbSchemaPromise: Promise<void> | undefined;
}

export function getDatabaseUrl(): string {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.STORAGE_DATABASE_URL ||
    process.env.STORAGE_POSTGRES_URL ||
    process.env.STORAGE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    ''
  ).trim();
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error('DATABASE_URL is not configured.');
  }

  if (!globalThis.__naPgSql) {
    const isLocalHost =
      url.includes('localhost') ||
      url.includes('127.0.0.1') ||
      url.includes('sslmode=disable');

    globalThis.__naPgSql = postgres(url, {
      max: 5,
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
      ssl: isLocalHost ? false : 'require',
    });
  }

  return globalThis.__naPgSql;
}

export async function ensureDatabaseSchema(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  if (!globalThis.__naDbSchemaPromise) {
    globalThis.__naDbSchemaPromise = (async () => {
      const sql = getSql();
      await sql.unsafe(`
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
      `);
    })().catch((err) => {
      globalThis.__naDbSchemaPromise = undefined;
      throw err;
    });
  }

  return globalThis.__naDbSchemaPromise;
}
