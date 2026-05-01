module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/lib/game-db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ensureGameTables",
    ()=>ensureGameTables,
    "getGameSql",
    ()=>getGameSql
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@neondatabase/serverless/index.mjs [app-route] (ecmascript)");
;
let sqlClient = null;
let tablesReady = null;
function getGameSql() {
    const databaseUrl = process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? process.env.POSTGRES_PRISMA_URL;
    if (!databaseUrl) {
        return null;
    }
    sqlClient ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["neon"])(databaseUrl);
    return sqlClient;
}
async function ensureGameTables() {
    const sql = getGameSql();
    if (!sql) {
        return false;
    }
    tablesReady ??= (async ()=>{
        await sql`
      CREATE TABLE IF NOT EXISTS oxara_leaderboard (
        id TEXT PRIMARY KEY,
        player_name TEXT NOT NULL,
        score INTEGER NOT NULL,
        duration_ms INTEGER NOT NULL,
        mistakes INTEGER NOT NULL,
        hints_used INTEGER NOT NULL,
        completed_at TIMESTAMPTZ NOT NULL
      )
    `;
        await sql`
      CREATE TABLE IF NOT EXISTS oxara_presence (
        player_name TEXT PRIMARY KEY,
        current_room TEXT NOT NULL,
        solved_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
        score INTEGER NOT NULL DEFAULT 0,
        run_completed BOOLEAN NOT NULL DEFAULT false,
        position JSONB,
        last_seen TIMESTAMPTZ NOT NULL
      )
    `;
        return true;
    })();
    return tablesReady;
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/app/api/leaderboard/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/lib/game-db.ts [app-route] (ecmascript)");
;
;
;
;
const runtime = 'nodejs';
const leaderboardPath = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'leaderboard.json');
function sortEntries(entries) {
    return [
        ...entries
    ].sort((a, b)=>{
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
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(leaderboardPath), {
        recursive: true
    });
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].access(leaderboardPath);
    } catch  {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(leaderboardPath, '[]', 'utf8');
    }
}
async function readEntries() {
    await ensureLeaderboardFile();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].readFile(leaderboardPath, 'utf8');
    return sortEntries(JSON.parse(raw));
}
function mapLeaderboardRow(row) {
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
    const sql = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGameSql"])();
    if (!sql || !await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureGameTables"])()) {
        return null;
    }
    const rows = await sql`
    SELECT id, player_name, score, duration_ms, mistakes, hints_used, completed_at
    FROM oxara_leaderboard
    ORDER BY duration_ms ASC, score DESC, hints_used ASC, mistakes ASC
    LIMIT 20
  `;
    return rows.map(mapLeaderboardRow);
}
async function writeEntryToDatabase(entry) {
    const sql = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGameSql"])();
    if (!sql || !await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureGameTables"])()) {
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
async function GET() {
    try {
        const entries = await readEntriesFromDatabase() ?? await readEntries();
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(entries.slice(0, 20));
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([], {
            status: 200,
            headers: {
                'x-leaderboard-warning': 'read-failed'
            }
        });
    }
}
async function POST(request) {
    const payload = await request.json();
    if (!payload.playerName || payload.durationMs <= 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Invalid leaderboard entry'
        }, {
            status: 400
        });
    }
    try {
        if (await writeEntryToDatabase(payload)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payload, {
                status: 201
            });
        }
        const entries = await readEntries();
        const nextEntries = sortEntries([
            ...entries,
            payload
        ]).slice(0, 50);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(leaderboardPath, JSON.stringify(nextEntries, null, 2), 'utf8');
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payload, {
            status: 201
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payload, {
            status: 202,
            headers: {
                'x-leaderboard-warning': 'write-failed'
            }
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0xmc8v2._.js.map