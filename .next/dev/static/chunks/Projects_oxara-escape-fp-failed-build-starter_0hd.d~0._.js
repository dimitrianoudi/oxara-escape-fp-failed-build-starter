(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/puzzles.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "puzzles",
    ()=>puzzles
]);
const puzzles = [
    {
        id: 'css',
        title: 'CSS Layout Lab',
        systemLabel: 'Layout stabiliser',
        question: 'The status cards should sit in one row, centred on both axes. Which container CSS brings this panel back online?',
        codeSnippet: `.card-row {
  min-height: 240px;
  background: rgba(15, 23, 42, 0.92);
}

.card {
  width: 220px;
  height: 120px;
}`,
        options: [
            'display: grid; place-items: stretch;',
            'display: flex; justify-content: center; align-items: center;',
            'position: absolute; inset: 0; margin: auto;',
            'display: block; text-align: center;'
        ],
        answerIndex: 1,
        hint: 'You need the common Flexbox pair that controls the main axis and cross axis together.',
        stationColor: '#38bdf8',
        successLine: 'layout stabiliser aligned the dashboard on both axes'
    },
    {
        id: 'typescript',
        title: 'TypeScript Type Crisis',
        systemLabel: 'Compiler core',
        question: 'The build accepts a nullable user. Which implementation safely returns the user name or a fallback string?',
        codeSnippet: `type User = { name: string } | null;

function getLabel(user: User) {
  return ???;
}`,
        options: [
            'return user.name || "guest";',
            'return user?.name ?? "guest";',
            'return user && user.name && "guest";',
            'return (user as { name: string }).name;'
        ],
        answerIndex: 1,
        hint: 'The safe fix uses optional chaining and a nullish fallback.',
        stationColor: '#a855f7',
        successLine: 'compiler core restored strict null safety'
    },
    {
        id: 'next',
        title: 'Next.js Routing Chamber',
        systemLabel: 'Hydration router',
        question: 'The product detail route is broken. Which App Router path correctly handles a slug-based page?',
        codeSnippet: `Goal: /product/cool-mug

Project structure:
app/
  product/
    ???`,
        options: [
            'app/product/:slug/page.tsx',
            'pages/product/[slug].tsx',
            'app/product/[slug]/page.tsx',
            'app/product/slug/page.tsx'
        ],
        answerIndex: 2,
        hint: 'This is App Router, so the dynamic segment is a folder inside app/product.',
        stationColor: '#22c55e',
        successLine: 'hydration router mapped the dynamic segment correctly'
    },
    {
        id: 'react',
        title: 'React State Forge',
        systemLabel: 'State reactor',
        question: 'The counter sometimes skips updates when multiple clicks land quickly. Which React update form safely uses the latest state value?',
        codeSnippet: `const [count, setCount] = useState(0);

function handleClick() {
  setCount(???);
}`,
        options: [
            'count + 1',
            'setCount + 1',
            '(current) => current + 1',
            'count++'
        ],
        answerIndex: 2,
        hint: 'When the next value depends on the previous one, use the updater callback form.',
        stationColor: '#14b8a6',
        successLine: 'state reactor stabilised queued React updates'
    },
    {
        id: 'performance',
        title: 'Performance Tuning Bay',
        systemLabel: 'Render profiler',
        question: 'A derived list is expensive to calculate and should only recompute when its inputs change. Which React hook fits this case?',
        codeSnippet: `const visibleItems = ???(
  () => filterItems(items, query),
  [items, query]
);`,
        options: [
            'useEffect',
            'useMemo',
            'useRef',
            'useId'
        ],
        answerIndex: 1,
        hint: 'You want to memoise a computed value, not run a side effect.',
        stationColor: '#fb7185',
        successLine: 'render profiler cached the expensive derived view'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/use-game-audio.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGameAudio",
    ()=>useGameAudio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function clampVoiceText(text) {
    return text.replace(/\s+/g, ' ').trim();
}
function useGameAudio() {
    _s();
    const contextRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const introLoopTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const voicesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const speechTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const getSpeechSynthesis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[getSpeechSynthesis]": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            return window.speechSynthesis ?? null;
        }
    }["useGameAudio.useCallback[getSpeechSynthesis]"], []);
    const ensureContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[ensureContext]": async ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (!contextRef.current) {
                const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextCtor) {
                    return null;
                }
                contextRef.current = new AudioContextCtor();
            }
            if (contextRef.current.state === 'suspended') {
                await contextRef.current.resume();
            }
            return contextRef.current;
        }
    }["useGameAudio.useCallback[ensureContext]"], []);
    const tone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[tone]": async ({ frequency, duration, type = 'sine', gain = 0.035, delay = 0 })=>{
            const context = await ensureContext();
            if (!context) {
                return;
            }
            const oscillator = context.createOscillator();
            const gainNode = context.createGain();
            const startAt = context.currentTime + delay;
            const endAt = startAt + duration;
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, startAt);
            gainNode.gain.setValueAtTime(0.0001, startAt);
            gainNode.gain.exponentialRampToValueAtTime(gain, startAt + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, endAt);
            oscillator.connect(gainNode);
            gainNode.connect(context.destination);
            oscillator.start(startAt);
            oscillator.stop(endAt + 0.02);
        }
    }["useGameAudio.useCallback[tone]"], [
        ensureContext
    ]);
    const playSiren = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playSiren]": async ()=>{
            for(let index = 0; index < 6; index += 1){
                await tone({
                    frequency: index % 2 === 0 ? 760 : 520,
                    duration: 0.16,
                    type: 'sawtooth',
                    gain: 0.05,
                    delay: index * 0.18
                });
            }
        }
    }["useGameAudio.useCallback[playSiren]"], [
        tone
    ]);
    const playTyping = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playTyping]": async ()=>{
            await tone({
                frequency: 960 + Math.random() * 220,
                duration: 0.04,
                type: 'square',
                gain: 0.022
            });
        }
    }["useGameAudio.useCallback[playTyping]"], [
        tone
    ]);
    const playTypingBurst = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playTypingBurst]": async ()=>{
            await tone({
                frequency: 1040,
                duration: 0.03,
                type: 'square',
                gain: 0.02,
                delay: 0
            });
            await tone({
                frequency: 1160,
                duration: 0.03,
                type: 'square',
                gain: 0.018,
                delay: 0.04
            });
            await tone({
                frequency: 980,
                duration: 0.03,
                type: 'square',
                gain: 0.017,
                delay: 0.08
            });
        }
    }["useGameAudio.useCallback[playTypingBurst]"], [
        tone
    ]);
    const playCorrect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playCorrect]": async ()=>{
            await tone({
                frequency: 660,
                duration: 0.08,
                type: 'triangle',
                gain: 0.03,
                delay: 0
            });
            await tone({
                frequency: 880,
                duration: 0.1,
                type: 'triangle',
                gain: 0.03,
                delay: 0.08
            });
            await tone({
                frequency: 1100,
                duration: 0.14,
                type: 'triangle',
                gain: 0.032,
                delay: 0.18
            });
        }
    }["useGameAudio.useCallback[playCorrect]"], [
        tone
    ]);
    const playWrong = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playWrong]": async ()=>{
            await tone({
                frequency: 200,
                duration: 0.12,
                type: 'sawtooth',
                gain: 0.028,
                delay: 0
            });
            await tone({
                frequency: 150,
                duration: 0.16,
                type: 'sawtooth',
                gain: 0.026,
                delay: 0.12
            });
        }
    }["useGameAudio.useCallback[playWrong]"], [
        tone
    ]);
    const playPipelineReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playPipelineReady]": async ()=>{
            await tone({
                frequency: 523,
                duration: 0.12,
                type: 'triangle',
                gain: 0.028,
                delay: 0
            });
            await tone({
                frequency: 659,
                duration: 0.12,
                type: 'triangle',
                gain: 0.028,
                delay: 0.12
            });
            await tone({
                frequency: 783,
                duration: 0.12,
                type: 'triangle',
                gain: 0.028,
                delay: 0.24
            });
            await tone({
                frequency: 1046,
                duration: 0.22,
                type: 'triangle',
                gain: 0.03,
                delay: 0.36
            });
        }
    }["useGameAudio.useCallback[playPipelineReady]"], [
        tone
    ]);
    const stopIntroLoop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[stopIntroLoop]": ()=>{
            if (introLoopTimerRef.current) {
                window.clearInterval(introLoopTimerRef.current);
                introLoopTimerRef.current = null;
            }
        }
    }["useGameAudio.useCallback[stopIntroLoop]"], []);
    const playIntroLoop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[playIntroLoop]": ()=>{
            const scheduleBar = {
                "useGameAudio.useCallback[playIntroLoop].scheduleBar": ()=>{
                    const leadPattern = [
                        {
                            frequency: 659,
                            delay: 0.0
                        },
                        {
                            frequency: 784,
                            delay: 0.16
                        },
                        {
                            frequency: 880,
                            delay: 0.32
                        },
                        {
                            frequency: 784,
                            delay: 0.48
                        },
                        {
                            frequency: 659,
                            delay: 0.64
                        },
                        {
                            frequency: 523,
                            delay: 0.8
                        },
                        {
                            frequency: 587,
                            delay: 0.96
                        },
                        {
                            frequency: 659,
                            delay: 1.12
                        }
                    ];
                    leadPattern.forEach({
                        "useGameAudio.useCallback[playIntroLoop].scheduleBar": ({ frequency, delay })=>{
                            void tone({
                                frequency,
                                delay,
                                duration: 0.14,
                                type: 'square',
                                gain: 0.018
                            });
                        }
                    }["useGameAudio.useCallback[playIntroLoop].scheduleBar"]);
                    void tone({
                        frequency: 165,
                        delay: 0,
                        duration: 0.34,
                        type: 'triangle',
                        gain: 0.015
                    });
                    void tone({
                        frequency: 196,
                        delay: 0.4,
                        duration: 0.34,
                        type: 'triangle',
                        gain: 0.015
                    });
                    void tone({
                        frequency: 220,
                        delay: 0.8,
                        duration: 0.34,
                        type: 'triangle',
                        gain: 0.015
                    });
                    void tone({
                        frequency: 165,
                        delay: 1.2,
                        duration: 0.34,
                        type: 'triangle',
                        gain: 0.015
                    });
                }
            }["useGameAudio.useCallback[playIntroLoop].scheduleBar"];
            stopIntroLoop();
            scheduleBar();
            introLoopTimerRef.current = window.setInterval(scheduleBar, 1600);
        }
    }["useGameAudio.useCallback[playIntroLoop]"], [
        stopIntroLoop,
        tone
    ]);
    const getVoices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[getVoices]": ()=>{
            const speech = getSpeechSynthesis();
            if (!speech) {
                return [];
            }
            const voices = speech.getVoices();
            if (voices.length > 0) {
                voicesRef.current = voices;
            }
            return voicesRef.current;
        }
    }["useGameAudio.useCallback[getVoices]"], [
        getSpeechSynthesis
    ]);
    const speak = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useGameAudio.useCallback[speak]": (text, options)=>{
            if (("TURBOPACK compile-time value", "object") === 'undefined' || typeof window.SpeechSynthesisUtterance === 'undefined') {
                return;
            }
            const speech = getSpeechSynthesis();
            if (!speech) {
                return;
            }
            const { rate = 0.94, pitch = 0.86, volume = 0.9, useAlternateVoice = false, cancelCurrent = true } = options ?? {};
            const utterance = new window.SpeechSynthesisUtterance(clampVoiceText(text));
            utterance.rate = rate;
            utterance.pitch = pitch;
            utterance.volume = volume;
            utterance.lang = 'en-US';
            if (useAlternateVoice) {
                const voices = getVoices();
                const alternateVoice = voices.find({
                    "useGameAudio.useCallback[speak]": (voice)=>voice.lang.startsWith('en') && /female|zira|samantha|victoria|ava|allison|susan|karen/i.test(`${voice.name} ${voice.voiceURI}`)
                }["useGameAudio.useCallback[speak]"]) ?? voices.find({
                    "useGameAudio.useCallback[speak]": (voice)=>voice.lang.startsWith('en')
                }["useGameAudio.useCallback[speak]"]) ?? voices[0];
                if (alternateVoice) {
                    utterance.voice = alternateVoice;
                }
            }
            if (speechTimerRef.current) {
                window.clearTimeout(speechTimerRef.current);
                speechTimerRef.current = null;
            }
            if (cancelCurrent) {
                speech.cancel();
            }
            if (speech.paused) {
                speech.resume();
            }
            speechTimerRef.current = window.setTimeout({
                "useGameAudio.useCallback[speak]": ()=>{
                    speech.speak(utterance);
                }
            }["useGameAudio.useCallback[speak]"], cancelCurrent ? 40 : 0);
        }
    }["useGameAudio.useCallback[speak]"], [
        getSpeechSynthesis,
        getVoices
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useGameAudio.useEffect": ()=>{
            const speech = getSpeechSynthesis();
            if (!speech) {
                return;
            }
            const primeVoices = {
                "useGameAudio.useEffect.primeVoices": ()=>{
                    const voices = speech.getVoices();
                    if (voices.length > 0) {
                        voicesRef.current = voices;
                    }
                }
            }["useGameAudio.useEffect.primeVoices"];
            primeVoices();
            if (typeof speech.addEventListener === 'function') {
                speech.addEventListener('voiceschanged', primeVoices);
            }
            return ({
                "useGameAudio.useEffect": ()=>{
                    const currentSpeech = getSpeechSynthesis();
                    if (currentSpeech) {
                        currentSpeech.cancel();
                    }
                    if (speechTimerRef.current) {
                        window.clearTimeout(speechTimerRef.current);
                    }
                    if (typeof speech.removeEventListener === 'function') {
                        speech.removeEventListener('voiceschanged', primeVoices);
                    }
                    stopIntroLoop();
                    if (contextRef.current && contextRef.current.state !== 'closed') {
                        void contextRef.current.close();
                    }
                }
            })["useGameAudio.useEffect"];
        }
    }["useGameAudio.useEffect"], [
        getSpeechSynthesis,
        stopIntroLoop
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useGameAudio.useMemo": ()=>({
                unlock: ensureContext,
                playSiren,
                playTyping,
                playTypingBurst,
                playCorrect,
                playWrong,
                playPipelineReady,
                playIntroLoop,
                stopIntroLoop,
                speak
            })
    }["useGameAudio.useMemo"], [
        ensureContext,
        playSiren,
        playTyping,
        playTypingBurst,
        playCorrect,
        playWrong,
        playPipelineReady,
        playIntroLoop,
        stopIntroLoop,
        speak
    ]);
}
_s(useGameAudio, "3UFO/2xdr7mindC8szU3e/RZynk=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/lib/format.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OxaraEscapeGame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/fiber/dist/events-760a1017.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/fiber/dist/events-760a1017.esm.js [app-client] (ecmascript) <export C as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Float$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/drei/core/Float.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/drei/web/Html.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/drei/core/RoundedBox.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/@react-three/drei/core/Text.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/puzzles.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$use$2d$game$2d$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/use-game-audio.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/lib/format.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
const ROOM_SIZE = 16;
const ROOM_HALF = ROOM_SIZE / 2;
const CORRIDOR_HALF_HEIGHT = 2.8;
const START_POSITION = {
    x: -54,
    z: 0
};
const ROOM_SPACING = 30;
const PLAYER_SPEED = 10.4;
const PLAYER_RENDER_SYNC_MS = 24;
const PRESENCE_SYNC_MS = 800;
const FULLSCREEN_INTENT_KEY = 'oxara-prefer-fullscreen';
const FINAL_GATE_OFFSET_X = 3.1;
const FINAL_GATE_RADIUS = 3.3;
const ROOM_LAYOUT = [
    {
        id: 'launch',
        title: 'Launch Atrium',
        subtitle: 'Suit up and head into the failed build.',
        centerZ: 0,
        color: '#0ea5e9',
        corridorUnlock: 'start',
        poster: [
            'runner entry checkpoint',
            'status: awaiting siren',
            'path: css -> ts -> next -> react -> perf -> final',
            'reward: leaderboard glory'
        ]
    },
    {
        id: 'css',
        title: 'CSS Layout Lab',
        subtitle: 'Repair the broken layout system.',
        centerZ: 9,
        color: '#38bdf8',
        corridorUnlock: 'start',
        puzzleId: 'css',
        terminalLabel: 'CSS',
        poster: [
            'flexbox incident active',
            'cards escaped the grid',
            'align both axes to continue',
            'yes, margin is still innocent'
        ]
    },
    {
        id: 'typescript',
        title: 'TypeScript Core',
        subtitle: 'Recover strict typing before the compiler melts.',
        centerZ: -9,
        color: '#a855f7',
        corridorUnlock: 'css',
        puzzleId: 'typescript',
        terminalLabel: 'TS',
        poster: [
            'nullable user spotted',
            'compiler anxiety rising',
            'optional chaining recommended',
            'strict mode remembers everything'
        ]
    },
    {
        id: 'next',
        title: 'Next.js Routing Wing',
        subtitle: 'Patch the App Router and stabilise hydration.',
        centerZ: 9,
        color: '#22c55e',
        corridorUnlock: 'typescript',
        puzzleId: 'next',
        terminalLabel: 'NEXT',
        poster: [
            'route segment mismatch',
            'hydration disagreement detected',
            'app router owns this corridor',
            'please stop blaming the CDN'
        ]
    },
    {
        id: 'react',
        title: 'React State Forge',
        subtitle: 'Stabilise state updates before the UI drifts.',
        centerZ: -9,
        color: '#14b8a6',
        corridorUnlock: 'next',
        puzzleId: 'react',
        terminalLabel: 'REACT',
        poster: [
            'render loop pressure rising',
            'state queue jitter detected',
            'functional updates recommended',
            'hooks remain calm under pressure'
        ]
    },
    {
        id: 'performance',
        title: 'Performance Tuning Bay',
        subtitle: 'Cache expensive work before frames start dropping.',
        centerZ: 9,
        color: '#fb7185',
        corridorUnlock: 'react',
        puzzleId: 'performance',
        terminalLabel: 'PERF',
        poster: [
            're-render storm detected',
            'memoise the derived list',
            'cpu budget falling fast',
            'ship smooth frames or else'
        ]
    },
    {
        id: 'final',
        title: 'Release Gate',
        subtitle: 'Trigger the deploy and escape the FP failed build.',
        centerZ: 0,
        color: '#22c55e',
        corridorUnlock: 'performance',
        poster: [
            'all systems must be green',
            'countdown voice armed',
            'deploy lever behind green gate',
            'oxara will remember this run'
        ]
    }
];
const ROOM_CONFIGS = ROOM_LAYOUT.map(_c = (room, index)=>({
        ...room,
        centerX: START_POSITION.x + index * ROOM_SPACING
    }));
_c1 = ROOM_CONFIGS;
const ROOM_IDS = ROOM_CONFIGS.map(_c2 = (room)=>room.id);
_c3 = ROOM_IDS;
const FIRST_ROOM_CENTER_X = ROOM_CONFIGS[0]?.centerX ?? START_POSITION.x;
const FINAL_ROOM_CENTER_X = ROOM_CONFIGS[ROOM_CONFIGS.length - 1]?.centerX ?? START_POSITION.x;
const FINAL_ROOM_CENTER_Z = ROOM_CONFIGS[ROOM_CONFIGS.length - 1]?.centerZ ?? 0;
const SCENE_CENTER_X = (FIRST_ROOM_CENTER_X + FINAL_ROOM_CENTER_X) / 2;
const SCENE_WIDTH = FINAL_ROOM_CENTER_X - FIRST_ROOM_CENTER_X + ROOM_SIZE + 28;
const SCENE_DEPTH = 54;
const BUILD_PIPELINE_X = FINAL_ROOM_CENTER_X + 2;
const BUILD_PIPELINE_Z = FINAL_ROOM_CENTER_Z - 4.8;
const RELEASE_DOOR_X = FINAL_ROOM_CENTER_X + 3.6;
const RELEASE_DOOR_Z = FINAL_ROOM_CENTER_Z;
const MAP_ROOM_SPACING = 3.25;
const CONFETTI_COLORS = [
    '#38bdf8',
    '#22c55e',
    '#f472b6',
    '#fbbf24',
    '#a855f7',
    '#f97316'
];
const CELEBRATION_CONFETTI = Array.from({
    length: 54
}, (_, index)=>({
        baseX: FINAL_ROOM_CENTER_X - 9 + index % 9 * 2.2,
        baseY: 8.2 + Math.floor(index / 9) * 1.18 + index % 2 * 0.32,
        baseZ: -7 + index * 5 % 15,
        color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
        size: [
            0.15 + index % 3 * 0.04,
            0.34 + index % 4 * 0.08,
            0.05 + index % 2 * 0.02
        ],
        fallSpeed: 2.2 + index % 5 * 0.22,
        drift: 0.4 + index % 4 * 0.16,
        sway: 0.85 + index % 6 * 0.12,
        spin: [
            1.4 + index % 4 * 0.24,
            1.8 + index % 5 * 0.2,
            1.2 + index % 3 * 0.18
        ],
        phase: index * 0.41
    }));
const CELEBRATION_LOGOS = [
    {
        baseX: FINAL_ROOM_CENTER_X - 7.2,
        baseY: 4.2,
        baseZ: -5.4,
        color: '#38bdf8',
        scale: 0.94,
        bounce: 1.2,
        drift: 0.82,
        spin: 0.8,
        phase: 0.2
    },
    {
        baseX: FINAL_ROOM_CENTER_X - 2.8,
        baseY: 5.1,
        baseZ: 4.8,
        color: '#22c55e',
        scale: 1.04,
        bounce: 1.05,
        drift: 0.96,
        spin: 0.72,
        phase: 0.9
    },
    {
        baseX: FINAL_ROOM_CENTER_X + 2.6,
        baseY: 4.8,
        baseZ: -0.6,
        color: '#f472b6',
        scale: 0.88,
        bounce: 1.3,
        drift: 0.9,
        spin: 0.92,
        phase: 1.6
    },
    {
        baseX: FINAL_ROOM_CENTER_X + 6.8,
        baseY: 4.5,
        baseZ: 5.2,
        color: '#fbbf24',
        scale: 0.96,
        bounce: 1.15,
        drift: 0.86,
        spin: 0.84,
        phase: 2.4
    },
    {
        baseX: FINAL_ROOM_CENTER_X + 0.4,
        baseY: 6.1,
        baseZ: -5.8,
        color: '#a855f7',
        scale: 1.08,
        bounce: 1.4,
        drift: 1.04,
        spin: 0.76,
        phase: 3.1
    },
    {
        baseX: FINAL_ROOM_CENTER_X - 4.6,
        baseY: 5.8,
        baseZ: 1.8,
        color: '#f97316',
        scale: 0.9,
        bounce: 1.22,
        drift: 0.78,
        spin: 0.98,
        phase: 3.8
    }
];
function getPlayerHue(playerName) {
    return Array.from(playerName.toLowerCase()).reduce((total, char, index)=>total + char.charCodeAt(0) * (index + 17), 0) % 360;
}
function getPlayerAccent(playerName) {
    return `hsl(${getPlayerHue(playerName)}, 82%, 60%)`;
}
function getPlayerAccentTint(playerName, alpha) {
    return `hsla(${getPlayerHue(playerName)}, 82%, 60%, ${alpha})`;
}
function createRunId() {
    const cryptoObject = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
    if (cryptoObject?.randomUUID) {
        return cryptoObject.randomUUID();
    }
    if (cryptoObject?.getRandomValues) {
        const bytes = cryptoObject.getRandomValues(new Uint8Array(16));
        bytes[6] = bytes[6] & 0x0f | 0x40;
        bytes[8] = bytes[8] & 0x3f | 0x80;
        const hex = Array.from(bytes, (value)=>value.toString(16).padStart(2, '0'));
        return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
    }
    return `run-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}
function getRoomShortLabel(room) {
    if (room.terminalLabel) {
        return room.terminalLabel;
    }
    if (room.id === 'launch') {
        return 'START';
    }
    if (room.id === 'final') {
        return 'FINAL';
    }
    return room.id.toUpperCase();
}
function getMapRoomX(index) {
    return (index - (ROOM_CONFIGS.length - 1) / 2) * MAP_ROOM_SPACING;
}
function getCorridorPath(index) {
    const fromRoom = ROOM_CONFIGS[index];
    const toRoom = ROOM_CONFIGS[index + 1];
    if (!fromRoom || !toRoom) {
        return null;
    }
    const startX = fromRoom.centerX + ROOM_HALF;
    const endX = toRoom.centerX - ROOM_HALF;
    const turnX = (startX + endX) / 2;
    return {
        fromRoom,
        toRoom,
        startX,
        endX,
        turnX,
        startZ: fromRoom.centerZ,
        endZ: toRoom.centerZ
    };
}
function isWithinHorizontalCorridor(position, startX, endX, centerZ) {
    return position.x >= Math.min(startX, endX) - 0.6 && position.x <= Math.max(startX, endX) + 0.6 && Math.abs(position.z - centerZ) <= CORRIDOR_HALF_HEIGHT;
}
function isWithinVerticalCorridor(position, centerX, startZ, endZ) {
    return Math.abs(position.x - centerX) <= CORRIDOR_HALF_HEIGHT && position.z >= Math.min(startZ, endZ) - 0.6 && position.z <= Math.max(startZ, endZ) + 0.6;
}
function getPresenceWorldPosition(entry, index) {
    if (entry.position) {
        return [
            entry.position.x,
            -0.1,
            entry.position.z
        ];
    }
    const room = ROOM_CONFIGS.find((item)=>item.id === entry.currentRoom) ?? ROOM_CONFIGS[0];
    const offset = index % 3 * 0.8 - 0.8;
    return [
        room.centerX + offset,
        -0.1,
        room.centerZ + 4.8 - index % 2 * 0.7
    ];
}
const rotatingErrors = [
    'ERR_FP_418: merge queue returned I am a teapot',
    'WARN_LAYOUT_207: one div has become emotionally absolute',
    'ERR_HYDRATE_502: server and client disagree on reality',
    'ERR_CSS_404: margin-left not found in production',
    'WARN_TS_091: type narrowed itself into a corner'
];
const launchFeed = [
    {
        level: 'warn',
        text: 'pipeline/oxara-fp-web status changed to failed'
    },
    {
        level: 'error',
        text: 'release gate sealed after last red deployment'
    },
    {
        level: 'info',
        text: 'multi-room recovery route restored for solo runners'
    }
];
const initialState = {
    solvedIds: [],
    activePuzzleId: null,
    hintsUsed: 0,
    mistakes: 0,
    runCompleted: false,
    hasSubmitted: false,
    finishing: false
};
function isCorridorUnlocked(index, solvedIds, gameStarted) {
    if (!gameStarted) {
        return false;
    }
    const rightRoom = ROOM_CONFIGS[index + 1];
    if (!rightRoom) {
        return false;
    }
    if (rightRoom.corridorUnlock === 'start') {
        return true;
    }
    return solvedIds.includes(rightRoom.corridorUnlock);
}
function isInsideRoom(position, room) {
    return Math.abs(position.x - room.centerX) <= ROOM_HALF - 0.5 && Math.abs(position.z - room.centerZ) <= ROOM_HALF - 0.5;
}
function getCurrentRoom(position) {
    const exactRoom = ROOM_CONFIGS.find((room)=>isInsideRoom(position, room));
    if (exactRoom) {
        return exactRoom.id;
    }
    let nearest = ROOM_CONFIGS[0];
    let nearestDistance = Number.POSITIVE_INFINITY;
    ROOM_CONFIGS.forEach((room)=>{
        const distance = Math.hypot(position.x - room.centerX, position.z - room.centerZ);
        if (distance < nearestDistance) {
            nearest = room;
            nearestDistance = distance;
        }
    });
    return nearest.id;
}
function isWalkable(position, solvedIds, gameStarted) {
    if (!gameStarted) {
        return false;
    }
    const inRoom = ROOM_CONFIGS.some((room, index)=>{
        if (index > 0 && !isCorridorUnlocked(index - 1, solvedIds, gameStarted) && room.corridorUnlock !== 'start') {
            const previousRoom = ROOM_CONFIGS[index - 1];
            if (position.x > previousRoom.centerX + ROOM_HALF && position.x < room.centerX - ROOM_HALF) {
                return false;
            }
        }
        return isInsideRoom(position, room);
    });
    if (inRoom) {
        return true;
    }
    for(let index = 0; index < ROOM_CONFIGS.length - 1; index += 1){
        const corridorPath = getCorridorPath(index);
        if (!corridorPath || !isCorridorUnlocked(index, solvedIds, gameStarted)) {
            continue;
        }
        if (isWithinHorizontalCorridor(position, corridorPath.startX, corridorPath.turnX, corridorPath.startZ) || isWithinVerticalCorridor(position, corridorPath.turnX, corridorPath.startZ, corridorPath.endZ) || isWithinHorizontalCorridor(position, corridorPath.turnX, corridorPath.endX, corridorPath.endZ)) {
            return true;
        }
    }
    return false;
}
function getInteractionTarget(position, currentRoom, solvedIds) {
    const room = ROOM_CONFIGS.find((item)=>item.id === currentRoom);
    if (!room) {
        return null;
    }
    if (room.puzzleId && !solvedIds.includes(room.puzzleId)) {
        const stationDistance = Math.hypot(position.x - room.centerX, position.z - room.centerZ);
        if (stationDistance <= 3.35) {
            const puzzle = __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].find((item)=>item.id === room.puzzleId);
            if (!puzzle) {
                return null;
            }
            return {
                type: 'puzzle',
                puzzleId: room.puzzleId,
                roomId: room.id,
                label: `Repair ${puzzle.title}`
            };
        }
    }
    return null;
}
function isAtReleaseGate(position, currentRoom, doorUnlocked) {
    if (!doorUnlocked || currentRoom !== 'final') {
        return false;
    }
    const room = ROOM_CONFIGS.find((item)=>item.id === currentRoom);
    if (!room) {
        return false;
    }
    return Math.hypot(position.x - (room.centerX + FINAL_GATE_OFFSET_X), position.z - room.centerZ) <= FINAL_GATE_RADIUS;
}
function getResolvedRooms(solvedIds, runCompleted) {
    const resolved = new Set([
        'launch'
    ]);
    ROOM_CONFIGS.forEach((room)=>{
        if (room.puzzleId && solvedIds.includes(room.puzzleId)) {
            resolved.add(room.id);
        }
    });
    if (runCompleted) {
        resolved.add('final');
    }
    return resolved;
}
function getDoorLabel(index) {
    const rightRoom = ROOM_CONFIGS[index + 1];
    return rightRoom ? rightRoom.title : 'Release Gate';
}
function OxaraEscapeGame({ playerName }) {
    _s();
    const audio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$use$2d$game$2d$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameAudio"])();
    const [gameState, setGameState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState);
    const [startedAt, setStartedAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [finishedAt, setFinishedAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "OxaraEscapeGame.useState": ()=>Date.now()
    }["OxaraEscapeGame.useState"]);
    const [gameStarted, setGameStarted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [countdownValue, setCountdownValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [introSequenceRunning, setIntroSequenceRunning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showHint, setShowHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [, setSubmissionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [submittedEntry, setSubmittedEntry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [winnerAnnouncement, setWinnerAnnouncement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [celebrationActive, setCelebrationActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [didWinRun, setDidWinRun] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [, setActivityFeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(launchFeed);
    const [isFullscreen, setIsFullscreen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [playerPosition, setPlayerPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(START_POSITION);
    const [currentRoom, setCurrentRoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('launch');
    const [presenceEntries, setPresenceEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [roomTransition, setRoomTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [canvasEventTarget, setCanvasEventTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const finishTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const roomTransitionTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const countdownTimeoutsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const canvasPanelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const keysRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const roomAnnounceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('launch');
    const currentRoomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('launch');
    const playerPositionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(START_POSITION);
    const renderedPlayerPositionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(START_POSITION);
    const solvedIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const scoreRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const gameStateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(gameState);
    const finishTriggeredRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastPlayerRenderSyncRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const setCanvasPanelNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "OxaraEscapeGame.useCallback[setCanvasPanelNode]": (node)=>{
            canvasPanelRef.current = node;
            setCanvasEventTarget(node);
        }
    }["OxaraEscapeGame.useCallback[setCanvasPanelNode]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            gameStateRef.current = gameState;
        }
    }["OxaraEscapeGame.useEffect"], [
        gameState
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            currentRoomRef.current = currentRoom;
        }
    }["OxaraEscapeGame.useEffect"], [
        currentRoom
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            renderedPlayerPositionRef.current = playerPosition;
            if (!gameStarted) {
                playerPositionRef.current = playerPosition;
            }
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        playerPosition
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            solvedIdsRef.current = gameState.solvedIds;
        }
    }["OxaraEscapeGame.useEffect"], [
        gameState.solvedIds
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            scoreRef.current = Math.max(0, gameState.solvedIds.length * 125 + (gameState.solvedIds.length === __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].length ? 75 : 0) - gameState.hintsUsed * 20 - gameState.mistakes * 10);
        }
    }["OxaraEscapeGame.useEffect"], [
        gameState.hintsUsed,
        gameState.mistakes,
        gameState.solvedIds
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted || gameState.runCompleted || !startedAt) {
                return;
            }
            const interval = window.setInterval({
                "OxaraEscapeGame.useEffect.interval": ()=>{
                    setNow(Date.now());
                }
            }["OxaraEscapeGame.useEffect.interval"], 100);
            return ({
                "OxaraEscapeGame.useEffect": ()=>window.clearInterval(interval)
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        gameState.runCompleted,
        startedAt
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    if (finishTimerRef.current) {
                        window.clearTimeout(finishTimerRef.current);
                    }
                    if (roomTransitionTimerRef.current) {
                        window.clearTimeout(roomTransitionTimerRef.current);
                    }
                    countdownTimeoutsRef.current.forEach({
                        "OxaraEscapeGame.useEffect": (timeoutId)=>window.clearTimeout(timeoutId)
                    }["OxaraEscapeGame.useEffect"]);
                    countdownTimeoutsRef.current = [];
                    audio.stopIntroLoop();
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        audio.stopIntroLoop
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            const handleFullscreenChange = {
                "OxaraEscapeGame.useEffect.handleFullscreenChange": ()=>{
                    setIsFullscreen(document.fullscreenElement === canvasPanelRef.current);
                }
            }["OxaraEscapeGame.useEffect.handleFullscreenChange"];
            document.addEventListener('fullscreenchange', handleFullscreenChange);
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    document.removeEventListener('fullscreenchange', handleFullscreenChange);
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            const handleKeyDown = {
                "OxaraEscapeGame.useEffect.handleKeyDown": (event)=>{
                    const key = event.key.toLowerCase();
                    if ([
                        'w',
                        'a',
                        's',
                        'd',
                        'arrowup',
                        'arrowdown',
                        'arrowleft',
                        'arrowright'
                    ].includes(key)) {
                        keysRef.current[key] = true;
                    }
                }
            }["OxaraEscapeGame.useEffect.handleKeyDown"];
            const handleKeyUp = {
                "OxaraEscapeGame.useEffect.handleKeyUp": (event)=>{
                    const key = event.key.toLowerCase();
                    keysRef.current[key] = false;
                }
            }["OxaraEscapeGame.useEffect.handleKeyUp"];
            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('keyup', handleKeyUp);
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                    window.removeEventListener('keyup', handleKeyUp);
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted || gameState.activePuzzleId || gameState.runCompleted || gameState.finishing) {
                return;
            }
            let animationFrame = 0;
            let previousFrame = performance.now();
            lastPlayerRenderSyncRef.current = previousFrame;
            const syncRenderedPosition = {
                "OxaraEscapeGame.useEffect.syncRenderedPosition": (next, frameTime, force = false)=>{
                    const rendered = renderedPlayerPositionRef.current;
                    if (next.x === rendered.x && next.z === rendered.z) {
                        return;
                    }
                    if (force || frameTime - lastPlayerRenderSyncRef.current >= PLAYER_RENDER_SYNC_MS || Math.hypot(next.x - rendered.x, next.z - rendered.z) >= 0.42) {
                        renderedPlayerPositionRef.current = next;
                        setPlayerPosition(next);
                        lastPlayerRenderSyncRef.current = frameTime;
                    }
                }
            }["OxaraEscapeGame.useEffect.syncRenderedPosition"];
            const tick = {
                "OxaraEscapeGame.useEffect.tick": (frameTime)=>{
                    const delta = Math.min(0.033, (frameTime - previousFrame) / 1000);
                    previousFrame = frameTime;
                    let moveX = 0;
                    let moveZ = 0;
                    if (keysRef.current.w || keysRef.current.arrowup) {
                        moveZ -= 1;
                    }
                    if (keysRef.current.s || keysRef.current.arrowdown) {
                        moveZ += 1;
                    }
                    if (keysRef.current.a || keysRef.current.arrowleft) {
                        moveX -= 1;
                    }
                    if (keysRef.current.d || keysRef.current.arrowright) {
                        moveX += 1;
                    }
                    const current = playerPositionRef.current;
                    if (moveX === 0 && moveZ === 0) {
                        syncRenderedPosition(current, frameTime, true);
                        animationFrame = window.requestAnimationFrame(tick);
                        return;
                    }
                    const length = Math.hypot(moveX, moveZ) || 1;
                    const next = {
                        x: Number((current.x + moveX / length * PLAYER_SPEED * delta).toFixed(3)),
                        z: Number((current.z + moveZ / length * PLAYER_SPEED * delta).toFixed(3))
                    };
                    if (!isWalkable(next, solvedIdsRef.current, gameStarted)) {
                        syncRenderedPosition(current, frameTime, true);
                        animationFrame = window.requestAnimationFrame(tick);
                        return;
                    }
                    playerPositionRef.current = next;
                    syncRenderedPosition(next, frameTime);
                    animationFrame = window.requestAnimationFrame(tick);
                }
            }["OxaraEscapeGame.useEffect.tick"];
            animationFrame = window.requestAnimationFrame(tick);
            return ({
                "OxaraEscapeGame.useEffect": ()=>window.cancelAnimationFrame(animationFrame)
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        gameState.activePuzzleId,
        gameState.finishing,
        gameState.runCompleted
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            setCurrentRoom(getCurrentRoom(playerPosition));
        }
    }["OxaraEscapeGame.useEffect"], [
        playerPosition
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted || roomAnnounceRef.current === currentRoom) {
                return;
            }
            roomAnnounceRef.current = currentRoom;
            const room = ROOM_CONFIGS.find({
                "OxaraEscapeGame.useEffect.room": (item)=>item.id === currentRoom
            }["OxaraEscapeGame.useEffect.room"]);
            if (room) {
                pushFeed({
                    level: 'info',
                    text: `runner/${playerName} entered ${room.title.toLowerCase()}`
                });
                setRoomTransition(currentRoom);
                if (roomTransitionTimerRef.current) {
                    window.clearTimeout(roomTransitionTimerRef.current);
                }
                roomTransitionTimerRef.current = window.setTimeout({
                    "OxaraEscapeGame.useEffect": ()=>{
                        setRoomTransition(null);
                    }
                }["OxaraEscapeGame.useEffect"], 1600);
            }
        }
    }["OxaraEscapeGame.useEffect"], [
        currentRoom,
        gameStarted,
        playerName
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted) {
                return;
            }
            let cancelled = false;
            const loadPresence = {
                "OxaraEscapeGame.useEffect.loadPresence": async ()=>{
                    try {
                        const response = await fetch('/api/presence', {
                            cache: 'no-store'
                        });
                        if (!response.ok) {
                            return;
                        }
                        const data = await response.json();
                        if (!cancelled) {
                            setPresenceEntries(data);
                        }
                    } catch  {
                        if (!cancelled) {
                            setPresenceEntries([]);
                        }
                    }
                }
            }["OxaraEscapeGame.useEffect.loadPresence"];
            void loadPresence();
            const interval = window.setInterval(loadPresence, PRESENCE_SYNC_MS);
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    cancelled = true;
                    window.clearInterval(interval);
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted) {
                return;
            }
            const sendHeartbeat = {
                "OxaraEscapeGame.useEffect.sendHeartbeat": async ()=>{
                    try {
                        await fetch('/api/presence', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            cache: 'no-store',
                            body: JSON.stringify({
                                playerName,
                                currentRoom: currentRoomRef.current,
                                solvedIds: solvedIdsRef.current,
                                score: scoreRef.current,
                                runCompleted: gameStateRef.current.runCompleted,
                                position: playerPositionRef.current
                            })
                        });
                    } catch  {
                    // Presence is best-effort for the internal demo.
                    }
                }
            }["OxaraEscapeGame.useEffect.sendHeartbeat"];
            void sendHeartbeat();
            const interval = window.setInterval(sendHeartbeat, PRESENCE_SYNC_MS);
            return ({
                "OxaraEscapeGame.useEffect": ()=>window.clearInterval(interval)
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        playerName
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted) {
                return;
            }
            const handleUnload = {
                "OxaraEscapeGame.useEffect.handleUnload": ()=>{
                    if (!navigator.sendBeacon) {
                        return;
                    }
                    const payload = new Blob([
                        JSON.stringify({
                            playerName,
                            currentRoom: currentRoomRef.current,
                            solvedIds: solvedIdsRef.current,
                            score: scoreRef.current,
                            runCompleted: gameStateRef.current.runCompleted,
                            position: playerPositionRef.current
                        })
                    ], {
                        type: 'application/json'
                    });
                    navigator.sendBeacon('/api/presence', payload);
                }
            }["OxaraEscapeGame.useEffect.handleUnload"];
            window.addEventListener('beforeunload', handleUnload);
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    window.removeEventListener('beforeunload', handleUnload);
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        playerName
    ]);
    const activePuzzle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OxaraEscapeGame.useMemo[activePuzzle]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].find({
                "OxaraEscapeGame.useMemo[activePuzzle]": (puzzle)=>puzzle.id === gameState.activePuzzleId
            }["OxaraEscapeGame.useMemo[activePuzzle]"]) ?? null
    }["OxaraEscapeGame.useMemo[activePuzzle]"], [
        gameState.activePuzzleId
    ]);
    const doorUnlocked = gameState.solvedIds.length === __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].length;
    const score = Math.max(0, gameState.solvedIds.length * 125 + (doorUnlocked ? 75 : 0) - gameState.hintsUsed * 20 - gameState.mistakes * 10);
    const durationMs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OxaraEscapeGame.useMemo[durationMs]": ()=>{
            if (!gameStarted || !startedAt) {
                return 0;
            }
            const terminalTime = finishedAt ?? now;
            return Math.max(0, terminalTime - startedAt);
        }
    }["OxaraEscapeGame.useMemo[durationMs]"], [
        finishedAt,
        gameStarted,
        now,
        startedAt
    ]);
    const interactionTarget = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OxaraEscapeGame.useMemo[interactionTarget]": ()=>{
            if (!gameStarted || gameState.activePuzzleId || gameState.runCompleted || gameState.finishing) {
                return null;
            }
            return getInteractionTarget(playerPosition, currentRoom, gameState.solvedIds);
        }
    }["OxaraEscapeGame.useMemo[interactionTarget]"], [
        currentRoom,
        gameStarted,
        gameState.activePuzzleId,
        gameState.finishing,
        gameState.runCompleted,
        gameState.solvedIds,
        playerPosition
    ]);
    const resolvedRooms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OxaraEscapeGame.useMemo[resolvedRooms]": ()=>getResolvedRooms(gameState.solvedIds, gameState.runCompleted)
    }["OxaraEscapeGame.useMemo[resolvedRooms]"], [
        gameState.runCompleted,
        gameState.solvedIds
    ]);
    const visiblePresenceEntries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OxaraEscapeGame.useMemo[visiblePresenceEntries]": ()=>{
            if (!gameStarted) {
                return presenceEntries;
            }
            const selfEntry = {
                playerName,
                currentRoom,
                solvedIds: gameState.solvedIds,
                score,
                runCompleted: gameState.runCompleted,
                position: playerPosition,
                lastSeen: new Date().toISOString()
            };
            return [
                ...presenceEntries.filter({
                    "OxaraEscapeGame.useMemo[visiblePresenceEntries]": (entry)=>entry.playerName !== playerName
                }["OxaraEscapeGame.useMemo[visiblePresenceEntries]"]),
                selfEntry
            ].sort({
                "OxaraEscapeGame.useMemo[visiblePresenceEntries]": (a, b)=>a.playerName.localeCompare(b.playerName)
            }["OxaraEscapeGame.useMemo[visiblePresenceEntries]"]);
        }
    }["OxaraEscapeGame.useMemo[visiblePresenceEntries]"], [
        currentRoom,
        gameStarted,
        gameState.runCompleted,
        gameState.solvedIds,
        playerName,
        playerPosition,
        presenceEntries,
        score
    ]);
    const toggleFullscreen = async ()=>{
        if (!canvasPanelRef.current) {
            return;
        }
        try {
            if (document.fullscreenElement === canvasPanelRef.current) {
                await document.exitFullscreen();
                return;
            }
            await canvasPanelRef.current.requestFullscreen();
        } catch  {
            setSubmissionError('Fullscreen is not available in this browser.');
        }
    };
    const pushFeed = (entry)=>{
        setActivityFeed((current)=>[
                entry,
                ...current
            ].slice(0, 9));
    };
    const delayCountdownStep = (ms)=>new Promise((resolve)=>{
            const timeoutId = window.setTimeout(resolve, ms);
            countdownTimeoutsRef.current.push(timeoutId);
        });
    const isFirstFinisher = async ()=>{
        try {
            const response = await fetch('/api/presence', {
                cache: 'no-store'
            });
            if (!response.ok) {
                return true;
            }
            const entries = await response.json();
            return !entries.some((entry)=>entry.playerName !== playerName && entry.runCompleted);
        } catch  {
            return true;
        }
    };
    const launchMission = async ()=>{
        if (gameStarted || introSequenceRunning) {
            return;
        }
        countdownTimeoutsRef.current.forEach((timeoutId)=>window.clearTimeout(timeoutId));
        countdownTimeoutsRef.current = [];
        setIntroSequenceRunning(true);
        setSubmissionError(null);
        setWinnerAnnouncement(null);
        setCelebrationActive(false);
        setDidWinRun(null);
        finishTriggeredRef.current = false;
        try {
            const shouldPromoteCanvasFullscreen = window.sessionStorage.getItem(FULLSCREEN_INTENT_KEY) === '1';
            if (shouldPromoteCanvasFullscreen && canvasPanelRef.current && document.fullscreenElement !== canvasPanelRef.current) {
                try {
                    await canvasPanelRef.current.requestFullscreen();
                } catch  {
                // If fullscreen transfer fails, continue launching the run.
                } finally{
                    window.sessionStorage.removeItem(FULLSCREEN_INTENT_KEY);
                }
            }
            await audio.unlock();
            audio.playIntroLoop();
            audio.speak('O - X - A - R - A', {
                useAlternateVoice: true,
                rate: 0.78,
                pitch: 1.24
            });
            for (const step of [
                3,
                2,
                1
            ]){
                setCountdownValue(step);
                audio.speak(String(step), {
                    rate: 0.78,
                    pitch: 1.14,
                    useAlternateVoice: true
                });
                await delayCountdownStep(1000);
            }
            setCountdownValue(null);
            audio.stopIntroLoop();
            const launchTime = Date.now();
            setGameStarted(true);
            setStartedAt(launchTime);
            setNow(launchTime);
            playerPositionRef.current = START_POSITION;
            renderedPlayerPositionRef.current = START_POSITION;
            setPlayerPosition(START_POSITION);
            setCurrentRoom('launch');
            roomAnnounceRef.current = 'launch';
            pushFeed({
                level: 'info',
                text: `runner/${playerName} entered the failed build atrium`
            });
            await audio.playSiren();
            audio.speak('Oxara build recovery initiated. Walk through the virtual rooms, restore each system, then reach the release gate.');
        } finally{
            setCountdownValue(null);
            setIntroSequenceRunning(false);
            audio.stopIntroLoop();
            countdownTimeoutsRef.current = [];
        }
    };
    const openPuzzle = (puzzleId)=>{
        if (!gameStarted || gameState.runCompleted || gameState.finishing) {
            return;
        }
        const puzzle = __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].find((item)=>item.id === puzzleId);
        if (!puzzle) {
            return;
        }
        setShowHint(false);
        setGameState((current)=>({
                ...current,
                activePuzzleId: puzzleId
            }));
        void audio.playTyping();
        pushFeed({
            level: 'info',
            text: `${puzzle.systemLabel.toLowerCase()} terminal engaged`
        });
    };
    const closePuzzle = ()=>{
        setShowHint(false);
        setGameState((current)=>({
                ...current,
                activePuzzleId: null
            }));
        void audio.playTyping();
    };
    const handleHint = ()=>{
        if (!activePuzzle || showHint) {
            return;
        }
        setShowHint(true);
        setGameState((current)=>({
                ...current,
                hintsUsed: current.hintsUsed + 1
            }));
        pushFeed({
            level: 'warn',
            text: `${activePuzzle.systemLabel.toLowerCase()} hint consumed; score penalty applied`
        });
        void audio.playTypingBurst();
    };
    const handleAnswer = (optionIndex)=>{
        if (!activePuzzle) {
            return;
        }
        void audio.playTypingBurst();
        if (optionIndex === activePuzzle.answerIndex) {
            const currentPuzzleRoom = ROOM_CONFIGS.find((room)=>room.puzzleId === activePuzzle.id);
            const currentPuzzleRoomIndex = currentPuzzleRoom ? ROOM_CONFIGS.findIndex((room)=>room.id === currentPuzzleRoom.id) : -1;
            const nextRoom = currentPuzzleRoomIndex >= 0 ? ROOM_CONFIGS[currentPuzzleRoomIndex + 1] : null;
            setShowHint(false);
            setGameState((current)=>({
                    ...current,
                    activePuzzleId: null,
                    solvedIds: current.solvedIds.includes(activePuzzle.id) ? current.solvedIds : [
                        ...current.solvedIds,
                        activePuzzle.id
                    ]
                }));
            pushFeed({
                level: 'success',
                text: activePuzzle.successLine
            });
            if (nextRoom?.id === 'final') {
                pushFeed({
                    level: 'success',
                    text: 'release gate corridor unlocked; proceed to final room'
                });
                audio.speak(`${activePuzzle.title} recovered. Final release gate unlocked.`);
            } else if (currentPuzzleRoom && nextRoom) {
                pushFeed({
                    level: 'info',
                    text: `corridor to ${nextRoom.title} unlocked`
                });
                audio.speak(`${currentPuzzleRoom.title} recovered. ${nextRoom.title} unlocked.`);
            }
            void audio.playCorrect();
            return;
        }
        setGameState((current)=>({
                ...current,
                mistakes: current.mistakes + 1
            }));
        pushFeed({
            level: 'error',
            text: rotatingErrors[(gameState.mistakes + 1) % rotatingErrors.length]
        });
        void audio.playWrong();
    };
    const finalizeRun = async (completedEntry)=>{
        try {
            setSubmissionError(null);
            const response = await fetch('/api/leaderboard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(completedEntry)
            });
            if (!response.ok) {
                throw new Error('Unable to submit run');
            }
            const data = await response.json();
            setSubmittedEntry(data);
            setGameState((current)=>({
                    ...current,
                    runCompleted: true,
                    hasSubmitted: true,
                    finishing: false
                }));
            pushFeed({
                level: 'success',
                text: `leaderboard locked in for ${completedEntry.playerName}`
            });
        } catch (error) {
            setSubmittedEntry(completedEntry);
            setSubmissionError(error instanceof Error ? error.message : 'Unable to submit run');
            setGameState((current)=>({
                    ...current,
                    runCompleted: true,
                    finishing: false
                }));
            pushFeed({
                level: 'warn',
                text: 'run completed locally but leaderboard persistence could not be confirmed'
            });
        }
    };
    const handleFinish = async ()=>{
        if (!doorUnlocked || gameState.runCompleted || gameState.finishing || !startedAt) {
            return;
        }
        try {
            const completionTime = Date.now();
            const completedEntry = {
                id: createRunId(),
                playerName,
                durationMs: completionTime - startedAt,
                score,
                mistakes: gameState.mistakes,
                hintsUsed: gameState.hintsUsed,
                completedAt: new Date().toISOString()
            };
            finishTriggeredRef.current = true;
            const isWinner = await isFirstFinisher();
            setFinishedAt(completionTime);
            setGameState((current)=>({
                    ...current,
                    finishing: true,
                    activePuzzleId: null
                }));
            setSubmissionError(null);
            setWinnerAnnouncement(null);
            setCelebrationActive(false);
            setDidWinRun(null);
            pushFeed({
                level: 'success',
                text: 'release gate accepted the final recovery sequence'
            });
            await audio.playPipelineReady();
            audio.speak('Deploy countdown initiated. Three. Two. One. Build restored.');
            finishTimerRef.current = window.setTimeout(()=>{
                const finishLine = isWinner ? `Well done ${completedEntry.playerName}, you are the winner!` : 'Another runner reached the gate first.';
                setDidWinRun(isWinner);
                setWinnerAnnouncement(finishLine);
                setCelebrationActive(true);
                if (isWinner) {
                    pushFeed({
                        level: 'success',
                        text: `winner declared: ${completedEntry.playerName}`
                    });
                    audio.speak(finishLine, {
                        rate: 0.92,
                        pitch: 1.04,
                        cancelCurrent: false
                    });
                } else {
                    audio.speak(finishLine, {
                        rate: 0.94,
                        pitch: 1.02
                    });
                }
                void finalizeRun(completedEntry);
            }, 3200);
        } catch (error) {
            finishTriggeredRef.current = false;
            setSubmissionError(error instanceof Error ? error.message : 'Unable to complete run');
            pushFeed({
                level: 'error',
                text: 'release gate failed to complete; move away and re-enter to retry'
            });
        }
    };
    const handleInteraction = ()=>{
        if (!interactionTarget) {
            return;
        }
        openPuzzle(interactionTarget.puzzleId);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            const handleKeyDown = {
                "OxaraEscapeGame.useEffect.handleKeyDown": (event)=>{
                    if (event.key.toLowerCase() !== 'e') {
                        return;
                    }
                    if (!interactionTarget || gameState.activePuzzleId || !gameStarted) {
                        return;
                    }
                    event.preventDefault();
                    handleInteraction();
                }
            }["OxaraEscapeGame.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "OxaraEscapeGame.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                }
            })["OxaraEscapeGame.useEffect"];
        }
    }["OxaraEscapeGame.useEffect"], [
        gameStarted,
        gameState.activePuzzleId,
        interactionTarget
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OxaraEscapeGame.useEffect": ()=>{
            if (!gameStarted || gameState.activePuzzleId || gameState.finishing || gameState.runCompleted || finishTriggeredRef.current || !isAtReleaseGate(playerPosition, currentRoom, doorUnlocked)) {
                return;
            }
            void handleFinish();
        }
    }["OxaraEscapeGame.useEffect"], [
        currentRoom,
        doorUnlocked,
        gameStarted,
        gameState.activePuzzleId,
        gameState.finishing,
        gameState.runCompleted,
        handleFinish,
        playerPosition
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "game-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: setCanvasPanelNode,
                className: `canvas-panel ${isFullscreen ? 'is-fullscreen' : ''} ${!gameStarted ? 'is-intro' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-toolbar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "canvas-toolbar-button",
                            onClick: toggleFullscreen,
                            children: isFullscreen ? 'Exit fullscreen' : 'Fullscreen'
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1173,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-callout left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Movement"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotkey",
                                        children: "WASD"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1180,
                                        columnNumber: 13
                                    }, this),
                                    " or ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotkey",
                                        children: "Arrows"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1180,
                                        columnNumber: 53
                                    }, this),
                                    " to walk; ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hotkey",
                                        children: "E"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1180,
                                        columnNumber: 101
                                    }, this),
                                    " repairs puzzle terminals."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1179,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "canvas-callout right",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Current room"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1184,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: ROOM_CONFIGS.find((room)=>room.id === currentRoom)?.title
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1185,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1183,
                        columnNumber: 9
                    }, this),
                    roomTransition ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "room-transition-banner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Doorway transition"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1189,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: ROOM_CONFIGS.find((room)=>room.id === roomTransition)?.title
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1190,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: ROOM_CONFIGS.find((room)=>room.id === roomTransition)?.subtitle
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1191,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1188,
                        columnNumber: 11
                    }, this) : null,
                    interactionTarget ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "interaction-prompt",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Interaction ready"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1196,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: interactionTarget.label
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1197,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleInteraction,
                                children: "Press E or click here"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1198,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1195,
                        columnNumber: 11
                    }, this) : null,
                    canvasEventTarget ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                        eventSource: canvasEventTarget,
                        camera: {
                            position: [
                                START_POSITION.x,
                                18,
                                16
                            ],
                            fov: 52
                        },
                        shadows: {
                            type: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PCFShadowMap"]
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("color", {
                                attach: "background",
                                args: [
                                    '#050816'
                                ]
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1205,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fog", {
                                attach: "fog",
                                args: [
                                    '#050816',
                                    18,
                                    120
                                ]
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1206,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                                intensity: 0.86
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1207,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                                position: [
                                    10,
                                    16,
                                    12
                                ],
                                intensity: 1.8,
                                castShadow: true,
                                "shadow-mapSize-width": 2048,
                                "shadow-mapSize-height": 2048
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1208,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Scene, {
                                playerName: playerName,
                                playerPosition: playerPosition,
                                currentRoom: currentRoom,
                                solvedIds: gameState.solvedIds,
                                activePuzzleId: gameState.activePuzzleId,
                                doorUnlocked: doorUnlocked,
                                gameStarted: gameStarted,
                                finishing: gameState.finishing,
                                runCompleted: gameState.runCompleted,
                                celebrating: celebrationActive && didWinRun === true,
                                presenceEntries: visiblePresenceEntries
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraRig, {
                                playerPosition: playerPosition
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1222,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1204,
                        columnNumber: 11
                    }, this) : null,
                    !gameStarted && !countdownValue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "overlay",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "modal-card intro-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "intro-title",
                                    children: "ESCAPE THE FP FAILED BUILD"
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1229,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "modal-actions",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: launchMission,
                                        disabled: introSequenceRunning,
                                        children: introSequenceRunning ? 'Initializing...' : 'Launch room'
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1231,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1230,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1228,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1227,
                        columnNumber: 11
                    }, this) : null,
                    countdownValue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "countdown-overlay",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            className: "countdown-number",
                            children: countdownValue
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1241,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1240,
                        columnNumber: 11
                    }, this) : null,
                    celebrationActive && winnerAnnouncement ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "winner-overlay",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `winner-card ${didWinRun ? 'is-winner' : 'is-finish'}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: winnerAnnouncement
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1248,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: submittedEntry ? `Run saved in ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDuration"])(submittedEntry.durationMs)}.` : 'Saving your run and opening the celebration gate...'
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1249,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "footer-actions winner-actions",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/leaderboard",
                                        children: "View leaderboard"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1251,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1250,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1247,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1246,
                        columnNumber: 11
                    }, this) : null,
                    activePuzzle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "overlay",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "modal-card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: activePuzzle.systemLabel
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1260,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: activePuzzle.title
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1261,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: activePuzzle.question
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1262,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                    className: "code-block",
                                    children: activePuzzle.codeSnippet
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1263,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "answer-grid",
                                    children: activePuzzle.options.map((option, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "answer-button",
                                            onClick: ()=>handleAnswer(index),
                                            children: option
                                        }, option, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                            lineNumber: 1266,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1264,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "modal-actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: handleHint,
                                            disabled: showHint,
                                            children: showHint ? 'Hint revealed' : 'Use hint'
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                            lineNumber: 1272,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: closePuzzle,
                                            children: "Close"
                                        }, void 0, false, {
                                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                            lineNumber: 1275,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1271,
                                    columnNumber: 15
                                }, this),
                                showHint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "hint-box",
                                    children: activePuzzle.hint
                                }, void 0, false, {
                                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                    lineNumber: 1279,
                                    columnNumber: 27
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1259,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1258,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hud-panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hud-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Active runner"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1287,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: playerName
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1288,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stat-grid",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                        label: "Time",
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDuration"])(submittedEntry?.durationMs ?? durationMs)
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1290,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                        label: "Score",
                                        value: String(score)
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1291,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                        label: "Solved",
                                        value: `${gameState.solvedIds.length}/${__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$puzzles$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["puzzles"].length}`
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1292,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                        label: "Room",
                                        value: ROOM_CONFIGS.find((room)=>room.id === currentRoom)?.title ?? currentRoom
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1293,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1289,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1286,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hud-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Live 3D map"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1298,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MapOverview, {
                                playerName: playerName,
                                currentRoom: currentRoom,
                                resolvedRooms: resolvedRooms,
                                presenceEntries: visiblePresenceEntries
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1299,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1297,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hud-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Room progress"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1308,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "room-status-list",
                                children: ROOM_CONFIGS.map((room)=>{
                                    const isResolved = resolvedRooms.has(room.id) || room.id === 'final' && doorUnlocked;
                                    const isCurrent = room.id === currentRoom;
                                    const occupants = visiblePresenceEntries.filter((entry)=>entry.currentRoom === room.id);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `room-status-card ${isResolved ? 'resolved' : ''} ${isCurrent ? 'current' : ''}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: room.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                        lineNumber: 1318,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: room.subtitle
                                                    }, void 0, false, {
                                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                        lineNumber: 1319,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                lineNumber: 1317,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "room-status-meta",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `room-badge ${isResolved ? 'resolved' : ''}`,
                                                        children: isResolved ? 'Resolved' : 'Pending'
                                                    }, void 0, false, {
                                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                        lineNumber: 1322,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `room-badge ${isCurrent ? 'current' : ''}`,
                                                        children: isCurrent ? 'You are here' : `${occupants.length} active`
                                                    }, void 0, false, {
                                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                        lineNumber: 1323,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                lineNumber: 1321,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, room.id, true, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1316,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1309,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1307,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1285,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1170,
        columnNumber: 5
    }, this);
}
_s(OxaraEscapeGame, "z6PzzUNNSr5VFdi7vXSxDYF01xU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$use$2d$game$2d$audio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameAudio"]
    ];
});
_c4 = OxaraEscapeGame;
function StatCard({ label, value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stat-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: label
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1338,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: value
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1339,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1337,
        columnNumber: 5
    }, this);
}
_c5 = StatCard;
function Scene({ playerName, playerPosition, currentRoom, solvedIds, activePuzzleId, doorUnlocked, gameStarted, finishing, runCompleted, celebrating, presenceEntries }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                receiveShadow: true,
                position: [
                    SCENE_CENTER_X,
                    -1.3,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                        args: [
                            SCENE_WIDTH,
                            SCENE_DEPTH
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1362,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#08111f"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1363,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1361,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AlarmBeacon, {
                active: gameStarted && !doorUnlocked && !runCompleted
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1366,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BuildPipeline, {
                unlocked: doorUnlocked,
                finishing: finishing,
                completed: runCompleted,
                position: [
                    BUILD_PIPELINE_X,
                    -0.2,
                    BUILD_PIPELINE_Z
                ]
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1367,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(OxaraBanner, {
                playerName: playerName,
                position: [
                    FIRST_ROOM_CENTER_X,
                    4.1,
                    (ROOM_CONFIGS[0]?.centerZ ?? 0) - 5.7
                ]
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1368,
                columnNumber: 7
            }, this),
            ROOM_CONFIGS.map((room, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ConnectedRoom, {
                    room: room,
                    isCurrent: room.id === currentRoom,
                    solved: room.puzzleId ? solvedIds.includes(room.puzzleId) : room.id === 'launch' || runCompleted,
                    openLeft: index === 0 ? false : isCorridorUnlocked(index - 1, solvedIds, gameStarted),
                    openRight: index === ROOM_CONFIGS.length - 1 ? false : isCorridorUnlocked(index, solvedIds, gameStarted)
                }, room.id, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1371,
                    columnNumber: 9
                }, this)),
            ROOM_CONFIGS.slice(0, -1).map((room, index)=>{
                const nextRoom = ROOM_CONFIGS[index + 1];
                const unlocked = isCorridorUnlocked(index, solvedIds, gameStarted);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CorridorSection, {
                    fromRoom: room,
                    toRoom: nextRoom,
                    unlocked: unlocked,
                    label: getDoorLabel(index),
                    fromLabel: room.title,
                    toLabel: nextRoom.title,
                    fromColor: room.color,
                    toColor: nextRoom.color
                }, `${room.id}-${nextRoom.id}`, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1385,
                    columnNumber: 11
                }, this);
            }),
            ROOM_CONFIGS.filter((room)=>room.puzzleId).map((room)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PuzzleTerminal, {
                    roomId: room.id,
                    label: getRoomShortLabel(room),
                    position: [
                        room.centerX,
                        0.2,
                        room.centerZ
                    ],
                    color: room.color,
                    solved: room.puzzleId ? solvedIds.includes(room.puzzleId) : false,
                    active: activePuzzleId === room.puzzleId
                }, room.id, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1400,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ReleaseDoor, {
                unlocked: doorUnlocked,
                finishing: finishing,
                completed: runCompleted,
                position: [
                    RELEASE_DOOR_X,
                    0.25,
                    RELEASE_DOOR_Z
                ]
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1410,
                columnNumber: 7
            }, this),
            celebrating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(VictoryCelebration, {}, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1411,
                columnNumber: 22
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PlayerAvatar, {
                position: playerPosition,
                color: getPlayerAccent(playerName)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1413,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PresenceMarkers, {
                entries: presenceEntries,
                selfName: playerName
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1414,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1360,
        columnNumber: 5
    }, this);
}
_c6 = Scene;
function VictoryCelebration() {
    _s1();
    const confettiRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const logoRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "VictoryCelebration.useFrame": (state)=>{
            const elapsed = state.clock.elapsedTime;
            confettiRefs.current.forEach({
                "VictoryCelebration.useFrame": (piece, index)=>{
                    const config = CELEBRATION_CONFETTI[index];
                    if (!piece || !config) {
                        return;
                    }
                    const fallDistance = (elapsed * config.fallSpeed + config.phase * 1.4) % 12.8;
                    piece.position.x = config.baseX + Math.sin(elapsed * config.sway + config.phase) * (1 + config.drift);
                    piece.position.y = config.baseY - fallDistance;
                    piece.position.z = config.baseZ + Math.cos(elapsed * (config.sway * 0.92) + config.phase) * 1.15;
                    piece.rotation.x = elapsed * config.spin[0] + config.phase;
                    piece.rotation.y = elapsed * config.spin[1] + config.phase * 0.6;
                    piece.rotation.z = elapsed * config.spin[2] + config.phase * 0.8;
                }
            }["VictoryCelebration.useFrame"]);
            logoRefs.current.forEach({
                "VictoryCelebration.useFrame": (logo, index)=>{
                    const config = CELEBRATION_LOGOS[index];
                    if (!logo || !config) {
                        return;
                    }
                    logo.position.x = config.baseX + Math.sin(elapsed * config.drift + config.phase) * 1.8;
                    logo.position.y = config.baseY + Math.abs(Math.sin(elapsed * config.bounce + config.phase)) * 1.9;
                    logo.position.z = config.baseZ + Math.cos(elapsed * (config.drift + 0.26) + config.phase) * 1.4;
                    logo.rotation.x = Math.sin(elapsed * 1.6 + config.phase) * 0.22;
                    logo.rotation.y = Math.sin(elapsed * config.spin + config.phase) * 0.72;
                    logo.rotation.z = Math.cos(elapsed * 1.3 + config.phase) * 0.18;
                    const pulse = config.scale * (0.94 + Math.sin(elapsed * 2.4 + config.phase) * 0.08);
                    logo.scale.setScalar(pulse);
                }
            }["VictoryCelebration.useFrame"]);
        }
    }["VictoryCelebration.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    FINAL_ROOM_CENTER_X,
                    8.6,
                    0
                ],
                color: "#86efac",
                intensity: 14,
                distance: 28,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1463,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    FINAL_ROOM_CENTER_X - 4.4,
                    7.1,
                    -4.2
                ],
                color: "#38bdf8",
                intensity: 9.5,
                distance: 22,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1464,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    FINAL_ROOM_CENTER_X + 5.2,
                    6.4,
                    4.4
                ],
                color: "#f472b6",
                intensity: 8.5,
                distance: 21,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1465,
                columnNumber: 7
            }, this),
            CELEBRATION_CONFETTI.map((piece, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    ref: (node)=>{
                        if (node) {
                            confettiRefs.current[index] = node;
                        }
                    },
                    position: [
                        piece.baseX,
                        piece.baseY,
                        piece.baseZ
                    ],
                    castShadow: true,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                            args: piece.size
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1478,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                            color: piece.color,
                            emissive: piece.color,
                            emissiveIntensity: 0.82
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1479,
                            columnNumber: 11
                        }, this)
                    ]
                }, `victory-confetti-${index}`, true, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1468,
                    columnNumber: 9
                }, this)),
            CELEBRATION_LOGOS.map((logo, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                    ref: (node)=>{
                        if (node) {
                            logoRefs.current[index] = node;
                        }
                    },
                    position: [
                        logo.baseX,
                        logo.baseY,
                        logo.baseZ
                    ],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                            args: [
                                2.8,
                                0.88,
                                0.18
                            ],
                            radius: 0.18,
                            castShadow: true,
                            receiveShadow: true,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                color: "#111827",
                                emissive: logo.color,
                                emissiveIntensity: 0.54
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1494,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1493,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                            fontSize: 0.34,
                            position: [
                                0,
                                0.02,
                                0.12
                            ],
                            color: "#f8fafc",
                            anchorX: "center",
                            anchorY: "middle",
                            children: "OXARA"
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1496,
                            columnNumber: 11
                        }, this)
                    ]
                }, `victory-logo-${index}`, true, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1484,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1462,
        columnNumber: 5
    }, this);
}
_s1(VictoryCelebration, "z7ify7Ct0X0YPJNccjjmgbP7E2w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c7 = VictoryCelebration;
function CameraRig({ playerPosition }) {
    _s2();
    const { camera } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "CameraRig.useFrame": ()=>{
            camera.position.x += (playerPosition.x - camera.position.x) * 0.08;
            camera.position.y += (18 - camera.position.y) * 0.08;
            camera.position.z += (playerPosition.z + 16 - camera.position.z) * 0.08;
            camera.lookAt(playerPosition.x, 0.5, playerPosition.z - 1.5);
        }
    }["CameraRig.useFrame"]);
    return null;
}
_s2(CameraRig, "K6LkdZnP8OJ6UK0tVtTtxiafG3Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c8 = CameraRig;
function ConnectedRoom({ room, isCurrent, solved, openLeft, openRight }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            room.centerX,
            0,
            room.centerZ
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    0,
                    2.8,
                    0
                ],
                color: room.color,
                intensity: isCurrent ? 15 : solved ? 8 : 5.2,
                distance: 19,
                decay: 1.5
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1521,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    ROOM_SIZE,
                    0.5,
                    ROOM_SIZE
                ],
                radius: 0.12,
                position: [
                    0,
                    -0.9,
                    0
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: room.color,
                    emissiveIntensity: isCurrent ? 0.16 : solved ? 0.08 : 0.04
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1523,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1522,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                rotation: [
                    -Math.PI / 2,
                    0,
                    0
                ],
                position: [
                    0,
                    -0.63,
                    0
                ],
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ringGeometry", {
                        args: [
                            2.9,
                            6.6,
                            32
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1526,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: room.color,
                        emissive: room.color,
                        emissiveIntensity: isCurrent ? 0.85 : solved ? 0.4 : 0.18,
                        transparent: true,
                        opacity: 0.76
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1527,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1525,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WallSegment, {
                args: [
                    ROOM_SIZE,
                    3.2,
                    0.45
                ],
                position: [
                    0,
                    0.7,
                    -ROOM_HALF
                ],
                color: "#0f172a"
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1530,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WallSegment, {
                args: [
                    ROOM_SIZE,
                    3.2,
                    0.45
                ],
                position: [
                    0,
                    0.7,
                    ROOM_HALF
                ],
                color: "#0f172a"
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1531,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WallWithOpening, {
                side: "left",
                open: openLeft,
                color: "#0f172a",
                accentColor: room.color
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1532,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WallWithOpening, {
                side: "right",
                open: openRight,
                color: "#0f172a",
                accentColor: room.color
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1533,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RoomAccentLights, {
                room: room,
                isCurrent: isCurrent,
                solved: solved
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1535,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    11.8,
                    0.3,
                    1.8
                ],
                radius: 0.1,
                position: [
                    0,
                    3.1,
                    -6.6
                ],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: isCurrent ? room.color : '#1e293b',
                    emissive: room.color,
                    emissiveIntensity: isCurrent ? 0.9 : 0.22
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1538,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1537,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.46,
                position: [
                    0,
                    3.16,
                    -6.1
                ],
                color: "#f8fafc",
                anchorX: "center",
                anchorY: "middle",
                children: room.title
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1540,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.14,
                position: [
                    0,
                    2.7,
                    -6.1
                ],
                color: "#cbd5e1",
                anchorX: "center",
                anchorY: "middle",
                children: room.subtitle
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1543,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.16,
                position: [
                    0,
                    2.1,
                    6.1
                ],
                color: solved ? '#86efac' : '#fca5a5',
                anchorX: "center",
                anchorY: "middle",
                children: solved ? 'ROOM RESOLVED' : 'ROOM PENDING'
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1546,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1520,
        columnNumber: 5
    }, this);
}
_c9 = ConnectedRoom;
function RoomAccentLights({ room, isCurrent, solved }) {
    _s3();
    const railRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "RoomAccentLights.useFrame": (state)=>{
            railRefs.current.forEach({
                "RoomAccentLights.useFrame": (material, index)=>{
                    if (!material) {
                        return;
                    }
                    const base = isCurrent ? 1.1 : solved ? 0.62 : 0.34;
                    const pulse = base + Math.sin(state.clock.elapsedTime * 3.2 + index * 0.7) * (isCurrent ? 0.28 : 0.12);
                    material.emissiveIntensity = Math.max(0.12, pulse);
                }
            }["RoomAccentLights.useFrame"]);
        }
    }["RoomAccentLights.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            [
                -4.8,
                4.8
            ].map((z, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                    args: [
                        8.8,
                        0.16,
                        0.22
                    ],
                    radius: 0.05,
                    position: [
                        0,
                        2.45,
                        z
                    ],
                    castShadow: true,
                    receiveShadow: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: (node)=>{
                            if (node) {
                                railRefs.current[index] = node;
                            }
                        },
                        color: room.color,
                        emissive: room.color,
                        emissiveIntensity: 0.55
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1573,
                        columnNumber: 11
                    }, this)
                }, `ceiling-${z}`, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1572,
                    columnNumber: 9
                }, this)),
            [
                -5.3,
                5.3
            ].map((z, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                    args: [
                        3.2,
                        0.08,
                        0.24
                    ],
                    radius: 0.04,
                    position: [
                        0,
                        -0.6,
                        z * 0.45
                    ],
                    castShadow: true,
                    receiveShadow: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: (node)=>{
                            if (node) {
                                railRefs.current[index + 2] = node;
                            }
                        },
                        color: room.color,
                        emissive: room.color,
                        emissiveIntensity: 0.48
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1587,
                        columnNumber: 11
                    }, this)
                }, `runway-${z}`, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1586,
                    columnNumber: 9
                }, this)),
            [
                -5.7,
                5.7
            ].map((z, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                    args: [
                        0.36,
                        2.1,
                        0.36
                    ],
                    radius: 0.08,
                    position: [
                        5.8,
                        0.25,
                        z
                    ],
                    castShadow: true,
                    receiveShadow: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: (node)=>{
                            if (node) {
                                railRefs.current[index + 4] = node;
                            }
                        },
                        color: "#1e293b",
                        emissive: room.color,
                        emissiveIntensity: 0.34
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1601,
                        columnNumber: 11
                    }, this)
                }, `pillar-${z}`, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1600,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    1.8,
                    0.08,
                    7.8
                ],
                radius: 0.03,
                position: [
                    0,
                    -0.62,
                    0
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    ref: (node)=>{
                        if (node) {
                            railRefs.current[6] = node;
                        }
                    },
                    color: room.color,
                    emissive: room.color,
                    emissiveIntensity: 0.42,
                    transparent: true,
                    opacity: 0.78
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1614,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1613,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1570,
        columnNumber: 5
    }, this);
}
_s3(RoomAccentLights, "Xw47SBl58CZx8hAmxP0fOYMA5c4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c10 = RoomAccentLights;
function WallSegment({ args, position, color }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
        args: args,
        radius: 0.08,
        position: position,
        castShadow: true,
        receiveShadow: true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
            color: color
        }, void 0, false, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
            lineNumber: 1634,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1633,
        columnNumber: 5
    }, this);
}
_c11 = WallSegment;
function WallWithOpening({ side, open, color, accentColor }) {
    const x = side === 'left' ? -ROOM_HALF : ROOM_HALF;
    const rotation = [
        0,
        Math.PI / 2,
        0
    ];
    const openingWidth = CORRIDOR_HALF_HEIGHT * 2 + 0.8;
    const sideWallWidth = (ROOM_SIZE - openingWidth) / 2;
    const sideWallOffset = openingWidth / 2 + sideWallWidth / 2;
    const jambOffset = openingWidth / 2;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    sideWallWidth,
                    3.2,
                    0.45
                ],
                radius: 0.08,
                position: [
                    x,
                    0.7,
                    -sideWallOffset
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1650,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1649,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    sideWallWidth,
                    3.2,
                    0.45
                ],
                radius: 0.08,
                position: [
                    x,
                    0.7,
                    sideWallOffset
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1653,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1652,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    openingWidth + 0.6,
                    0.5,
                    0.34
                ],
                radius: 0.06,
                position: [
                    x,
                    1.96,
                    0
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#1e293b",
                    emissive: accentColor,
                    emissiveIntensity: open ? 1.1 : 0.32
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1656,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1655,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    0.32,
                    2.3,
                    0.26
                ],
                radius: 0.05,
                position: [
                    x,
                    0.82,
                    -jambOffset
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#1e293b",
                    emissive: accentColor,
                    emissiveIntensity: open ? 0.82 : 0.22
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1659,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1658,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    0.32,
                    2.3,
                    0.26
                ],
                radius: 0.05,
                position: [
                    x,
                    0.82,
                    jambOffset
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#1e293b",
                    emissive: accentColor,
                    emissiveIntensity: open ? 0.82 : 0.22
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1662,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1661,
                columnNumber: 7
            }, this),
            !open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    openingWidth + 0.1,
                    2.3,
                    0.16
                ],
                radius: 0.04,
                position: [
                    x,
                    0.45,
                    0
                ],
                rotation: rotation,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#7f1d1d",
                    emissive: "#ef4444",
                    emissiveIntensity: 0.42,
                    transparent: true,
                    opacity: 0.88
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1666,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1665,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1648,
        columnNumber: 5
    }, this);
}
_c12 = WallWithOpening;
function CorridorSection({ fromRoom, toRoom, unlocked, label, fromLabel, toLabel, fromColor, toColor }) {
    const corridorPath = getCorridorPath(ROOM_CONFIGS.findIndex((room)=>room.id === fromRoom.id));
    if (!corridorPath) {
        return null;
    }
    const { startX, endX, turnX, startZ, endZ } = corridorPath;
    const horizontalWidth = CORRIDOR_HALF_HEIGHT * 2;
    const firstSpan = Math.max(1.2, turnX - startX);
    const secondSpan = Math.max(1.2, endX - turnX);
    const verticalSpan = Math.max(1.2, Math.abs(endZ - startZ));
    const firstMidX = (startX + turnX) / 2;
    const secondMidX = (turnX + endX) / 2;
    const verticalMidZ = (startZ + endZ) / 2;
    const turnDirection = Math.sign(endZ - startZ) || 1;
    const corridorColor = unlocked ? '#38bdf8' : '#7f1d1d';
    const corridorGlow = unlocked ? 0.26 : 0.12;
    const cornerCaps = [
        [
            turnX - CORRIDOR_HALF_HEIGHT,
            0.15,
            startZ + turnDirection * CORRIDOR_HALF_HEIGHT
        ],
        [
            turnX + CORRIDOR_HALF_HEIGHT,
            0.15,
            startZ - turnDirection * CORRIDOR_HALF_HEIGHT
        ],
        [
            turnX - CORRIDOR_HALF_HEIGHT,
            0.15,
            endZ - turnDirection * CORRIDOR_HALF_HEIGHT
        ],
        [
            turnX + CORRIDOR_HALF_HEIGHT,
            0.15,
            endZ + turnDirection * CORRIDOR_HALF_HEIGHT
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    startX + 1.6,
                    1.7,
                    startZ
                ],
                color: fromColor,
                intensity: unlocked ? 7.2 : 2.1,
                distance: 10,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1700,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    turnX,
                    1.8,
                    verticalMidZ
                ],
                color: corridorColor,
                intensity: unlocked ? 5.6 : 1.6,
                distance: 9,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1701,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                position: [
                    endX - 1.6,
                    1.7,
                    endZ
                ],
                color: toColor,
                intensity: unlocked ? 7.2 : 2.1,
                distance: 10,
                decay: 1.7
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1702,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    firstSpan,
                    0.42,
                    horizontalWidth
                ],
                radius: 0.08,
                position: [
                    firstMidX,
                    -0.92,
                    startZ
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#0b1323"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1705,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1704,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    firstSpan,
                    2.2,
                    0.28
                ],
                radius: 0.06,
                position: [
                    firstMidX,
                    0.15,
                    startZ + CORRIDOR_HALF_HEIGHT
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: fromColor,
                    emissiveIntensity: unlocked ? 0.45 : 0.14
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1708,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1707,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    firstSpan,
                    2.2,
                    0.28
                ],
                radius: 0.06,
                position: [
                    firstMidX,
                    0.15,
                    startZ - CORRIDOR_HALF_HEIGHT
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: fromColor,
                    emissiveIntensity: unlocked ? 0.45 : 0.14
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1711,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1710,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    horizontalWidth,
                    0.42,
                    verticalSpan
                ],
                radius: 0.08,
                position: [
                    turnX,
                    -0.92,
                    verticalMidZ
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#0b1323"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1715,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1714,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    0.28,
                    2.2,
                    verticalSpan
                ],
                radius: 0.06,
                position: [
                    turnX + CORRIDOR_HALF_HEIGHT,
                    0.15,
                    verticalMidZ
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: unlocked ? '#38bdf8' : '#ef4444',
                    emissiveIntensity: unlocked ? 0.36 : 0.16
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1718,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1717,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    0.28,
                    2.2,
                    verticalSpan
                ],
                radius: 0.06,
                position: [
                    turnX - CORRIDOR_HALF_HEIGHT,
                    0.15,
                    verticalMidZ
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: unlocked ? '#38bdf8' : '#ef4444',
                    emissiveIntensity: unlocked ? 0.36 : 0.16
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1721,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1720,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    secondSpan,
                    0.42,
                    horizontalWidth
                ],
                radius: 0.08,
                position: [
                    secondMidX,
                    -0.92,
                    endZ
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#0b1323"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1725,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1724,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    secondSpan,
                    2.2,
                    0.28
                ],
                radius: 0.06,
                position: [
                    secondMidX,
                    0.15,
                    endZ + CORRIDOR_HALF_HEIGHT
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: toColor,
                    emissiveIntensity: unlocked ? 0.45 : 0.14
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1728,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1727,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    secondSpan,
                    2.2,
                    0.28
                ],
                radius: 0.06,
                position: [
                    secondMidX,
                    0.15,
                    endZ - CORRIDOR_HALF_HEIGHT
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827",
                    emissive: toColor,
                    emissiveIntensity: unlocked ? 0.45 : 0.14
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1731,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1730,
                columnNumber: 7
            }, this),
            cornerCaps.map((position, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                    args: [
                        0.38,
                        2.2,
                        0.38
                    ],
                    radius: 0.08,
                    position: position,
                    castShadow: true,
                    receiveShadow: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#111827",
                        emissive: corridorColor,
                        emissiveIntensity: unlocked ? 0.34 : 0.14
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1735,
                        columnNumber: 11
                    }, this)
                }, `corner-cap-${index}`, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1734,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.14,
                position: [
                    turnX,
                    2.48,
                    verticalMidZ
                ],
                color: "#e2e8f0",
                anchorX: "center",
                anchorY: "middle",
                children: [
                    fromLabel,
                    " → ",
                    toLabel
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1739,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AccessDoor, {
                position: [
                    startX + 1.6,
                    0.15,
                    startZ
                ],
                unlocked: unlocked,
                label: label
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1742,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1699,
        columnNumber: 5
    }, this);
}
_c13 = CorridorSection;
function AccessDoor({ position, unlocked, label }) {
    _s4();
    const materialRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "AccessDoor.useFrame": (state)=>{
            if (!materialRef.current) {
                return;
            }
            const pulse = unlocked ? 0.9 + Math.sin(state.clock.elapsedTime * 4) * 0.35 : 0.32 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
            materialRef.current.emissiveIntensity = pulse;
        }
    }["AccessDoor.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: position,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    0.9,
                    2.4,
                    4.8
                ],
                radius: 0.06,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    ref: materialRef,
                    color: unlocked ? '#14532d' : '#7f1d1d',
                    emissive: unlocked ? '#22c55e' : '#ef4444',
                    emissiveIntensity: 0.35
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1762,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1761,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.12,
                position: [
                    0,
                    1.65,
                    0
                ],
                rotation: [
                    0,
                    -Math.PI / 2,
                    0
                ],
                color: "#f8fafc",
                anchorX: "center",
                anchorY: "middle",
                children: unlocked ? `${label} OPEN` : `${label} LOCKED`
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1764,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1760,
        columnNumber: 5
    }, this);
}
_s4(AccessDoor, "QcOYtlUIqds7PvSzNOz2iSyWO9I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c14 = AccessDoor;
function PuzzleTerminal({ roomId, label, position, color, solved, active }) {
    _s5();
    const materialRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "PuzzleTerminal.useFrame": (state)=>{
            if (!materialRef.current) {
                return;
            }
            const base = solved ? 1.2 : active ? 1 : 0.55;
            const pulse = base + Math.sin(state.clock.elapsedTime * 5) * (solved ? 0.22 : 0.12);
            materialRef.current.emissiveIntensity = pulse;
        }
    }["PuzzleTerminal.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: position,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    2.2,
                    1.6,
                    1.6
                ],
                radius: 0.12,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1787,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1786,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    1.6,
                    0.9,
                    0.18
                ],
                radius: 0.08,
                position: [
                    0,
                    0.2,
                    0.82
                ],
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    ref: materialRef,
                    color: color,
                    emissive: color,
                    emissiveIntensity: 0.7
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1790,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1789,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.3,
                position: [
                    0,
                    0.16,
                    0.96
                ],
                color: "#f8fafc",
                anchorX: "center",
                anchorY: "middle",
                children: label
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1792,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.12,
                position: [
                    0,
                    -0.82,
                    0
                ],
                color: solved ? '#86efac' : '#fca5a5',
                anchorX: "center",
                anchorY: "middle",
                children: solved ? 'PATCHED' : `REPAIR ${roomId.toUpperCase()}`
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1795,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1785,
        columnNumber: 5
    }, this);
}
_s5(PuzzleTerminal, "QcOYtlUIqds7PvSzNOz2iSyWO9I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c15 = PuzzleTerminal;
function ReleaseDoor({ unlocked, finishing, completed, position }) {
    _s6();
    const doorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "ReleaseDoor.useFrame": (state)=>{
            if (!doorRef.current) {
                return;
            }
            const material = doorRef.current.material;
            material.emissiveIntensity = unlocked ? completed ? 2.2 : 1.35 + Math.sin(state.clock.elapsedTime * 6) * 0.24 : 0.42;
            doorRef.current.position.y = unlocked ? finishing ? 1.55 : completed ? 1.9 : 0.2 : 0.2;
        }
    }["ReleaseDoor.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: position,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                args: [
                    1.8,
                    3.4,
                    4.8
                ],
                radius: 0.1,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#111827"
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1818,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1817,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                ref: doorRef,
                position: [
                    0,
                    0.2,
                    0
                ],
                castShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                        args: [
                            1.22,
                            2.65,
                            4.1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1821,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: unlocked ? '#166534' : '#7f1d1d',
                        emissive: unlocked ? '#22c55e' : '#ef4444',
                        emissiveIntensity: 0.45
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1822,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1820,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.18,
                position: [
                    0,
                    2.5,
                    0
                ],
                rotation: [
                    0,
                    -Math.PI / 2,
                    0
                ],
                color: "#f8fafc",
                anchorX: "center",
                anchorY: "middle",
                children: completed ? 'BUILD RESTORED' : unlocked ? 'TRIGGER DEPLOY' : 'FINAL GATE LOCKED'
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1824,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1816,
        columnNumber: 5
    }, this);
}
_s6(ReleaseDoor, "gpMVaFFVTRDQPwvXRlxeOHs4T18=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c16 = ReleaseDoor;
function BuildPipeline({ unlocked, finishing, completed, position }) {
    _s7();
    const barsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const color = unlocked ? '#22c55e' : '#7f1d1d';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "BuildPipeline.useFrame": (state)=>{
            barsRef.current.forEach({
                "BuildPipeline.useFrame": (bar, index)=>{
                    const material = bar.material;
                    const time = state.clock.elapsedTime * (completed ? 5 : 3.3) + index * 0.45;
                    const amplitude = unlocked ? 0.45 : 0.16;
                    const base = unlocked ? finishing || completed ? 1.3 : 0.92 : 0.46;
                    bar.scale.y = Math.max(0.3, base + Math.sin(time) * amplitude);
                    material.emissiveIntensity = unlocked ? completed ? 2.2 : 1.45 : 0.5;
                }
            }["BuildPipeline.useFrame"]);
        }
    }["BuildPipeline.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: position,
        children: [
            new Array(7).fill(null).map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                    ref: (node)=>{
                        if (node) {
                            barsRef.current[index] = node;
                        }
                    },
                    position: [
                        -1.8 + index * 0.6,
                        0.15,
                        0
                    ],
                    castShadow: true,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                            args: [
                                0.32,
                                1,
                                0.32
                            ]
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1859,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                            color: color,
                            emissive: color,
                            emissiveIntensity: 0.65
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1860,
                            columnNumber: 11
                        }, this)
                    ]
                }, index, true, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1849,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.16,
                position: [
                    0,
                    1.35,
                    0
                ],
                color: "#cbd5e1",
                anchorX: "center",
                anchorY: "middle",
                children: completed ? 'PIPELINE GREEN' : unlocked ? 'DEPLOY READY' : 'PIPELINE RED'
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1863,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1847,
        columnNumber: 5
    }, this);
}
_s7(BuildPipeline, "zPNIKWJyYmqUN2sjsn/m288csTI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c17 = BuildPipeline;
function AlarmBeacon({ active }) {
    _s8();
    const lightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "AlarmBeacon.useFrame": (state)=>{
            if (!lightRef.current) {
                return;
            }
            const pulse = active ? 0.7 + Math.sin(state.clock.elapsedTime * 8) * 0.55 : 0.15;
            lightRef.current.emissiveIntensity = pulse;
        }
    }["AlarmBeacon.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            -54,
            3.7,
            0
        ],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.48,
                            0.48,
                            0.24,
                            18
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1885,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#111827"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1886,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1884,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    -0.08,
                    0
                ],
                castShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.3,
                            0.3,
                            0.14,
                            18
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1889,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: lightRef,
                        color: "#ef4444",
                        emissive: "#ef4444",
                        emissiveIntensity: 0.4
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1890,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1888,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1883,
        columnNumber: 5
    }, this);
}
_s8(AlarmBeacon, "Rhwz6s7yt2JYXd+0Q5s0JQ02+jk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c18 = AlarmBeacon;
function OxaraBanner({ playerName, position }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Float$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float"], {
        speed: 0.9,
        rotationIntensity: 0.08,
        floatIntensity: 0.12,
        position: position,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                    args: [
                        7.2,
                        1.12,
                        0.28
                    ],
                    radius: 0.18,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#111827",
                        emissive: "#0ea5e9",
                        emissiveIntensity: 0.22
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1901,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1900,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$Html$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Html"], {
                    position: [
                        0,
                        0.06,
                        0.19
                    ],
                    center: true,
                    transform: true,
                    sprite: true,
                    distanceFactor: 5.33,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scene-brand-banner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/oxara-logo.svg",
                                alt: "Oxara",
                                className: "scene-brand-logo"
                            }, void 0, false, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1905,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "scene-brand-copy",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "ESCAPE THE FP FAILED BUILD"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1907,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "solo recovery mode :: ",
                                            playerName
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 1908,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 1906,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1904,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1903,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
            lineNumber: 1899,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1898,
        columnNumber: 5
    }, this);
}
_c19 = OxaraBanner;
function AvatarBody({ color, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    0.1,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.42,
                            0.52,
                            1.4,
                            8
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1921,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: color,
                        emissive: color,
                        emissiveIntensity: 0.35
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1922,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1920,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                position: [
                    0,
                    1.05,
                    0
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                        args: [
                            0.34,
                            16,
                            16
                        ]
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1925,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        color: "#f8fafc"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 1926,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1924,
                columnNumber: 7
            }, this),
            label ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                fontSize: 0.13,
                position: [
                    0,
                    1.75,
                    0
                ],
                color: "#f8fafc",
                anchorX: "center",
                anchorY: "middle",
                children: label
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1929,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true);
}
_c20 = AvatarBody;
function PlayerAvatar({ position, color, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            position.x,
            -0.1,
            position.z
        ],
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AvatarBody, {
            color: color,
            label: label
        }, void 0, false, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
            lineNumber: 1940,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1939,
        columnNumber: 5
    }, this);
}
_c21 = PlayerAvatar;
function RemotePlayerAvatar({ entry, index }) {
    _s9();
    const groupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const targetPosition = getPresenceWorldPosition(entry, index);
    const initialPositionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(targetPosition);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "RemotePlayerAvatar.useFrame": ()=>{
            if (!groupRef.current) {
                return;
            }
            const deltaX = targetPosition[0] - groupRef.current.position.x;
            const deltaY = targetPosition[1] - groupRef.current.position.y;
            const deltaZ = targetPosition[2] - groupRef.current.position.z;
            const distance = Math.hypot(deltaX, deltaZ);
            if (distance > 12) {
                groupRef.current.position.set(targetPosition[0], targetPosition[1], targetPosition[2]);
                return;
            }
            groupRef.current.position.x += deltaX * 0.12;
            groupRef.current.position.y += deltaY * 0.12;
            groupRef.current.position.z += deltaZ * 0.12;
        }
    }["RemotePlayerAvatar.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: groupRef,
        position: initialPositionRef.current,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AvatarBody, {
            color: getPlayerAccent(entry.playerName),
            label: entry.playerName
        }, void 0, false, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
            lineNumber: 1972,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1971,
        columnNumber: 5
    }, this);
}
_s9(RemotePlayerAvatar, "jLjo2IxLEgqSmWFSpR1bqIqNSMs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$760a1017$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c22 = RemotePlayerAvatar;
function PresenceMarkers({ entries, selfName }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: entries.filter((entry)=>entry.playerName !== selfName).map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RemotePlayerAvatar, {
                entry: entry,
                index: index
            }, entry.playerName, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1982,
                columnNumber: 32
            }, this))
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1979,
        columnNumber: 5
    }, this);
}
_c23 = PresenceMarkers;
function MapOverview({ playerName, currentRoom, resolvedRooms, presenceEntries }) {
    _s10();
    const [mapEventTarget, setMapEventTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const setMapCanvasShellNode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MapOverview.useCallback[setMapCanvasShellNode]": (node)=>{
            setMapEventTarget(node);
        }
    }["MapOverview.useCallback[setMapCanvasShellNode]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "map-panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: setMapCanvasShellNode,
                className: "map-canvas-shell",
                children: mapEventTarget ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                    eventSource: mapEventTarget,
                    className: "map-canvas",
                    camera: {
                        position: [
                            0,
                            22,
                            28
                        ],
                        fov: 40
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                            intensity: 0.9
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1998,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                            position: [
                                8,
                                10,
                                8
                            ],
                            intensity: 1.3
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 1999,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MapScene, {
                            currentRoom: currentRoom,
                            resolvedRooms: resolvedRooms,
                            presenceEntries: presenceEntries,
                            selfName: playerName
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 2000,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                    lineNumber: 1997,
                    columnNumber: 11
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 1995,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "map-room-list",
                children: ROOM_CONFIGS.map((room)=>{
                    const occupants = presenceEntries.filter((entry)=>entry.currentRoom === room.id);
                    const isResolved = resolvedRooms.has(room.id);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `map-room-item ${room.id === currentRoom ? 'current' : ''} ${isResolved ? 'resolved' : ''}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: room.title
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2012,
                                        columnNumber: 17
                                    }, this),
                                    occupants.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "occupant-chip-list",
                                        children: occupants.map((entry)=>{
                                            const accent = getPlayerAccent(entry.playerName);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "occupant-chip",
                                                style: {
                                                    borderColor: getPlayerAccentTint(entry.playerName, 0.34),
                                                    background: getPlayerAccentTint(entry.playerName, 0.16),
                                                    color: accent
                                                },
                                                children: entry.playerName === playerName ? `${entry.playerName} (you)` : entry.playerName
                                            }, entry.playerName, false, {
                                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                                lineNumber: 2019,
                                                columnNumber: 25
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2014,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "No active runners"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2034,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 2011,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "map-room-badges",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `room-badge ${isResolved ? 'resolved' : ''}`,
                                        children: isResolved ? 'Resolved' : 'Pending'
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2038,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `room-badge ${room.id === currentRoom ? 'current' : ''}`,
                                        children: room.id === currentRoom ? 'You' : `${occupants.length}`
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2039,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 2037,
                                columnNumber: 15
                            }, this)
                        ]
                    }, room.id, true, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 2010,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 2004,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 1994,
        columnNumber: 5
    }, this);
}
_s10(MapOverview, "meCa1yF3u029YBp8M66BW9lS7WM=");
_c24 = MapOverview;
function MapScene({ currentRoom, resolvedRooms, presenceEntries, selfName }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: [
            0,
            -1.2,
            0
        ],
        children: ROOM_CONFIGS.map((room, roomIndex)=>{
            const isResolved = resolvedRooms.has(room.id);
            const isCurrent = room.id === currentRoom;
            const color = isCurrent ? '#38bdf8' : isResolved ? '#22c55e' : '#334155';
            const occupants = presenceEntries.filter((entry)=>entry.currentRoom === room.id);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                position: [
                    getMapRoomX(roomIndex),
                    0,
                    room.centerZ * 0.24
                ],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$RoundedBox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBox"], {
                        args: [
                            2.7,
                            0.45,
                            2.2
                        ],
                        radius: 0.08,
                        position: [
                            0,
                            0,
                            0
                        ],
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                            color: color,
                            emissive: color,
                            emissiveIntensity: isCurrent ? 0.95 : isResolved ? 0.55 : 0.12
                        }, void 0, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 2061,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 2060,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Text"], {
                        fontSize: 0.22,
                        position: [
                            0,
                            0.45,
                            0
                        ],
                        color: "#f8fafc",
                        anchorX: "center",
                        anchorY: "middle",
                        children: getRoomShortLabel(room)
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                        lineNumber: 2063,
                        columnNumber: 13
                    }, this),
                    occupants.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                            position: [
                                -0.65 + index * 0.42,
                                0.48,
                                0.62
                            ],
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.16,
                                            12,
                                            12
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2069,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: getPlayerAccent(entry.playerName),
                                        emissive: getPlayerAccent(entry.playerName),
                                        emissiveIntensity: entry.playerName === selfName ? 0.95 : 0.72
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                        lineNumber: 2070,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                                lineNumber: 2068,
                                columnNumber: 17
                            }, this)
                        }, entry.playerName, false, {
                            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                            lineNumber: 2067,
                            columnNumber: 15
                        }, this))
                ]
            }, room.id, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
                lineNumber: 2059,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx",
        lineNumber: 2051,
        columnNumber: 5
    }, this);
}
_c25 = MapScene;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16, _c17, _c18, _c19, _c20, _c21, _c22, _c23, _c24, _c25;
__turbopack_context__.k.register(_c, "ROOM_CONFIGS$ROOM_LAYOUT.map");
__turbopack_context__.k.register(_c1, "ROOM_CONFIGS");
__turbopack_context__.k.register(_c2, "ROOM_IDS$ROOM_CONFIGS.map");
__turbopack_context__.k.register(_c3, "ROOM_IDS");
__turbopack_context__.k.register(_c4, "OxaraEscapeGame");
__turbopack_context__.k.register(_c5, "StatCard");
__turbopack_context__.k.register(_c6, "Scene");
__turbopack_context__.k.register(_c7, "VictoryCelebration");
__turbopack_context__.k.register(_c8, "CameraRig");
__turbopack_context__.k.register(_c9, "ConnectedRoom");
__turbopack_context__.k.register(_c10, "RoomAccentLights");
__turbopack_context__.k.register(_c11, "WallSegment");
__turbopack_context__.k.register(_c12, "WallWithOpening");
__turbopack_context__.k.register(_c13, "CorridorSection");
__turbopack_context__.k.register(_c14, "AccessDoor");
__turbopack_context__.k.register(_c15, "PuzzleTerminal");
__turbopack_context__.k.register(_c16, "ReleaseDoor");
__turbopack_context__.k.register(_c17, "BuildPipeline");
__turbopack_context__.k.register(_c18, "AlarmBeacon");
__turbopack_context__.k.register(_c19, "OxaraBanner");
__turbopack_context__.k.register(_c20, "AvatarBody");
__turbopack_context__.k.register(_c21, "PlayerAvatar");
__turbopack_context__.k.register(_c22, "RemotePlayerAvatar");
__turbopack_context__.k.register(_c23, "PresenceMarkers");
__turbopack_context__.k.register(_c24, "MapOverview");
__turbopack_context__.k.register(_c25, "MapScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GamePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$oxara$2d$escape$2d$game$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/oxara-escape-fp-failed-build-starter/components/game/oxara-escape-game.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function GamePageContent() {
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const playerName = searchParams.get('player')?.trim() || 'anonymous-dev';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "game-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game-topbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        children: "← Back"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/leaderboard",
                        children: "Leaderboard"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$components$2f$game$2f$oxara$2d$escape$2d$game$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                playerName: playerName
            }, void 0, false, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(GamePageContent, "a+DZx9DY26Zf8FVy1bxe3vp9l1w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = GamePageContent;
function GamePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "game-page",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "game-topbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        children: "← Back"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                        lineNumber: 29,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/leaderboard",
                        children: "Leaderboard"
                    }, void 0, false, {
                        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                        lineNumber: 30,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
                lineNumber: 28,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
            lineNumber: 27,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$oxara$2d$escape$2d$fp$2d$failed$2d$build$2d$starter$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GamePageContent, {}, void 0, false, {
            fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Projects/oxara-escape-fp-failed-build-starter/app/game/page.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c1 = GamePage;
var _c, _c1;
__turbopack_context__.k.register(_c, "GamePageContent");
__turbopack_context__.k.register(_c1, "GamePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Projects_oxara-escape-fp-failed-build-starter_0hd.d~0._.js.map