'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import OxaraEscapeGame from '@/components/game/oxara-escape-game';

function GamePageContent() {
  const searchParams = useSearchParams();
  const playerName = searchParams.get('player')?.trim() || 'anonymous-dev';

  return (
    <main className="game-page">
      <div className="game-topbar">
        <Link href="/">← Back</Link>
        <Link href="/leaderboard">Leaderboard</Link>
      </div>
      <OxaraEscapeGame playerName={playerName} />
    </main>
  );
}

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <main className="game-page">
          <div className="game-topbar">
            <Link href="/">← Back</Link>
            <Link href="/leaderboard">Leaderboard</Link>
          </div>
        </main>
      }
    >
      <GamePageContent />
    </Suspense>
  );
}
