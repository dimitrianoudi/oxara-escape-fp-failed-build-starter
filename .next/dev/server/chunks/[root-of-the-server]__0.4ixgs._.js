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
async function GET() {
    try {
        const entries = sortPresence(await readPresence());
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
        const entries = await readPresence();
        const nextEntry = {
            playerName: payload.playerName.trim(),
            currentRoom: payload.currentRoom,
            solvedIds: payload.solvedIds ?? [],
            score: payload.score ?? 0,
            runCompleted: payload.runCompleted ?? false,
            position: payload.position,
            lastSeen: new Date().toISOString()
        };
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0.4ixgs._.js.map