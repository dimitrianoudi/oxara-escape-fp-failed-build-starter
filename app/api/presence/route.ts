import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import type { PresenceEntry } from '@/components/game/types';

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

export async function GET() {
  try {
    const entries = sortPresence(await readPresence());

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
    const entries = await readPresence();
    const nextEntry: PresenceEntry = {
      playerName: payload.playerName.trim(),
      currentRoom: payload.currentRoom,
      solvedIds: payload.solvedIds ?? [],
      score: payload.score ?? 0,
      runCompleted: payload.runCompleted ?? false,
      position: payload.position,
      lastSeen: new Date().toISOString()
    };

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
