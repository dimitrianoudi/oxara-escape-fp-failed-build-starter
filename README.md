# Oxara: Escape the FP Failed Build

A Next.js starter for a solo low-poly 3D frontend escape room focused on CSS, TypeScript, and Next.js.

## Included in this build

- landing page with username entry
- solo low-poly 3D failed-build chamber
- three puzzle stations: CSS, TypeScript, Next.js
- release gate that unlocks only after all stations are solved
- timer, score, hints, and mistakes tracking
- shared live presence and leaderboard backed by Postgres on Vercel, with local JSON fallback for demos
- fake CI/CD terminals on the walls
- build-failed siren when the room launches
- deploy countdown voice when the final gate opens
- terminal typing sounds on puzzle interactions
- green build pipeline animation in the final state
- Oxara branding banner in the room
- rotating funny internal error messages

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Routes

- `/` lobby and username entry
- `/game?player=your-name` game room
- `/leaderboard` ranking board
- `/api/leaderboard` shared leaderboard API
- `/api/presence` live player presence API

## Notes

For Vercel multiplayer, add a Postgres connection string as `DATABASE_URL` in the project environment variables. Neon, Vercel Postgres, and other Postgres-compatible URLs work. The API routes create the `oxara_leaderboard` and `oxara_presence` tables automatically on first use.

Without `DATABASE_URL`, the app falls back to `data/leaderboard.json` and `data/presence.json`. That fallback is useful for local demos or a single self-hosted Node instance with a writable filesystem, but it is not reliable for Vercel serverless deployments.

## Suggested next steps

1. replace the multiple-choice overlays with richer snippet or fill-in-the-gap puzzles
2. split the single chamber into dedicated CSS, TypeScript, Next.js, and final release rooms
3. move leaderboard storage to your preferred persistent backend if needed
4. add first-person keyboard movement and interact prompts
5. add additional Oxara-specific jokes, internal references, and polish for show & tell
