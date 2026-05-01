import { neon } from '@neondatabase/serverless';

let sqlClient: ReturnType<typeof neon> | null = null;
let tablesReady: Promise<boolean> | null = null;

export function getGameSql() {
  const databaseUrl = process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? process.env.POSTGRES_PRISMA_URL;

  if (!databaseUrl) {
    return null;
  }

  sqlClient ??= neon(databaseUrl);
  return sqlClient;
}

export async function ensureGameTables() {
  const sql = getGameSql();

  if (!sql) {
    return false;
  }

  tablesReady ??= (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS oxara_leaderboard (
        id TEXT PRIMARY KEY,
        player_name TEXT NOT NULL,
        score INTEGER NOT NULL,
        duration_ms INTEGER NOT NULL,
        mistakes INTEGER NOT NULL,
        hints_used INTEGER NOT NULL,
        completed_at TIMESTAMPTZ NOT NULL
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS oxara_presence (
        player_name TEXT PRIMARY KEY,
        current_room TEXT NOT NULL,
        solved_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
        score INTEGER NOT NULL DEFAULT 0,
        run_completed BOOLEAN NOT NULL DEFAULT false,
        position JSONB,
        last_seen TIMESTAMPTZ NOT NULL
      )
    `;

    return true;
  })();

  return tablesReady;
}
