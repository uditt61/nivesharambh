import { NextResponse } from 'next/server';
import { connection } from 'next/server';
import { ensureDatabaseSchema, getSql, isDatabaseConfigured } from '@/lib/db';

export async function GET() {
  await connection();

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      storage: 'local-file',
      databaseConnected: false,
    });
  }

  try {
    await ensureDatabaseSchema();
    const sql = getSql();
    await sql`SELECT 1`;
    return NextResponse.json({
      ok: true,
      storage: 'postgres',
      databaseConnected: true,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        storage: 'postgres',
        databaseConnected: false,
      },
      { status: 503 }
    );
  }
}
