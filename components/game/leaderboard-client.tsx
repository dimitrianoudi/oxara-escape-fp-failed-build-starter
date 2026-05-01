'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { LeaderboardEntry } from '@/components/game/types';
import { formatDuration } from '@/lib/format';
import { getPlayerAccent } from '@/lib/player-colors';

export default function LeaderboardClient() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/leaderboard', { cache: 'no-store' });

        if (!response.ok) {
          throw new Error('Unable to load leaderboard');
        }

        const data = (await response.json()) as LeaderboardEntry[];

        if (!cancelled) {
          setEntries(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="leaderboard-panel">
      <div className="leaderboard-actions">
        <Link href="/">Back to lobby</Link>
      </div>
      {loading ? <p className="status-message">Loading leaderboard…</p> : null}
      {error ? <p className="status-message error">{error}</p> : null}
      {!loading && !error && entries.length === 0 ? (
        <p className="status-message">No completed escapes yet. Be the first to fix the build.</p>
      ) : null}
      {!loading && !error && entries.length > 0 ? (
        <div className="leaderboard-table-wrap">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Time</th>
                <th>Score</th>
                <th>Hints</th>
                <th>Mistakes</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => {
                const playerAccent = getPlayerAccent(entry.playerName);

                return (
                  <tr key={entry.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="leaderboard-player">
                        <span className="player-color-dot" style={{ background: playerAccent, boxShadow: `0 0 18px ${playerAccent}` }} />
                        {entry.playerName}
                      </span>
                    </td>
                    <td>{formatDuration(entry.durationMs)}</td>
                    <td>{entry.score}</td>
                    <td>{entry.hintsUsed}</td>
                    <td>{entry.mistakes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
