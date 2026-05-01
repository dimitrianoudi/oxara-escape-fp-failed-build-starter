import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import type { PresenceEntry, PresencePosition } from '@/components/game/types';
import { ensureGameTables, getGameSql } from '@/lib/game-db';

export const runtime = 'nodejs';

const presencePath = path.join(process.cwd(), 'data', 'presence.json');
const ACTIVE_WINDOW_MS = 15000;

type PresencePayload = {
  playerName?: string;
  currentRoom?: PresenceEntry['currentRoom'];
  solvedIds?: PresenceEntry['solvedIds'];
  score?: number;
  runCompleted?: boolean;
  position?: PresenceEntry['position'];
};

type PresenceRow = {
  player_name: string;
  current_room: PresenceEntry['currentRoom'];
  solved_ids: PresenceEntry['solvedIds'] | string;
  score: number;
  run_completed: boolean;
  position: PresencePosition | string | null;
  last_seen: string | Date;
};

async function ensurePresenceFile() {
  await fs.mkdir(path.dirname(presencePath), { recursive: true });

  try {
    await fs.access(presencePath);
  } catch {
    await fs.writeFile(presencePath, '[]', 'utf8');
  }
}

async function readPresence() {
  await ensurePresenceFile();
  const raw = await fs.readFile(presencePath, 'utf8');
  const parsed = JSON.parse(raw) as PresenceEntry[];
  const now = Date.now();

  return parsed.filter((entry) => now - new Date(entry.lastSeen).getTime() < ACTIVE_WINDOW_MS);
}

async function writePresence(entries: PresenceEntry[]) {
  await ensurePresenceFile();
  await fs.writeFile(presencePath, JSON.stringify(entries, null, 2), 'utf8');
}

function sortPresence(entries: PresenceEntry[]) {
  return [...entries].sort((a, b) => a.playerName.localeCompare(b.playerName));
}

function parseJsonValue<T>(value: T | string | null | undefined, fallback: T): T {
  if (value == null) {
    return fallback;
  }

  if (typeof value !== 'string') {
    return value;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function mapPresenceRow(row: PresenceRow): PresenceEntry {
  return {
    playerName: row.player_name,
    currentRoom: row.current_room,
    solvedIds: parseJsonValue(row.solved_ids, []),
    score: row.score,
    runCompleted: row.run_completed,
    position: parseJsonValue(row.position, undefined),
    lastSeen: new Date(row.last_seen).toISOString()
  };
}

async function readPresenceFromDatabase() {
  const sql = getGameSql();

  if (!sql || !(await ensureGameTables())) {
    return null;
  }

  const rows = await sql`
    SELECT player_name, current_room, solved_ids, score, run_completed, position, last_seen
    FROM oxara_presence
    WHERE last_seen > NOW() - (${ACTIVE_WINDOW_MS} * INTERVAL '1 millisecond')
    ORDER BY player_name ASC
  ` as PresenceRow[];

  return rows.map(mapPresenceRow);
}

async function writePresenceToDatabase(entry: PresenceEntry) {
  const sql = getGameSql();

  if (!sql || !(await ensureGameTables())) {
    return false;
  }

  await sql`
    INSERT INTO oxara_presence (
      player_name,
      current_room,
      solved_ids,
      score,
      run_completed,
      position,
      last_seen
    )
    VALUES (
      ${entry.playerName},
      ${entry.currentRoom},
      ${JSON.stringify(entry.solvedIds)}::jsonb,
      ${entry.score},
      ${entry.runCompleted},
      ${entry.position ? JSON.stringify(entry.position) : null}::jsonb,
      ${entry.lastSeen}::timestamptz
    )
    ON CONFLICT (player_name) DO UPDATE SET
      current_room = EXCLUDED.current_room,
      solved_ids = EXCLUDED.solved_ids,
      score = EXCLUDED.score,
      run_completed = EXCLUDED.run_completed,
      position = EXCLUDED.position,
      last_seen = EXCLUDED.last_seen
  `;

  return true;
}

export async function GET() {
  try {
    const entries = sortPresence((await readPresenceFromDatabase()) ?? await readPresence());

    return NextResponse.json(entries, {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch {
    return NextResponse.json([], {
      status: 200,
      headers: {
        'x-presence-warning': 'read-failed',
        'Cache-Control': 'no-store'
      }
    });
  }
}

export async function POST(request: Request) {
  const payload = (await request.json()) as PresencePayload;

  if (!payload.playerName?.trim() || !payload.currentRoom) {
    return NextResponse.json({ message: 'Invalid presence payload' }, { status: 400 });
  }

  try {
    const nextEntry: PresenceEntry = {
      playerName: payload.playerName.trim(),
      currentRoom: payload.currentRoom,
      solvedIds: payload.solvedIds ?? [],
      score: payload.score ?? 0,
      runCompleted: payload.runCompleted ?? false,
      position: payload.position,
      lastSeen: new Date().toISOString()
    };

    if (await writePresenceToDatabase(nextEntry)) {
      return NextResponse.json(nextEntry, {
        status: 201,
        headers: {
          'Cache-Control': 'no-store'
        }
      });
    }

    const entries = await readPresence();

    const nextEntries = sortPresence([
      ...entries.filter((entry) => entry.playerName !== nextEntry.playerName),
      nextEntry
    ]);

    await writePresence(nextEntries);

    return NextResponse.json(nextEntry, {
      status: 201,
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch {
    return NextResponse.json({ message: 'Unable to persist presence' }, { status: 202 });
  }
}
