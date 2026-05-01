import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import type { LeaderboardEntry } from '@/components/game/types';
import { ensureGameTables, getGameSql } from '@/lib/game-db';

export const runtime = 'nodejs';

const leaderboardPath = path.join(process.cwd(), 'data', 'leaderboard.json');

type LeaderboardRow = {
  id: string;
  player_name: string;
  score: number;
  duration_ms: number;
  mistakes: number;
  hints_used: number;
  completed_at: string | Date;
};

function sortEntries(entries: LeaderboardEntry[]) {
  return [...entries].sort((a, b) => {
    if (a.durationMs !== b.durationMs) {
      return a.durationMs - b.durationMs;
    }

    if (a.score !== b.score) {
      return b.score - a.score;
    }

    if (a.hintsUsed !== b.hintsUsed) {
      return a.hintsUsed - b.hintsUsed;
    }

    return a.mistakes - b.mistakes;
  });
}

async function ensureLeaderboardFile() {
  await fs.mkdir(path.dirname(leaderboardPath), { recursive: true });

  try {
    await fs.access(leaderboardPath);
  } catch {
    await fs.writeFile(leaderboardPath, '[]', 'utf8');
  }
}

async function readEntries() {
  await ensureLeaderboardFile();
  const raw = await fs.readFile(leaderboardPath, 'utf8');
  return sortEntries(JSON.parse(raw) as LeaderboardEntry[]);
}

function mapLeaderboardRow(row: LeaderboardRow): LeaderboardEntry {
  return {
    id: row.id,
    playerName: row.player_name,
    score: row.score,
    durationMs: row.duration_ms,
    mistakes: row.mistakes,
    hintsUsed: row.hints_used,
    completedAt: new Date(row.completed_at).toISOString()
  };
}

async function readEntriesFromDatabase() {
  const sql = getGameSql();

  if (!sql || !(await ensureGameTables())) {
    return null;
  }

  const rows = await sql`
    SELECT id, player_name, score, duration_ms, mistakes, hints_used, completed_at
    FROM oxara_leaderboard
    ORDER BY duration_ms ASC, score DESC, hints_used ASC, mistakes ASC
    LIMIT 20
  ` as LeaderboardRow[];

  return rows.map(mapLeaderboardRow);
}

async function writeEntryToDatabase(entry: LeaderboardEntry) {
  const sql = getGameSql();

  if (!sql || !(await ensureGameTables())) {
    return false;
  }

  await sql`
    INSERT INTO oxara_leaderboard (
      id,
      player_name,
      score,
      duration_ms,
      mistakes,
      hints_used,
      completed_at
    )
    VALUES (
      ${entry.id},
      ${entry.playerName},
      ${entry.score},
      ${entry.durationMs},
      ${entry.mistakes},
      ${entry.hintsUsed},
      ${entry.completedAt}::timestamptz
    )
    ON CONFLICT (id) DO NOTHING
  `;

  return true;
}

export async function GET() {
  try {
    const entries = (await readEntriesFromDatabase()) ?? await readEntries();
    return NextResponse.json(entries.slice(0, 20));
  } catch {
    return NextResponse.json([], {
      status: 200,
      headers: {
        'x-leaderboard-warning': 'read-failed'
      }
    });
  }
}

export async function POST(request: Request) {
  const payload = (await request.json()) as LeaderboardEntry;

  if (!payload.playerName || payload.durationMs <= 0) {
    return NextResponse.json({ message: 'Invalid leaderboard entry' }, { status: 400 });
  }

  try {
    if (await writeEntryToDatabase(payload)) {
      return NextResponse.json(payload, { status: 201 });
    }

    const entries = await readEntries();
    const nextEntries = sortEntries([...entries, payload]).slice(0, 50);
    await fs.writeFile(leaderboardPath, JSON.stringify(nextEntries, null, 2), 'utf8');

    return NextResponse.json(payload, { status: 201 });
  } catch {
    return NextResponse.json(payload, {
      status: 202,
      headers: {
        'x-leaderboard-warning': 'write-failed'
      }
    });
  }
}
