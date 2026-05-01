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
"[project]/Projects/oxara-escape-fp-failed-build-starter/app/api/presence/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
const presencePath = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'presence.json');
const ACTIVE_WINDOW_MS = 15000;
async function ensurePresenceFile() {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(presencePath), {
        recursive: true
    });
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].access(presencePath);
    } catch  {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(presencePath, '[]', 'utf8');
    }
}
async function readPresence() {
    await ensurePresenceFile();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].readFile(presencePath, 'utf8');
    const parsed = JSON.parse(raw);
    const now = Date.now();
    return parsed.filter((entry)=>now - new Date(entry.lastSeen).getTime() < ACTIVE_WINDOW_MS);
}
async function writePresence(entries) {
    await ensurePresenceFile();
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(presencePath, JSON.stringify(entries, null, 2), 'utf8');
}
function sortPresence(entries) {
    return [
        ...entries
    ].sort((a, b)=>a.playerName.localeCompare(b.playerName));
}
function parseJsonValue(value, fallback) {
    if (value == null) {
        return fallback;
    }
    if (typeof value !== 'string') {
        return value;
    }
    try {
        return JSON.parse(value);
    } catch  {
        return fallback;
    }
}
function mapPresenceRow(row) {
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
    const sql = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGameSql"])();
    if (!sql || !await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureGameTables"])()) {
        return null;
    }
    const rows = await sql`
    SELECT player_name, current_room, solved_ids, score, run_completed, position, last_seen
    FROM oxara_presence
    WHERE last_seen > NOW() - (${ACTIVE_WINDOW_MS} * INTERVAL '1 millisecond')
    ORDER BY player_name ASC
  `;
    return rows.map(mapPresenceRow);
}
async function writePresenceToDatabase(entry) {
    const sql = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGameSql"])();
    if (!sql || !await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$game$2d$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureGameTables"])()) {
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
async function GET() {
    try {
        const entries = sortPresence(await readPresenceFromDatabase() ?? await readPresence());
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(entries, {
            headers: {
                'Cache-Control': 'no-store'
            }
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([], {
            status: 200,
            headers: {
                'x-presence-warning': 'read-failed',
                'Cache-Control': 'no-store'
            }
        });
    }
}
async function POST(request) {
    const payload = await request.json();
    if (!payload.playerName?.trim() || !payload.currentRoom) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Invalid presence payload'
        }, {
            status: 400
        });
    }
    try {
        const nextEntry = {
            playerName: payload.playerName.trim(),
            currentRoom: payload.currentRoom,
            solvedIds: payload.solvedIds ?? [],
            score: payload.score ?? 0,
            runCompleted: payload.runCompleted ?? false,
            position: payload.position,
            lastSeen: new Date().toISOString()
        };
        if (await writePresenceToDatabase(nextEntry)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(nextEntry, {
                status: 201,
                headers: {
                    'Cache-Control': 'no-store'
                }
            });
        }
        const entries = await readPresence();
        const nextEntries = sortPresence([
            ...entries.filter((entry)=>entry.playerName !== nextEntry.playerName),
            nextEntry
        ]);
        await writePresence(nextEntries);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(nextEntry, {
            status: 201,
            headers: {
                'Cache-Control': 'no-store'
            }
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Unable to persist presence'
        }, {
            status: 202
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0t~2.c8._.js.map