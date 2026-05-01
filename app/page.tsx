'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { getPlayerAccent, getPlayerAccentTint } from '@/lib/player-colors';

export default function HomePage() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState('');
  const previewName = playerName.trim() || 'your-name';
  const playerAccent = getPlayerAccent(previewName);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = playerName.trim();

    if (!trimmedName) {
      return;
    }

    const params = new URLSearchParams({ player: trimmedName });
    router.push(`/game?${params.toString()}`);
  };

  return (
    <main className="shell">
      <section className="hero-card">
        <div className="brand-lockup">
          <img src="/oxara-logo.svg" alt="Oxara" className="brand-logo" />
        </div>
        <h1>Escape the FP Failed Build</h1>
        <p className="hero-copy home-copy">
          You are alone inside a failed Oxara deploy. Walk through the virtual rooms, unlock each corridor, then trigger the release gate and post the fastest clean run to the leaderboard.
        </p>
        <form className="join-form" onSubmit={handleSubmit}>
          <div className="join-row">
            <input
              id="playerName"
              name="playerName"
              aria-label="Name"
              placeholder="Your name"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
              autoComplete="off"
              maxLength={24}
            />
            <button type="submit">Enter the room</button>
          </div>
          <div
            className="player-color-preview"
            style={{
              borderColor: getPlayerAccentTint(previewName, 0.38),
              background: getPlayerAccentTint(previewName, 0.14),
              color: playerAccent
            }}
          >
            <span className="player-color-dot" style={{ background: playerAccent, boxShadow: `0 0 18px ${playerAccent}` }} />
            Your runner colour
          </div>
        </form>
        <div className="home-actions">
          <Link href="/leaderboard">View leaderboard</Link>
        </div>
      </section>
    </main>
  );
}
