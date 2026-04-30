'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, RoundedBox, Text } from '@react-three/drei';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PCFShadowMap, type Group, type Mesh, type MeshStandardMaterial } from 'three';
import { puzzles, type PuzzleId } from '@/components/game/puzzles';
import type { LeaderboardEntry, PresenceEntry, RoomId } from '@/components/game/types';
import { useGameAudio } from '@/components/game/use-game-audio';
import { formatDuration } from '@/lib/format';

type GameProps = {
  playerName: string;
};

type Position = {
  x: number;
  z: number;
};

type GameState = {
  solvedIds: PuzzleId[];
  activePuzzleId: PuzzleId | null;
  hintsUsed: number;
  mistakes: number;
  runCompleted: boolean;
  hasSubmitted: boolean;
  finishing: boolean;
};

type FeedEntry = {
  level: 'info' | 'warn' | 'error' | 'success';
  text: string;
};

type InteractionTarget =
  | {
      type: 'puzzle';
      puzzleId: PuzzleId;
      roomId: RoomId;
      label: string;
    }
  | null;

type RoomConfig = {
  id: RoomId;
  title: string;
  subtitle: string;
  centerX: number;
  centerZ: number;
  color: string;
  corridorUnlock: PuzzleId | 'start';
  puzzleId?: PuzzleId;
  terminalLabel?: string;
  poster: string[];
};

const ROOM_SIZE = 16;
const ROOM_HALF = ROOM_SIZE / 2;
const CORRIDOR_HALF_HEIGHT = 2.8;
const START_POSITION: Position = { x: -54, z: 0 };
const ROOM_SPACING = 30;
const PLAYER_SPEED = 10.4;
const PLAYER_RENDER_SYNC_MS = 24;
const PRESENCE_SYNC_MS = 800;
const FULLSCREEN_INTENT_KEY = 'oxara-prefer-fullscreen';
const FINAL_GATE_OFFSET_X = 3.1;
const FINAL_GATE_RADIUS = 3.3;
const ROOM_LAYOUT: Array<Omit<RoomConfig, 'centerX'>> = [
  {
    id: 'launch',
    title: 'Launch Atrium',
    subtitle: 'Suit up and head into the failed build.',
    centerZ: 0,
    color: '#0ea5e9',
    corridorUnlock: 'start',
    poster: ['runner entry checkpoint', 'status: awaiting siren', 'path: css -> ts -> next -> react -> perf -> final', 'reward: leaderboard glory']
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
    poster: ['flexbox incident active', 'cards escaped the grid', 'align both axes to continue', 'yes, margin is still innocent']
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
    poster: ['nullable user spotted', 'compiler anxiety rising', 'optional chaining recommended', 'strict mode remembers everything']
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
    poster: ['route segment mismatch', 'hydration disagreement detected', 'app router owns this corridor', 'please stop blaming the CDN']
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
    poster: ['render loop pressure rising', 'state queue jitter detected', 'functional updates recommended', 'hooks remain calm under pressure']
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
    poster: ['re-render storm detected', 'memoise the derived list', 'cpu budget falling fast', 'ship smooth frames or else']
  },
  {
    id: 'final',
    title: 'Release Gate',
    subtitle: 'Trigger the deploy and escape the FP failed build.',
    centerZ: 0,
    color: '#22c55e',
    corridorUnlock: 'performance',
    poster: ['all systems must be green', 'countdown voice armed', 'deploy lever behind green gate', 'oxara will remember this run']
  }
];

const ROOM_CONFIGS: RoomConfig[] = ROOM_LAYOUT.map((room, index) => ({
  ...room,
  centerX: START_POSITION.x + index * ROOM_SPACING
}));

const ROOM_IDS = ROOM_CONFIGS.map((room) => room.id);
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
const CONFETTI_COLORS = ['#38bdf8', '#22c55e', '#f472b6', '#fbbf24', '#a855f7', '#f97316'];
const CELEBRATION_CONFETTI = Array.from({ length: 54 }, (_, index) => ({
  baseX: FINAL_ROOM_CENTER_X - 9 + (index % 9) * 2.2,
  baseY: 8.2 + Math.floor(index / 9) * 1.18 + (index % 2) * 0.32,
  baseZ: -7 + ((index * 5) % 15),
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  size: [
    0.15 + (index % 3) * 0.04,
    0.34 + (index % 4) * 0.08,
    0.05 + (index % 2) * 0.02
  ] as [number, number, number],
  fallSpeed: 2.2 + (index % 5) * 0.22,
  drift: 0.4 + (index % 4) * 0.16,
  sway: 0.85 + (index % 6) * 0.12,
  spin: [
    1.4 + (index % 4) * 0.24,
    1.8 + (index % 5) * 0.2,
    1.2 + (index % 3) * 0.18
  ] as [number, number, number],
  phase: index * 0.41
}));
const CELEBRATION_LOGOS = [
  { baseX: FINAL_ROOM_CENTER_X - 7.2, baseY: 4.2, baseZ: -5.4, color: '#38bdf8', scale: 0.94, bounce: 1.2, drift: 0.82, spin: 0.8, phase: 0.2 },
  { baseX: FINAL_ROOM_CENTER_X - 2.8, baseY: 5.1, baseZ: 4.8, color: '#22c55e', scale: 1.04, bounce: 1.05, drift: 0.96, spin: 0.72, phase: 0.9 },
  { baseX: FINAL_ROOM_CENTER_X + 2.6, baseY: 4.8, baseZ: -0.6, color: '#f472b6', scale: 0.88, bounce: 1.3, drift: 0.9, spin: 0.92, phase: 1.6 },
  { baseX: FINAL_ROOM_CENTER_X + 6.8, baseY: 4.5, baseZ: 5.2, color: '#fbbf24', scale: 0.96, bounce: 1.15, drift: 0.86, spin: 0.84, phase: 2.4 },
  { baseX: FINAL_ROOM_CENTER_X + 0.4, baseY: 6.1, baseZ: -5.8, color: '#a855f7', scale: 1.08, bounce: 1.4, drift: 1.04, spin: 0.76, phase: 3.1 },
  { baseX: FINAL_ROOM_CENTER_X - 4.6, baseY: 5.8, baseZ: 1.8, color: '#f97316', scale: 0.9, bounce: 1.22, drift: 0.78, spin: 0.98, phase: 3.8 }
];

function getPlayerHue(playerName: string) {
  return Array.from(playerName.toLowerCase()).reduce((total, char, index) => total + char.charCodeAt(0) * (index + 17), 0) % 360;
}

function getPlayerAccent(playerName: string) {
  return `hsl(${getPlayerHue(playerName)}, 82%, 60%)`;
}

function getPlayerAccentTint(playerName: string, alpha: number) {
  return `hsla(${getPlayerHue(playerName)}, 82%, 60%, ${alpha})`;
}

function createRunId() {
  const cryptoObject = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;

  if (cryptoObject?.randomUUID) {
    return cryptoObject.randomUUID();
  }

  if (cryptoObject?.getRandomValues) {
    const bytes = cryptoObject.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = Array.from(bytes, (value) => value.toString(16).padStart(2, '0'));

    return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
  }

  return `run-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

function getRoomShortLabel(room: RoomConfig) {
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

function getMapRoomX(index: number) {
  return (index - (ROOM_CONFIGS.length - 1) / 2) * MAP_ROOM_SPACING;
}

function getCorridorPath(index: number) {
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

function isWithinHorizontalCorridor(position: Position, startX: number, endX: number, centerZ: number) {
  return (
    position.x >= Math.min(startX, endX) - 0.6 &&
    position.x <= Math.max(startX, endX) + 0.6 &&
    Math.abs(position.z - centerZ) <= CORRIDOR_HALF_HEIGHT
  );
}

function isWithinVerticalCorridor(position: Position, centerX: number, startZ: number, endZ: number) {
  return (
    Math.abs(position.x - centerX) <= CORRIDOR_HALF_HEIGHT &&
    position.z >= Math.min(startZ, endZ) - 0.6 &&
    position.z <= Math.max(startZ, endZ) + 0.6
  );
}

function getPresenceWorldPosition(entry: PresenceEntry, index: number): [number, number, number] {
  if (entry.position) {
    return [entry.position.x, -0.1, entry.position.z];
  }

  const room = ROOM_CONFIGS.find((item) => item.id === entry.currentRoom) ?? ROOM_CONFIGS[0];
  const offset = (index % 3) * 0.8 - 0.8;
  return [room.centerX + offset, -0.1, room.centerZ + 4.8 - (index % 2) * 0.7];
}

const rotatingErrors = [
  'ERR_FP_418: merge queue returned I am a teapot',
  'WARN_LAYOUT_207: one div has become emotionally absolute',
  'ERR_HYDRATE_502: server and client disagree on reality',
  'ERR_CSS_404: margin-left not found in production',
  'WARN_TS_091: type narrowed itself into a corner'
];

const launchFeed: FeedEntry[] = [
  { level: 'warn', text: 'pipeline/oxara-fp-web status changed to failed' },
  { level: 'error', text: 'release gate sealed after last red deployment' },
  { level: 'info', text: 'multi-room recovery route restored for solo runners' }
];

const initialState: GameState = {
  solvedIds: [],
  activePuzzleId: null,
  hintsUsed: 0,
  mistakes: 0,
  runCompleted: false,
  hasSubmitted: false,
  finishing: false
};

function isCorridorUnlocked(index: number, solvedIds: PuzzleId[], gameStarted: boolean) {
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

function isInsideRoom(position: Position, room: RoomConfig) {
  return Math.abs(position.x - room.centerX) <= ROOM_HALF - 0.5 && Math.abs(position.z - room.centerZ) <= ROOM_HALF - 0.5;
}

function getCurrentRoom(position: Position): RoomId {
  const exactRoom = ROOM_CONFIGS.find((room) => isInsideRoom(position, room));

  if (exactRoom) {
    return exactRoom.id;
  }

  let nearest = ROOM_CONFIGS[0];
  let nearestDistance = Number.POSITIVE_INFINITY;

  ROOM_CONFIGS.forEach((room) => {
    const distance = Math.hypot(position.x - room.centerX, position.z - room.centerZ);

    if (distance < nearestDistance) {
      nearest = room;
      nearestDistance = distance;
    }
  });

  return nearest.id;
}

function isWalkable(position: Position, solvedIds: PuzzleId[], gameStarted: boolean) {
  if (!gameStarted) {
    return false;
  }

  const inRoom = ROOM_CONFIGS.some((room, index) => {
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

  for (let index = 0; index < ROOM_CONFIGS.length - 1; index += 1) {
    const corridorPath = getCorridorPath(index);

    if (!corridorPath || !isCorridorUnlocked(index, solvedIds, gameStarted)) {
      continue;
    }

    if (
      isWithinHorizontalCorridor(position, corridorPath.startX, corridorPath.turnX, corridorPath.startZ) ||
      isWithinVerticalCorridor(position, corridorPath.turnX, corridorPath.startZ, corridorPath.endZ) ||
      isWithinHorizontalCorridor(position, corridorPath.turnX, corridorPath.endX, corridorPath.endZ)
    ) {
      return true;
    }
  }

  return false;
}

function getInteractionTarget(position: Position, currentRoom: RoomId, solvedIds: PuzzleId[]): InteractionTarget {
  const room = ROOM_CONFIGS.find((item) => item.id === currentRoom);

  if (!room) {
    return null;
  }

  if (room.puzzleId && !solvedIds.includes(room.puzzleId)) {
    const stationDistance = Math.hypot(position.x - room.centerX, position.z - room.centerZ);

    if (stationDistance <= 3.35) {
      const puzzle = puzzles.find((item) => item.id === room.puzzleId);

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

function isAtReleaseGate(position: Position, currentRoom: RoomId, doorUnlocked: boolean) {
  if (!doorUnlocked || currentRoom !== 'final') {
    return false;
  }

  const room = ROOM_CONFIGS.find((item) => item.id === currentRoom);

  if (!room) {
    return false;
  }

  return Math.hypot(position.x - (room.centerX + FINAL_GATE_OFFSET_X), position.z - room.centerZ) <= FINAL_GATE_RADIUS;
}

function getResolvedRooms(solvedIds: PuzzleId[], runCompleted: boolean) {
  const resolved = new Set<RoomId>(['launch']);

  ROOM_CONFIGS.forEach((room) => {
    if (room.puzzleId && solvedIds.includes(room.puzzleId)) {
      resolved.add(room.id);
    }
  });

  if (runCompleted) {
    resolved.add('final');
  }

  return resolved;
}

function getDoorLabel(index: number) {
  const rightRoom = ROOM_CONFIGS[index + 1];
  return rightRoom ? rightRoom.title : 'Release Gate';
}

export default function OxaraEscapeGame({ playerName }: GameProps) {
  const audio = useGameAudio();
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const [gameStarted, setGameStarted] = useState(false);
  const [countdownValue, setCountdownValue] = useState<number | null>(null);
  const [introSequenceRunning, setIntroSequenceRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [, setSubmissionError] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<LeaderboardEntry | null>(null);
  const [winnerAnnouncement, setWinnerAnnouncement] = useState<string | null>(null);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [didWinRun, setDidWinRun] = useState<boolean | null>(null);
  const [, setActivityFeed] = useState<FeedEntry[]>(launchFeed);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playerPosition, setPlayerPosition] = useState<Position>(START_POSITION);
  const [currentRoom, setCurrentRoom] = useState<RoomId>('launch');
  const [presenceEntries, setPresenceEntries] = useState<PresenceEntry[]>([]);
  const [roomTransition, setRoomTransition] = useState<RoomId | null>(null);
  const [canvasEventTarget, setCanvasEventTarget] = useState<HTMLDivElement | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const roomTransitionTimerRef = useRef<number | null>(null);
  const countdownTimeoutsRef = useRef<number[]>([]);
  const canvasPanelRef = useRef<HTMLDivElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const roomAnnounceRef = useRef<RoomId>('launch');
  const currentRoomRef = useRef<RoomId>('launch');
  const playerPositionRef = useRef<Position>(START_POSITION);
  const renderedPlayerPositionRef = useRef<Position>(START_POSITION);
  const solvedIdsRef = useRef<PuzzleId[]>([]);
  const scoreRef = useRef(0);
  const gameStateRef = useRef(gameState);
  const finishTriggeredRef = useRef(false);
  const lastPlayerRenderSyncRef = useRef(0);

  const setCanvasPanelNode = useCallback((node: HTMLDivElement | null) => {
    canvasPanelRef.current = node;
    setCanvasEventTarget(node);
  }, []);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    currentRoomRef.current = currentRoom;
  }, [currentRoom]);

  useEffect(() => {
    renderedPlayerPositionRef.current = playerPosition;

    if (!gameStarted) {
      playerPositionRef.current = playerPosition;
    }
  }, [gameStarted, playerPosition]);

  useEffect(() => {
    solvedIdsRef.current = gameState.solvedIds;
  }, [gameState.solvedIds]);

  useEffect(() => {
    scoreRef.current = Math.max(0, gameState.solvedIds.length * 125 + (gameState.solvedIds.length === puzzles.length ? 75 : 0) - gameState.hintsUsed * 20 - gameState.mistakes * 10);
  }, [gameState.hintsUsed, gameState.mistakes, gameState.solvedIds]);

  useEffect(() => {
    if (!gameStarted || gameState.runCompleted || !startedAt) {
      return;
    }

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 100);

    return () => window.clearInterval(interval);
  }, [gameStarted, gameState.runCompleted, startedAt]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current) {
        window.clearTimeout(finishTimerRef.current);
      }

      if (roomTransitionTimerRef.current) {
        window.clearTimeout(roomTransitionTimerRef.current);
      }

      countdownTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
      countdownTimeoutsRef.current = [];
      audio.stopIntroLoop();
    };
  }, [audio.stopIntroLoop]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === canvasPanelRef.current);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        keysRef.current[key] = true;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      keysRef.current[key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (!gameStarted || gameState.activePuzzleId || gameState.runCompleted || gameState.finishing) {
      return;
    }

    let animationFrame = 0;
    let previousFrame = performance.now();
    lastPlayerRenderSyncRef.current = previousFrame;

    const syncRenderedPosition = (next: Position, frameTime: number, force = false) => {
      const rendered = renderedPlayerPositionRef.current;

      if (next.x === rendered.x && next.z === rendered.z) {
        return;
      }

      if (force || frameTime - lastPlayerRenderSyncRef.current >= PLAYER_RENDER_SYNC_MS || Math.hypot(next.x - rendered.x, next.z - rendered.z) >= 0.42) {
        renderedPlayerPositionRef.current = next;
        setPlayerPosition(next);
        lastPlayerRenderSyncRef.current = frameTime;
      }
    };

    const tick = (frameTime: number) => {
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
      const next: Position = {
        x: Number((current.x + (moveX / length) * PLAYER_SPEED * delta).toFixed(3)),
        z: Number((current.z + (moveZ / length) * PLAYER_SPEED * delta).toFixed(3))
      };

      if (!isWalkable(next, solvedIdsRef.current, gameStarted)) {
        syncRenderedPosition(current, frameTime, true);
        animationFrame = window.requestAnimationFrame(tick);
        return;
      }

      playerPositionRef.current = next;
      syncRenderedPosition(next, frameTime);

      animationFrame = window.requestAnimationFrame(tick);
    };

    animationFrame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [gameStarted, gameState.activePuzzleId, gameState.finishing, gameState.runCompleted]);

  useEffect(() => {
    setCurrentRoom(getCurrentRoom(playerPosition));
  }, [playerPosition]);

  useEffect(() => {
    if (!gameStarted || roomAnnounceRef.current === currentRoom) {
      return;
    }

    roomAnnounceRef.current = currentRoom;
    const room = ROOM_CONFIGS.find((item) => item.id === currentRoom);

    if (room) {
      pushFeed({ level: 'info', text: `runner/${playerName} entered ${room.title.toLowerCase()}` });
      setRoomTransition(currentRoom);

      if (roomTransitionTimerRef.current) {
        window.clearTimeout(roomTransitionTimerRef.current);
      }

      roomTransitionTimerRef.current = window.setTimeout(() => {
        setRoomTransition(null);
      }, 1600);
    }
  }, [currentRoom, gameStarted, playerName]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    let cancelled = false;

    const loadPresence = async () => {
      try {
        const response = await fetch('/api/presence', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as PresenceEntry[];

        if (!cancelled) {
          setPresenceEntries(data);
        }
      } catch {
        if (!cancelled) {
          setPresenceEntries([]);
        }
      }
    };

    void loadPresence();
    const interval = window.setInterval(loadPresence, PRESENCE_SYNC_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const sendHeartbeat = async () => {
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
      } catch {
        // Presence is best-effort for the internal demo.
      }
    };

    void sendHeartbeat();
    const interval = window.setInterval(sendHeartbeat, PRESENCE_SYNC_MS);

    return () => window.clearInterval(interval);
  }, [gameStarted, playerName]);

  useEffect(() => {
    if (!gameStarted) {
      return;
    }

    const handleUnload = () => {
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
      ], { type: 'application/json' });

      navigator.sendBeacon('/api/presence', payload);
    };

    window.addEventListener('beforeunload', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [gameStarted, playerName]);

  const activePuzzle = useMemo(
    () => puzzles.find((puzzle) => puzzle.id === gameState.activePuzzleId) ?? null,
    [gameState.activePuzzleId]
  );

  const doorUnlocked = gameState.solvedIds.length === puzzles.length;
  const score = Math.max(0, gameState.solvedIds.length * 125 + (doorUnlocked ? 75 : 0) - gameState.hintsUsed * 20 - gameState.mistakes * 10);
  const durationMs = useMemo(() => {
    if (!gameStarted || !startedAt) {
      return 0;
    }

    const terminalTime = finishedAt ?? now;
    return Math.max(0, terminalTime - startedAt);
  }, [finishedAt, gameStarted, now, startedAt]);

  const interactionTarget = useMemo(() => {
    if (!gameStarted || gameState.activePuzzleId || gameState.runCompleted || gameState.finishing) {
      return null;
    }

    return getInteractionTarget(playerPosition, currentRoom, gameState.solvedIds);
  }, [currentRoom, gameStarted, gameState.activePuzzleId, gameState.finishing, gameState.runCompleted, gameState.solvedIds, playerPosition]);

  const resolvedRooms = useMemo(() => getResolvedRooms(gameState.solvedIds, gameState.runCompleted), [gameState.runCompleted, gameState.solvedIds]);

  const visiblePresenceEntries = useMemo(() => {
    if (!gameStarted) {
      return presenceEntries;
    }

    const selfEntry: PresenceEntry = {
      playerName,
      currentRoom,
      solvedIds: gameState.solvedIds,
      score,
      runCompleted: gameState.runCompleted,
      position: playerPosition,
      lastSeen: new Date().toISOString()
    };

    return [
      ...presenceEntries.filter((entry) => entry.playerName !== playerName),
      selfEntry
    ].sort((a, b) => a.playerName.localeCompare(b.playerName));
  }, [currentRoom, gameStarted, gameState.runCompleted, gameState.solvedIds, playerName, playerPosition, presenceEntries, score]);



  const toggleFullscreen = async () => {
    if (!canvasPanelRef.current) {
      return;
    }

    try {
      if (document.fullscreenElement === canvasPanelRef.current) {
        await document.exitFullscreen();
        return;
      }

      await canvasPanelRef.current.requestFullscreen();
    } catch {
      setSubmissionError('Fullscreen is not available in this browser.');
    }
  };

  const pushFeed = (entry: FeedEntry) => {
    setActivityFeed((current) => [entry, ...current].slice(0, 9));
  };

  const delayCountdownStep = (ms: number) =>
    new Promise<void>((resolve) => {
      const timeoutId = window.setTimeout(resolve, ms);
      countdownTimeoutsRef.current.push(timeoutId);
    });

  const isFirstFinisher = async () => {
    try {
      const response = await fetch('/api/presence', { cache: 'no-store' });

      if (!response.ok) {
        return true;
      }

      const entries = (await response.json()) as PresenceEntry[];
      return !entries.some((entry) => entry.playerName !== playerName && entry.runCompleted);
    } catch {
      return true;
    }
  };

  const launchMission = async () => {
    if (gameStarted || introSequenceRunning) {
      return;
    }

    countdownTimeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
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
        } catch {
          // If fullscreen transfer fails, continue launching the run.
        } finally {
          window.sessionStorage.removeItem(FULLSCREEN_INTENT_KEY);
        }
      }

      await audio.unlock();
      audio.playIntroLoop();
      audio.speak('O - X - A - R - A', { useAlternateVoice: true, rate: 0.78, pitch: 1.24 });

      for (const step of [3, 2, 1]) {
        setCountdownValue(step);
        audio.speak(String(step), { rate: 0.78, pitch: 1.14, useAlternateVoice: true });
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
      pushFeed({ level: 'info', text: `runner/${playerName} entered the failed build atrium` });
      await audio.playSiren();
      audio.speak('Oxara build recovery initiated. Walk through the virtual rooms, restore each system, then reach the release gate.');
    } finally {
      setCountdownValue(null);
      setIntroSequenceRunning(false);
      audio.stopIntroLoop();
      countdownTimeoutsRef.current = [];
    }
  };

  const openPuzzle = (puzzleId: PuzzleId) => {
    if (!gameStarted || gameState.runCompleted || gameState.finishing) {
      return;
    }

    const puzzle = puzzles.find((item) => item.id === puzzleId);

    if (!puzzle) {
      return;
    }

    setShowHint(false);
    setGameState((current) => ({
      ...current,
      activePuzzleId: puzzleId
    }));
    void audio.playTyping();
    pushFeed({ level: 'info', text: `${puzzle.systemLabel.toLowerCase()} terminal engaged` });
  };

  const closePuzzle = () => {
    setShowHint(false);
    setGameState((current) => ({
      ...current,
      activePuzzleId: null
    }));
    void audio.playTyping();
  };

  const handleHint = () => {
    if (!activePuzzle || showHint) {
      return;
    }

    setShowHint(true);
    setGameState((current) => ({
      ...current,
      hintsUsed: current.hintsUsed + 1
    }));
    pushFeed({ level: 'warn', text: `${activePuzzle.systemLabel.toLowerCase()} hint consumed; score penalty applied` });
    void audio.playTypingBurst();
  };

  const handleAnswer = (optionIndex: number) => {
    if (!activePuzzle) {
      return;
    }

    void audio.playTypingBurst();

    if (optionIndex === activePuzzle.answerIndex) {
      const currentPuzzleRoom = ROOM_CONFIGS.find((room) => room.puzzleId === activePuzzle.id);
      const currentPuzzleRoomIndex = currentPuzzleRoom ? ROOM_CONFIGS.findIndex((room) => room.id === currentPuzzleRoom.id) : -1;
      const nextRoom = currentPuzzleRoomIndex >= 0 ? ROOM_CONFIGS[currentPuzzleRoomIndex + 1] : null;

      setShowHint(false);
      setGameState((current) => ({
        ...current,
        activePuzzleId: null,
        solvedIds: current.solvedIds.includes(activePuzzle.id) ? current.solvedIds : [...current.solvedIds, activePuzzle.id]
      }));
      pushFeed({ level: 'success', text: activePuzzle.successLine });

      if (nextRoom?.id === 'final') {
        pushFeed({ level: 'success', text: 'release gate corridor unlocked; proceed to final room' });
        audio.speak(`${activePuzzle.title} recovered. Final release gate unlocked.`);
      } else if (currentPuzzleRoom && nextRoom) {
        pushFeed({ level: 'info', text: `corridor to ${nextRoom.title} unlocked` });
        audio.speak(`${currentPuzzleRoom.title} recovered. ${nextRoom.title} unlocked.`);
      }

      void audio.playCorrect();
      return;
    }

    setGameState((current) => ({
      ...current,
      mistakes: current.mistakes + 1
    }));
    pushFeed({ level: 'error', text: rotatingErrors[(gameState.mistakes + 1) % rotatingErrors.length] });
    void audio.playWrong();
  };

  const finalizeRun = async (completedEntry: LeaderboardEntry) => {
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

      const data = (await response.json()) as LeaderboardEntry;
      setSubmittedEntry(data);
      setGameState((current) => ({
        ...current,
        runCompleted: true,
        hasSubmitted: true,
        finishing: false
      }));
      pushFeed({ level: 'success', text: `leaderboard locked in for ${completedEntry.playerName}` });
    } catch (error) {
      setSubmittedEntry(completedEntry);
      setSubmissionError(error instanceof Error ? error.message : 'Unable to submit run');
      setGameState((current) => ({
        ...current,
        runCompleted: true,
        finishing: false
      }));
      pushFeed({ level: 'warn', text: 'run completed locally but leaderboard persistence could not be confirmed' });
    }
  };

  const handleFinish = async () => {
    if (!doorUnlocked || gameState.runCompleted || gameState.finishing || !startedAt) {
      return;
    }

    try {
      const completionTime = Date.now();
      const completedEntry: LeaderboardEntry = {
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
      setGameState((current) => ({
        ...current,
        finishing: true,
        activePuzzleId: null
      }));
      setSubmissionError(null);
      setWinnerAnnouncement(null);
      setCelebrationActive(false);
      setDidWinRun(null);
      pushFeed({ level: 'success', text: 'release gate accepted the final recovery sequence' });
      await audio.playPipelineReady();
      audio.speak('Deploy countdown initiated. Three. Two. One. Build restored.');

      finishTimerRef.current = window.setTimeout(() => {
        const finishLine = isWinner ? `Well done ${completedEntry.playerName}, you are the winner!` : 'Another runner reached the gate first.';

        setDidWinRun(isWinner);
        setWinnerAnnouncement(finishLine);
        setCelebrationActive(true);

        if (isWinner) {
          pushFeed({ level: 'success', text: `winner declared: ${completedEntry.playerName}` });
          audio.speak(finishLine, { rate: 0.92, pitch: 1.04, cancelCurrent: false });
        } else {
          audio.speak(finishLine, { rate: 0.94, pitch: 1.02 });
        }

        void finalizeRun(completedEntry);
      }, 3200);
    } catch (error) {
      finishTriggeredRef.current = false;
      setSubmissionError(error instanceof Error ? error.message : 'Unable to complete run');
      pushFeed({ level: 'error', text: 'release gate failed to complete; move away and re-enter to retry' });
    }
  };

  const handleInteraction = () => {
    if (!interactionTarget) {
      return;
    }

    openPuzzle(interactionTarget.puzzleId);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'e') {
        return;
      }

      if (!interactionTarget || gameState.activePuzzleId || !gameStarted) {
        return;
      }

      event.preventDefault();
      handleInteraction();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStarted, gameState.activePuzzleId, interactionTarget]);

  useEffect(() => {
    if (
      !gameStarted ||
      gameState.activePuzzleId ||
      gameState.finishing ||
      gameState.runCompleted ||
      finishTriggeredRef.current ||
      !isAtReleaseGate(playerPosition, currentRoom, doorUnlocked)
    ) {
      return;
    }

    void handleFinish();
  }, [currentRoom, doorUnlocked, gameStarted, gameState.activePuzzleId, gameState.finishing, gameState.runCompleted, handleFinish, playerPosition]);

  return (
    <section className="game-shell">
      <div ref={setCanvasPanelNode} className={`canvas-panel ${isFullscreen ? 'is-fullscreen' : ''} ${!gameStarted ? 'is-intro' : ''}`}>
        <div className="canvas-toolbar">
          <button type="button" className="canvas-toolbar-button" onClick={toggleFullscreen}>
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
        </div>
        <div className="canvas-callout left">
          <span className="eyebrow">Movement</span>
          <p>
            <span className="hotkey">WASD</span> or <span className="hotkey">Arrows</span> to walk; <span className="hotkey">E</span> repairs puzzle terminals.
          </p>
        </div>
        <div className="canvas-callout right">
          <span className="eyebrow">Current room</span>
          <p>{ROOM_CONFIGS.find((room) => room.id === currentRoom)?.title}</p>
        </div>
        {roomTransition ? (
          <div className="room-transition-banner">
            <span className="eyebrow">Doorway transition</span>
            <strong>{ROOM_CONFIGS.find((room) => room.id === roomTransition)?.title}</strong>
            <span>{ROOM_CONFIGS.find((room) => room.id === roomTransition)?.subtitle}</span>
          </div>
        ) : null}
        {interactionTarget ? (
          <div className="interaction-prompt">
            <span className="eyebrow">Interaction ready</span>
            <strong>{interactionTarget.label}</strong>
            <button type="button" onClick={handleInteraction}>
              Press E or click here
            </button>
          </div>
        ) : null}
        {canvasEventTarget ? (
          <Canvas eventSource={canvasEventTarget} camera={{ position: [START_POSITION.x, 18, 16], fov: 52 }} shadows={{ type: PCFShadowMap }}>
            <color attach="background" args={['#050816']} />
            <fog attach="fog" args={['#050816', 18, 120]} />
            <ambientLight intensity={0.86} />
            <directionalLight position={[10, 16, 12]} intensity={1.8} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
            <Scene
              playerName={playerName}
              playerPosition={playerPosition}
              currentRoom={currentRoom}
              solvedIds={gameState.solvedIds}
              activePuzzleId={gameState.activePuzzleId}
              doorUnlocked={doorUnlocked}
              gameStarted={gameStarted}
              finishing={gameState.finishing}
              runCompleted={gameState.runCompleted}
              celebrating={celebrationActive && didWinRun === true}
              presenceEntries={visiblePresenceEntries}
            />
            <CameraRig playerPosition={playerPosition} />
          </Canvas>
        ) : null}

        {!gameStarted && !countdownValue ? (
          <div className="overlay">
            <div className="modal-card intro-card">
              <h3 className="intro-title">ESCAPE THE FP FAILED BUILD</h3>
              <div className="modal-actions">
                <button type="button" onClick={launchMission} disabled={introSequenceRunning}>
                  {introSequenceRunning ? 'Initializing...' : 'Launch room'}
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {countdownValue ? (
          <div className="countdown-overlay">
            <strong className="countdown-number">{countdownValue}</strong>
          </div>
        ) : null}

        {celebrationActive && winnerAnnouncement ? (
          <div className="winner-overlay">
            <div className={`winner-card ${didWinRun ? 'is-winner' : 'is-finish'}`}>
              <strong>{winnerAnnouncement}</strong>
              <p>{submittedEntry ? `Run saved in ${formatDuration(submittedEntry.durationMs)}.` : 'Saving your run and opening the celebration gate...'}</p>
              <div className="footer-actions winner-actions">
                <Link href="/leaderboard">View leaderboard</Link>
              </div>
            </div>
          </div>
        ) : null}

        {activePuzzle ? (
          <div className="overlay">
            <div className="modal-card">
              <span className="eyebrow">{activePuzzle.systemLabel}</span>
              <h3>{activePuzzle.title}</h3>
              <p>{activePuzzle.question}</p>
              <pre className="code-block">{activePuzzle.codeSnippet}</pre>
              <div className="answer-grid">
                {activePuzzle.options.map((option, index) => (
                  <button key={option} type="button" className="answer-button" onClick={() => handleAnswer(index)}>
                    {option}
                  </button>
                ))}
              </div>
              <div className="modal-actions">
                <button type="button" onClick={handleHint} disabled={showHint}>
                  {showHint ? 'Hint revealed' : 'Use hint'}
                </button>
                <button type="button" onClick={closePuzzle}>
                  Close
                </button>
              </div>
              {showHint ? <p className="hint-box">{activePuzzle.hint}</p> : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="hud-panel">
        <div className="hud-section">
          <span className="eyebrow">Active runner</span>
          <h2>{playerName}</h2>
          <div className="stat-grid">
            <StatCard label="Time" value={formatDuration(submittedEntry?.durationMs ?? durationMs)} />
            <StatCard label="Score" value={String(score)} />
            <StatCard label="Solved" value={`${gameState.solvedIds.length}/${puzzles.length}`} />
            <StatCard label="Room" value={ROOM_CONFIGS.find((room) => room.id === currentRoom)?.title ?? currentRoom} />
          </div>
        </div>

        <div className="hud-section">
          <span className="eyebrow">Live 3D map</span>
          <MapOverview
            playerName={playerName}
            currentRoom={currentRoom}
            resolvedRooms={resolvedRooms}
            presenceEntries={visiblePresenceEntries}
          />
        </div>

        <div className="hud-section">
          <span className="eyebrow">Room progress</span>
          <div className="room-status-list">
            {ROOM_CONFIGS.map((room) => {
              const isResolved = resolvedRooms.has(room.id) || (room.id === 'final' && doorUnlocked);
              const isCurrent = room.id === currentRoom;
              const occupants = visiblePresenceEntries.filter((entry) => entry.currentRoom === room.id);

              return (
                <div key={room.id} className={`room-status-card ${isResolved ? 'resolved' : ''} ${isCurrent ? 'current' : ''}`}>
                  <div>
                    <strong>{room.title}</strong>
                    <span>{room.subtitle}</span>
                  </div>
                  <div className="room-status-meta">
                    <span className={`room-badge ${isResolved ? 'resolved' : ''}`}>{isResolved ? 'Resolved' : 'Pending'}</span>
                    <span className={`room-badge ${isCurrent ? 'current' : ''}`}>{isCurrent ? 'You are here' : `${occupants.length} active`}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

type SceneProps = {
  playerName: string;
  playerPosition: Position;
  currentRoom: RoomId;
  solvedIds: PuzzleId[];
  activePuzzleId: PuzzleId | null;
  doorUnlocked: boolean;
  gameStarted: boolean;
  finishing: boolean;
  runCompleted: boolean;
  celebrating: boolean;
  presenceEntries: PresenceEntry[];
};

function Scene({ playerName, playerPosition, currentRoom, solvedIds, activePuzzleId, doorUnlocked, gameStarted, finishing, runCompleted, celebrating, presenceEntries }: SceneProps) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[SCENE_CENTER_X, -1.3, 0]}>
        <planeGeometry args={[SCENE_WIDTH, SCENE_DEPTH]} />
        <meshStandardMaterial color="#08111f" />
      </mesh>

      <AlarmBeacon active={gameStarted && !doorUnlocked && !runCompleted} />
      <BuildPipeline unlocked={doorUnlocked} finishing={finishing} completed={runCompleted} position={[BUILD_PIPELINE_X, -0.2, BUILD_PIPELINE_Z]} />
      <OxaraBanner playerName={playerName} position={[FIRST_ROOM_CENTER_X, 4.1, (ROOM_CONFIGS[0]?.centerZ ?? 0) - 5.7]} />

      {ROOM_CONFIGS.map((room, index) => (
        <ConnectedRoom
          key={room.id}
          room={room}
          isCurrent={room.id === currentRoom}
          solved={room.puzzleId ? solvedIds.includes(room.puzzleId) : room.id === 'launch' || runCompleted}
          openLeft={index === 0 ? false : isCorridorUnlocked(index - 1, solvedIds, gameStarted)}
          openRight={index === ROOM_CONFIGS.length - 1 ? false : isCorridorUnlocked(index, solvedIds, gameStarted)}
        />
      ))}

      {ROOM_CONFIGS.slice(0, -1).map((room, index) => {
        const nextRoom = ROOM_CONFIGS[index + 1];
        const unlocked = isCorridorUnlocked(index, solvedIds, gameStarted);
        return (
          <CorridorSection
            key={`${room.id}-${nextRoom.id}`}
            fromRoom={room}
            toRoom={nextRoom}
            unlocked={unlocked}
            label={getDoorLabel(index)}
            fromLabel={room.title}
            toLabel={nextRoom.title}
            fromColor={room.color}
            toColor={nextRoom.color}
          />
        );
      })}

      {ROOM_CONFIGS.filter((room) => room.puzzleId).map((room) => (
        <PuzzleTerminal
          key={room.id}
          roomId={room.id}
          label={getRoomShortLabel(room)}
          position={[room.centerX, 0.2, room.centerZ]}
          color={room.color}
          solved={room.puzzleId ? solvedIds.includes(room.puzzleId) : false}
          active={activePuzzleId === room.puzzleId}
        />
      ))}
      <ReleaseDoor unlocked={doorUnlocked} finishing={finishing} completed={runCompleted} position={[RELEASE_DOOR_X, 0.25, RELEASE_DOOR_Z]} />
      {celebrating ? <VictoryCelebration /> : null}

      <PlayerAvatar position={playerPosition} color={getPlayerAccent(playerName)} />
      <PresenceMarkers entries={presenceEntries} selfName={playerName} />
    </group>
  );
}

function VictoryCelebration() {
  const confettiRefs = useRef<Mesh[]>([]);
  const logoRefs = useRef<Group[]>([]);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;

    confettiRefs.current.forEach((piece, index) => {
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
    });

    logoRefs.current.forEach((logo, index) => {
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
    });
  });

  return (
    <group>
      <pointLight position={[FINAL_ROOM_CENTER_X, 8.6, 0]} color="#86efac" intensity={14} distance={28} decay={1.7} />
      <pointLight position={[FINAL_ROOM_CENTER_X - 4.4, 7.1, -4.2]} color="#38bdf8" intensity={9.5} distance={22} decay={1.7} />
      <pointLight position={[FINAL_ROOM_CENTER_X + 5.2, 6.4, 4.4]} color="#f472b6" intensity={8.5} distance={21} decay={1.7} />

      {CELEBRATION_CONFETTI.map((piece, index) => (
        <mesh
          key={`victory-confetti-${index}`}
          ref={(node) => {
            if (node) {
              confettiRefs.current[index] = node;
            }
          }}
          position={[piece.baseX, piece.baseY, piece.baseZ]}
          castShadow
        >
          <boxGeometry args={piece.size} />
          <meshStandardMaterial color={piece.color} emissive={piece.color} emissiveIntensity={0.82} />
        </mesh>
      ))}

      {CELEBRATION_LOGOS.map((logo, index) => (
        <group
          key={`victory-logo-${index}`}
          ref={(node) => {
            if (node) {
              logoRefs.current[index] = node;
            }
          }}
          position={[logo.baseX, logo.baseY, logo.baseZ]}
        >
          <RoundedBox args={[2.8, 0.88, 0.18]} radius={0.18} castShadow receiveShadow>
            <meshStandardMaterial color="#111827" emissive={logo.color} emissiveIntensity={0.54} />
          </RoundedBox>
          <Text fontSize={0.34} position={[0, 0.02, 0.12]} color="#f8fafc" anchorX="center" anchorY="middle">
            OXARA
          </Text>
        </group>
      ))}
    </group>
  );
}

function CameraRig({ playerPosition }: { playerPosition: Position }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (playerPosition.x - camera.position.x) * 0.08;
    camera.position.y += (18 - camera.position.y) * 0.08;
    camera.position.z += (playerPosition.z + 16 - camera.position.z) * 0.08;
    camera.lookAt(playerPosition.x, 0.5, playerPosition.z - 1.5);
  });

  return null;
}

function ConnectedRoom({ room, isCurrent, solved, openLeft, openRight }: { room: RoomConfig; isCurrent: boolean; solved: boolean; openLeft: boolean; openRight: boolean }) {
  return (
    <group position={[room.centerX, 0, room.centerZ]}>
      <pointLight position={[0, 2.8, 0]} color={room.color} intensity={isCurrent ? 15 : solved ? 8 : 5.2} distance={19} decay={1.5} />
      <RoundedBox args={[ROOM_SIZE, 0.5, ROOM_SIZE]} radius={0.12} position={[0, -0.9, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={room.color} emissiveIntensity={isCurrent ? 0.16 : solved ? 0.08 : 0.04} />
      </RoundedBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.63, 0]} receiveShadow>
        <ringGeometry args={[2.9, 6.6, 32]} />
        <meshStandardMaterial color={room.color} emissive={room.color} emissiveIntensity={isCurrent ? 0.85 : solved ? 0.4 : 0.18} transparent opacity={0.76} />
      </mesh>

      <WallSegment args={[ROOM_SIZE, 3.2, 0.45]} position={[0, 0.7, -ROOM_HALF]} color="#0f172a" />
      <WallSegment args={[ROOM_SIZE, 3.2, 0.45]} position={[0, 0.7, ROOM_HALF]} color="#0f172a" />
      <WallWithOpening side="left" open={openLeft} color="#0f172a" accentColor={room.color} />
      <WallWithOpening side="right" open={openRight} color="#0f172a" accentColor={room.color} />

      <RoomAccentLights room={room} isCurrent={isCurrent} solved={solved} />

      <RoundedBox args={[11.8, 0.3, 1.8]} radius={0.1} position={[0, 3.1, -6.6]}>
        <meshStandardMaterial color={isCurrent ? room.color : '#1e293b'} emissive={room.color} emissiveIntensity={isCurrent ? 0.9 : 0.22} />
      </RoundedBox>
      <Text fontSize={0.46} position={[0, 3.16, -6.1]} color="#f8fafc" anchorX="center" anchorY="middle">
        {room.title}
      </Text>
      <Text fontSize={0.14} position={[0, 2.7, -6.1]} color="#cbd5e1" anchorX="center" anchorY="middle">
        {room.subtitle}
      </Text>
      <Text fontSize={0.16} position={[0, 2.1, 6.1]} color={solved ? '#86efac' : '#fca5a5'} anchorX="center" anchorY="middle">
        {solved ? 'ROOM RESOLVED' : 'ROOM PENDING'}
      </Text>

    </group>
  );
}

function RoomAccentLights({ room, isCurrent, solved }: { room: RoomConfig; isCurrent: boolean; solved: boolean }) {
  const railRefs = useRef<MeshStandardMaterial[]>([]);

  useFrame((state) => {
    railRefs.current.forEach((material, index) => {
      if (!material) {
        return;
      }

      const base = isCurrent ? 1.1 : solved ? 0.62 : 0.34;
      const pulse = base + Math.sin(state.clock.elapsedTime * 3.2 + index * 0.7) * (isCurrent ? 0.28 : 0.12);
      material.emissiveIntensity = Math.max(0.12, pulse);
    });
  });

  return (
    <group>
      {[-4.8, 4.8].map((z, index) => (
        <RoundedBox key={`ceiling-${z}`} args={[8.8, 0.16, 0.22]} radius={0.05} position={[0, 2.45, z]} castShadow receiveShadow>
          <meshStandardMaterial
            ref={(node) => {
              if (node) {
                railRefs.current[index] = node;
              }
            }}
            color={room.color}
            emissive={room.color}
            emissiveIntensity={0.55}
          />
        </RoundedBox>
      ))}
      {[-5.3, 5.3].map((z, index) => (
        <RoundedBox key={`runway-${z}`} args={[3.2, 0.08, 0.24]} radius={0.04} position={[0, -0.6, z * 0.45]} castShadow receiveShadow>
          <meshStandardMaterial
            ref={(node) => {
              if (node) {
                railRefs.current[index + 2] = node;
              }
            }}
            color={room.color}
            emissive={room.color}
            emissiveIntensity={0.48}
          />
        </RoundedBox>
      ))}
      {[-5.7, 5.7].map((z, index) => (
        <RoundedBox key={`pillar-${z}`} args={[0.36, 2.1, 0.36]} radius={0.08} position={[5.8, 0.25, z]} castShadow receiveShadow>
          <meshStandardMaterial
            ref={(node) => {
              if (node) {
                railRefs.current[index + 4] = node;
              }
            }}
            color="#1e293b"
            emissive={room.color}
            emissiveIntensity={0.34}
          />
        </RoundedBox>
      ))}
      <RoundedBox args={[1.8, 0.08, 7.8]} radius={0.03} position={[0, -0.62, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          ref={(node) => {
            if (node) {
              railRefs.current[6] = node;
            }
          }}
          color={room.color}
          emissive={room.color}
          emissiveIntensity={0.42}
          transparent
          opacity={0.78}
        />
      </RoundedBox>
    </group>
  );
}

function WallSegment({ args, position, color }: { args: [number, number, number]; position: [number, number, number]; color: string }) {
  return (
    <RoundedBox args={args} radius={0.08} position={position} castShadow receiveShadow>
      <meshStandardMaterial color={color} />
    </RoundedBox>
  );
}

function WallWithOpening({ side, open, color, accentColor }: { side: 'left' | 'right'; open: boolean; color: string; accentColor: string }) {
  const x = side === 'left' ? -ROOM_HALF : ROOM_HALF;
  const rotation: [number, number, number] = [0, Math.PI / 2, 0];
  const openingWidth = CORRIDOR_HALF_HEIGHT * 2 + 0.8;
  const sideWallWidth = (ROOM_SIZE - openingWidth) / 2;
  const sideWallOffset = openingWidth / 2 + sideWallWidth / 2;
  const jambOffset = openingWidth / 2;

  return (
    <group>
      <RoundedBox args={[sideWallWidth, 3.2, 0.45]} radius={0.08} position={[x, 0.7, -sideWallOffset]} rotation={rotation} castShadow receiveShadow>
        <meshStandardMaterial color={color} />
      </RoundedBox>
      <RoundedBox args={[sideWallWidth, 3.2, 0.45]} radius={0.08} position={[x, 0.7, sideWallOffset]} rotation={rotation} castShadow receiveShadow>
        <meshStandardMaterial color={color} />
      </RoundedBox>
      <RoundedBox args={[openingWidth + 0.6, 0.5, 0.34]} radius={0.06} position={[x, 1.96, 0]} rotation={rotation} castShadow receiveShadow>
        <meshStandardMaterial color="#1e293b" emissive={accentColor} emissiveIntensity={open ? 1.1 : 0.32} />
      </RoundedBox>
      <RoundedBox args={[0.32, 2.3, 0.26]} radius={0.05} position={[x, 0.82, -jambOffset]} rotation={rotation} castShadow receiveShadow>
        <meshStandardMaterial color="#1e293b" emissive={accentColor} emissiveIntensity={open ? 0.82 : 0.22} />
      </RoundedBox>
      <RoundedBox args={[0.32, 2.3, 0.26]} radius={0.05} position={[x, 0.82, jambOffset]} rotation={rotation} castShadow receiveShadow>
        <meshStandardMaterial color="#1e293b" emissive={accentColor} emissiveIntensity={open ? 0.82 : 0.22} />
      </RoundedBox>
      {!open ? (
        <RoundedBox args={[openingWidth + 0.1, 2.3, 0.16]} radius={0.04} position={[x, 0.45, 0]} rotation={rotation} castShadow receiveShadow>
          <meshStandardMaterial color="#7f1d1d" emissive="#ef4444" emissiveIntensity={0.42} transparent opacity={0.88} />
        </RoundedBox>
      ) : null}
    </group>
  );
}

function CorridorSection({ fromRoom, toRoom, unlocked, label, fromLabel, toLabel, fromColor, toColor }: { fromRoom: RoomConfig; toRoom: RoomConfig; unlocked: boolean; label: string; fromLabel: string; toLabel: string; fromColor: string; toColor: string }) {
  const corridorPath = getCorridorPath(ROOM_CONFIGS.findIndex((room) => room.id === fromRoom.id));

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
  const cornerCaps: Array<[number, number, number]> = [
    [turnX - CORRIDOR_HALF_HEIGHT, 0.15, startZ + turnDirection * CORRIDOR_HALF_HEIGHT],
    [turnX + CORRIDOR_HALF_HEIGHT, 0.15, startZ - turnDirection * CORRIDOR_HALF_HEIGHT],
    [turnX - CORRIDOR_HALF_HEIGHT, 0.15, endZ - turnDirection * CORRIDOR_HALF_HEIGHT],
    [turnX + CORRIDOR_HALF_HEIGHT, 0.15, endZ + turnDirection * CORRIDOR_HALF_HEIGHT]
  ];

  return (
    <group>
      <pointLight position={[startX + 1.6, 1.7, startZ]} color={fromColor} intensity={unlocked ? 7.2 : 2.1} distance={10} decay={1.7} />
      <pointLight position={[turnX, 1.8, verticalMidZ]} color={corridorColor} intensity={unlocked ? 5.6 : 1.6} distance={9} decay={1.7} />
      <pointLight position={[endX - 1.6, 1.7, endZ]} color={toColor} intensity={unlocked ? 7.2 : 2.1} distance={10} decay={1.7} />

      <RoundedBox args={[firstSpan, 0.42, horizontalWidth]} radius={0.08} position={[firstMidX, -0.92, startZ]} castShadow receiveShadow>
        <meshStandardMaterial color="#0b1323" />
      </RoundedBox>
      <RoundedBox args={[firstSpan, 2.2, 0.28]} radius={0.06} position={[firstMidX, 0.15, startZ + CORRIDOR_HALF_HEIGHT]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={fromColor} emissiveIntensity={unlocked ? 0.45 : 0.14} />
      </RoundedBox>
      <RoundedBox args={[firstSpan, 2.2, 0.28]} radius={0.06} position={[firstMidX, 0.15, startZ - CORRIDOR_HALF_HEIGHT]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={fromColor} emissiveIntensity={unlocked ? 0.45 : 0.14} />
      </RoundedBox>

      <RoundedBox args={[horizontalWidth, 0.42, verticalSpan]} radius={0.08} position={[turnX, -0.92, verticalMidZ]} castShadow receiveShadow>
        <meshStandardMaterial color="#0b1323" />
      </RoundedBox>
      <RoundedBox args={[0.28, 2.2, verticalSpan]} radius={0.06} position={[turnX + CORRIDOR_HALF_HEIGHT, 0.15, verticalMidZ]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={unlocked ? '#38bdf8' : '#ef4444'} emissiveIntensity={unlocked ? 0.36 : 0.16} />
      </RoundedBox>
      <RoundedBox args={[0.28, 2.2, verticalSpan]} radius={0.06} position={[turnX - CORRIDOR_HALF_HEIGHT, 0.15, verticalMidZ]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={unlocked ? '#38bdf8' : '#ef4444'} emissiveIntensity={unlocked ? 0.36 : 0.16} />
      </RoundedBox>

      <RoundedBox args={[secondSpan, 0.42, horizontalWidth]} radius={0.08} position={[secondMidX, -0.92, endZ]} castShadow receiveShadow>
        <meshStandardMaterial color="#0b1323" />
      </RoundedBox>
      <RoundedBox args={[secondSpan, 2.2, 0.28]} radius={0.06} position={[secondMidX, 0.15, endZ + CORRIDOR_HALF_HEIGHT]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={toColor} emissiveIntensity={unlocked ? 0.45 : 0.14} />
      </RoundedBox>
      <RoundedBox args={[secondSpan, 2.2, 0.28]} radius={0.06} position={[secondMidX, 0.15, endZ - CORRIDOR_HALF_HEIGHT]} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" emissive={toColor} emissiveIntensity={unlocked ? 0.45 : 0.14} />
      </RoundedBox>
      {cornerCaps.map((position, index) => (
        <RoundedBox key={`corner-cap-${index}`} args={[0.38, 2.2, 0.38]} radius={0.08} position={position} castShadow receiveShadow>
          <meshStandardMaterial color="#111827" emissive={corridorColor} emissiveIntensity={unlocked ? 0.34 : 0.14} />
        </RoundedBox>
      ))}

      <Text fontSize={0.14} position={[turnX, 2.48, verticalMidZ]} color="#e2e8f0" anchorX="center" anchorY="middle">
        {fromLabel} → {toLabel}
      </Text>
      <AccessDoor position={[startX + 1.6, 0.15, startZ]} unlocked={unlocked} label={label} />
    </group>
  );
}

function AccessDoor({ position, unlocked, label }: { position: [number, number, number]; unlocked: boolean; label: string }) {
  const materialRef = useRef<MeshStandardMaterial | null>(null);

  useFrame((state) => {
    if (!materialRef.current) {
      return;
    }

    const pulse = unlocked ? 0.9 + Math.sin(state.clock.elapsedTime * 4) * 0.35 : 0.32 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    materialRef.current.emissiveIntensity = pulse;
  });

  return (
    <group position={position}>
      <RoundedBox args={[0.9, 2.4, 4.8]} radius={0.06} castShadow receiveShadow>
        <meshStandardMaterial ref={materialRef} color={unlocked ? '#14532d' : '#7f1d1d'} emissive={unlocked ? '#22c55e' : '#ef4444'} emissiveIntensity={0.35} />
      </RoundedBox>
      <Text fontSize={0.12} position={[0, 1.65, 0]} rotation={[0, -Math.PI / 2, 0]} color="#f8fafc" anchorX="center" anchorY="middle">
        {unlocked ? `${label} OPEN` : `${label} LOCKED`}
      </Text>
    </group>
  );
}

function PuzzleTerminal({ roomId, label, position, color, solved, active }: { roomId: RoomId; label: string; position: [number, number, number]; color: string; solved: boolean; active: boolean }) {
  const materialRef = useRef<MeshStandardMaterial | null>(null);

  useFrame((state) => {
    if (!materialRef.current) {
      return;
    }

    const base = solved ? 1.2 : active ? 1 : 0.55;
    const pulse = base + Math.sin(state.clock.elapsedTime * 5) * (solved ? 0.22 : 0.12);
    materialRef.current.emissiveIntensity = pulse;
  });

  return (
    <group position={position}>
      <RoundedBox args={[2.2, 1.6, 1.6]} radius={0.12} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.9, 0.18]} radius={0.08} position={[0, 0.2, 0.82]} castShadow receiveShadow>
        <meshStandardMaterial ref={materialRef} color={color} emissive={color} emissiveIntensity={0.7} />
      </RoundedBox>
      <Text fontSize={0.3} position={[0, 0.16, 0.96]} color="#f8fafc" anchorX="center" anchorY="middle">
        {label}
      </Text>
      <Text fontSize={0.12} position={[0, -0.82, 0]} color={solved ? '#86efac' : '#fca5a5'} anchorX="center" anchorY="middle">
        {solved ? 'PATCHED' : `REPAIR ${roomId.toUpperCase()}`}
      </Text>
    </group>
  );
}

function ReleaseDoor({ unlocked, finishing, completed, position }: { unlocked: boolean; finishing: boolean; completed: boolean; position: [number, number, number] }) {
  const doorRef = useRef<Mesh | null>(null);

  useFrame((state) => {
    if (!doorRef.current) {
      return;
    }

    const material = doorRef.current.material as MeshStandardMaterial;
    material.emissiveIntensity = unlocked ? (completed ? 2.2 : 1.35 + Math.sin(state.clock.elapsedTime * 6) * 0.24) : 0.42;
    doorRef.current.position.y = unlocked ? (finishing ? 1.55 : completed ? 1.9 : 0.2) : 0.2;
  });

  return (
    <group position={position}>
      <RoundedBox args={[1.8, 3.4, 4.8]} radius={0.1} castShadow receiveShadow>
        <meshStandardMaterial color="#111827" />
      </RoundedBox>
      <mesh ref={doorRef} position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.22, 2.65, 4.1]} />
        <meshStandardMaterial color={unlocked ? '#166534' : '#7f1d1d'} emissive={unlocked ? '#22c55e' : '#ef4444'} emissiveIntensity={0.45} />
      </mesh>
      <Text fontSize={0.18} position={[0, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]} color="#f8fafc" anchorX="center" anchorY="middle">
        {completed ? 'BUILD RESTORED' : unlocked ? 'TRIGGER DEPLOY' : 'FINAL GATE LOCKED'}
      </Text>
    </group>
  );
}

function BuildPipeline({ unlocked, finishing, completed, position }: { unlocked: boolean; finishing: boolean; completed: boolean; position: [number, number, number] }) {
  const barsRef = useRef<Mesh[]>([]);
  const color = unlocked ? '#22c55e' : '#7f1d1d';

  useFrame((state) => {
    barsRef.current.forEach((bar, index) => {
      const material = bar.material as MeshStandardMaterial;
      const time = state.clock.elapsedTime * (completed ? 5 : 3.3) + index * 0.45;
      const amplitude = unlocked ? 0.45 : 0.16;
      const base = unlocked ? (finishing || completed ? 1.3 : 0.92) : 0.46;
      bar.scale.y = Math.max(0.3, base + Math.sin(time) * amplitude);
      material.emissiveIntensity = unlocked ? (completed ? 2.2 : 1.45) : 0.5;
    });
  });

  return (
    <group position={position}>
      {new Array(7).fill(null).map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            if (node) {
              barsRef.current[index] = node;
            }
          }}
          position={[-1.8 + index * 0.6, 0.15, 0]}
          castShadow
        >
          <boxGeometry args={[0.32, 1, 0.32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} />
        </mesh>
      ))}
      <Text fontSize={0.16} position={[0, 1.35, 0]} color="#cbd5e1" anchorX="center" anchorY="middle">
        {completed ? 'PIPELINE GREEN' : unlocked ? 'DEPLOY READY' : 'PIPELINE RED'}
      </Text>
    </group>
  );
}

function AlarmBeacon({ active }: { active: boolean }) {
  const lightRef = useRef<MeshStandardMaterial | null>(null);

  useFrame((state) => {
    if (!lightRef.current) {
      return;
    }

    const pulse = active ? 0.7 + Math.sin(state.clock.elapsedTime * 8) * 0.55 : 0.15;
    lightRef.current.emissiveIntensity = pulse;
  });

  return (
    <group position={[-54, 3.7, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.24, 18]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0, -0.08, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.14, 18]} />
        <meshStandardMaterial ref={lightRef} color="#ef4444" emissive="#ef4444" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function OxaraBanner({ playerName, position }: { playerName: string; position: [number, number, number] }) {
  return (
    <Float speed={0.9} rotationIntensity={0.08} floatIntensity={0.12} position={position}>
      <group>
        <RoundedBox args={[7.2, 1.12, 0.28]} radius={0.18}>
          <meshStandardMaterial color="#111827" emissive="#0ea5e9" emissiveIntensity={0.22} />
        </RoundedBox>
        <Html position={[0, 0.06, 0.19]} center transform sprite distanceFactor={5.33}>
          <div className="scene-brand-banner">
            <img src="/oxara-logo.svg" alt="Oxara" className="scene-brand-logo" />
            <div className="scene-brand-copy">
              <strong>ESCAPE THE FP FAILED BUILD</strong>
              <span>solo recovery mode :: {playerName}</span>
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

function AvatarBody({ color, label }: { color: string; label?: string }) {
  return (
    <>
      <mesh castShadow position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.42, 0.52, 1.4, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <mesh castShadow position={[0, 1.05, 0]}>
        <sphereGeometry args={[0.34, 16, 16]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {label ? (
        <Text fontSize={0.13} position={[0, 1.75, 0]} color="#f8fafc" anchorX="center" anchorY="middle">
          {label}
        </Text>
      ) : null}
    </>
  );
}

function PlayerAvatar({ position, color, label }: { position: Position; color: string; label?: string }) {
  return (
    <group position={[position.x, -0.1, position.z]}>
      <AvatarBody color={color} label={label} />
    </group>
  );
}

function RemotePlayerAvatar({ entry, index }: { entry: PresenceEntry; index: number }) {
  const groupRef = useRef<Group | null>(null);
  const targetPosition = getPresenceWorldPosition(entry, index);
  const initialPositionRef = useRef<[number, number, number]>(targetPosition);

  useFrame(() => {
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
  });

  return (
    <group ref={groupRef} position={initialPositionRef.current}>
      <AvatarBody color={getPlayerAccent(entry.playerName)} label={entry.playerName} />
    </group>
  );
}

function PresenceMarkers({ entries, selfName }: { entries: PresenceEntry[]; selfName: string }) {
  return (
    <group>
      {entries
        .filter((entry) => entry.playerName !== selfName)
        .map((entry, index) => <RemotePlayerAvatar key={entry.playerName} entry={entry} index={index} />)}
    </group>
  );
}

function MapOverview({ playerName, currentRoom, resolvedRooms, presenceEntries }: { playerName: string; currentRoom: RoomId; resolvedRooms: Set<RoomId>; presenceEntries: PresenceEntry[] }) {
  const [mapEventTarget, setMapEventTarget] = useState<HTMLDivElement | null>(null);
  const setMapCanvasShellNode = useCallback((node: HTMLDivElement | null) => {
    setMapEventTarget(node);
  }, []);

  return (
    <div className="map-panel">
      <div ref={setMapCanvasShellNode} className="map-canvas-shell">
        {mapEventTarget ? (
          <Canvas eventSource={mapEventTarget} className="map-canvas" camera={{ position: [0, 22, 28], fov: 40 }}>
            <ambientLight intensity={0.9} />
            <directionalLight position={[8, 10, 8]} intensity={1.3} />
            <MapScene currentRoom={currentRoom} resolvedRooms={resolvedRooms} presenceEntries={presenceEntries} selfName={playerName} />
          </Canvas>
        ) : null}
      </div>
      <div className="map-room-list">
        {ROOM_CONFIGS.map((room) => {
          const occupants = presenceEntries.filter((entry) => entry.currentRoom === room.id);
          const isResolved = resolvedRooms.has(room.id);

          return (
            <div key={room.id} className={`map-room-item ${room.id === currentRoom ? 'current' : ''} ${isResolved ? 'resolved' : ''}`}>
              <div>
                <strong>{room.title}</strong>
                {occupants.length > 0 ? (
                  <div className="occupant-chip-list">
                    {occupants.map((entry) => {
                      const accent = getPlayerAccent(entry.playerName);

                      return (
                        <span
                          key={entry.playerName}
                          className="occupant-chip"
                          style={{
                            borderColor: getPlayerAccentTint(entry.playerName, 0.34),
                            background: getPlayerAccentTint(entry.playerName, 0.16),
                            color: accent
                          }}
                        >
                          {entry.playerName === playerName ? `${entry.playerName} (you)` : entry.playerName}
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <span>No active runners</span>
                )}
              </div>
              <div className="map-room-badges">
                <span className={`room-badge ${isResolved ? 'resolved' : ''}`}>{isResolved ? 'Resolved' : 'Pending'}</span>
                <span className={`room-badge ${room.id === currentRoom ? 'current' : ''}`}>{room.id === currentRoom ? 'You' : `${occupants.length}`}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MapScene({ currentRoom, resolvedRooms, presenceEntries, selfName }: { currentRoom: RoomId; resolvedRooms: Set<RoomId>; presenceEntries: PresenceEntry[]; selfName: string }) {
  return (
    <group position={[0, -1.2, 0]}>
      {ROOM_CONFIGS.map((room, roomIndex) => {
        const isResolved = resolvedRooms.has(room.id);
        const isCurrent = room.id === currentRoom;
        const color = isCurrent ? '#38bdf8' : isResolved ? '#22c55e' : '#334155';
        const occupants = presenceEntries.filter((entry) => entry.currentRoom === room.id);

        return (
          <group key={room.id} position={[getMapRoomX(roomIndex), 0, room.centerZ * 0.24]}>
            <RoundedBox args={[2.7, 0.45, 2.2]} radius={0.08} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={isCurrent ? 0.95 : isResolved ? 0.55 : 0.12} />
            </RoundedBox>
            <Text fontSize={0.22} position={[0, 0.45, 0]} color="#f8fafc" anchorX="center" anchorY="middle">
              {getRoomShortLabel(room)}
            </Text>
            {occupants.map((entry, index) => (
              <group key={entry.playerName} position={[-0.65 + index * 0.42, 0.48, 0.62]}>
                <mesh>
                  <sphereGeometry args={[0.16, 12, 12]} />
                  <meshStandardMaterial
                    color={getPlayerAccent(entry.playerName)}
                    emissive={getPlayerAccent(entry.playerName)}
                    emissiveIntensity={entry.playerName === selfName ? 0.95 : 0.72}
                  />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
}
