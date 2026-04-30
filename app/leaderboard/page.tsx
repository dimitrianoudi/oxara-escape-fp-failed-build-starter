import LeaderboardClient from '@/components/game/leaderboard-client';

export default function LeaderboardPage() {
  return (
    <main className="shell">
      <section className="hero-card leaderboard-card">
        <div className="brand-lockup">
          <img src="/oxara-logo.svg" alt="Oxara" className="brand-logo brand-logo-small" />
        </div>
        <h1>Leaderboard</h1>
        <p className="hero-copy">
          Fastest successful run wins. Score breaks ties first, then fewer hints, then fewer mistakes.
        </p>
        <LeaderboardClient />
      </section>
    </main>
  );
}
