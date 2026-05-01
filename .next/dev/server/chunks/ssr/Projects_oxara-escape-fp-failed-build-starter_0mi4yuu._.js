module.exports = [
"[project]/Projects/oxara-escape-fp-failed-build-starter/lib/format.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatDuration",
    ()=>formatDuration
]);
function formatDuration(durationMs) {
    const totalSeconds = Math.max(0, Math.floor(durationMs / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor(durationMs % 1000 / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/lib/player-colors.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPlayerAccent",
    ()=>getPlayerAccent,
    "getPlayerAccentTint",
    ()=>getPlayerAccentTint,
    "getPlayerHue",
    ()=>getPlayerHue
]);
function getPlayerHue(playerName) {
    return Array.from(playerName.toLowerCase()).reduce((total, char, index)=>total + char.charCodeAt(0) * (index + 17), 0) % 360;
}
function getPlayerAccent(playerName) {
    return `hsl(${getPlayerHue(playerName)}, 82%, 60%)`;
}
function getPlayerAccentTint(playerName, alpha) {
    return `hsla(${getPlayerHue(playerName)}, 82%, 60%, ${alpha})`;
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaderboardClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/lib/format.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$player$2d$colors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/lib/player-colors.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function LeaderboardClient() {
    const [entries, setEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let cancelled = false;
        const load = async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await fetch('/api/leaderboard', {
                    cache: 'no-store'
                });
                if (!response.ok) {
                    throw new Error('Unable to load leaderboard');
                }
                const data = await response.json();
                if (!cancelled) {
                    setEntries(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Unknown error');
                }
            } finally{
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };
        load();
        return ()=>{
            cancelled = true;
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "leaderboard-panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "leaderboard-actions",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    children: "Back to lobby"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "status-message",
                children: "Loading leaderboard…"
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                lineNumber: 55,
                columnNumber: 18
            }, this) : null,
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "status-message error",
                children: error
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                lineNumber: 56,
                columnNumber: 16
            }, this) : null,
            !loading && !error && entries.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "status-message",
                children: "No completed escapes yet. Be the first to fix the build."
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this) : null,
            !loading && !error && entries.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "leaderboard-table-wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "leaderboard-table",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Rank"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Player"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 66,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Time"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 67,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Score"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Hints"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 69,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        children: "Mistakes"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: entries.map((entry, index)=>{
                                const playerAccent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$player$2d$colors$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPlayerAccent"])(entry.playerName);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: index + 1
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 79,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "leaderboard-player",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "player-color-dot",
                                                        style: {
                                                            background: playerAccent,
                                                            boxShadow: `0 0 18px ${playerAccent}`
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                                        lineNumber: 82,
                                                        columnNumber: 25
                                                    }, this),
                                                    entry.playerName
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                                lineNumber: 81,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 80,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDuration"])(entry.durationMs)
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 86,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: entry.score
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 87,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: entry.hintsUsed
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 88,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            children: entry.mistakes
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                            lineNumber: 89,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, entry.id, true, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                                    lineNumber: 78,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                            lineNumber: 73,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                    lineNumber: 62,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/leaderboard-client.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Projects_oxara-escape-fp-failed-build-starter_0mi4yuu._.js.map