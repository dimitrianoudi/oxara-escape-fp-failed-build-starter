import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import type { LeaderboardEntry } from '@/components/game/types';

export const runtime = 'nodejs';

const leaderboardPath = path.join(process.cwd(), 'data', 'leaderboard.json');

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

export async function GET() {
  try {
    const entries = await readEntries();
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
