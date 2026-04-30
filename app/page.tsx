'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';

const FULLSCREEN_INTENT_KEY = 'oxara-prefer-fullscreen';

export default function HomePage() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const nextIsFullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(nextIsFullscreen);

      if (!nextIsFullscreen) {
        window.sessionStorage.removeItem(FULLSCREEN_INTENT_KEY);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      window.sessionStorage.setItem(FULLSCREEN_INTENT_KEY, '1');
      await document.documentElement.requestFullscreen();
    } catch {
      // Fullscreen is best-effort on mobile browsers.
    }
  };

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
        </form>
        <div className="home-actions">
          <button type="button" onClick={toggleFullscreen}>
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
          <Link href="/leaderboard">View leaderboard</Link>
        </div>
      </section>
    </main>
  );
}
