import type { PuzzleId } from '@/components/game/puzzles';

export type RoomId = 'launch' | 'css' | 'typescript' | 'next' | 'react' | 'performance' | 'final';

export type LeaderboardEntry = {
  id: string;
  playerName: string;
  score: number;
  durationMs: number;
  mistakes: number;
  hintsUsed: number;
  completedAt: string;
};

export type PresencePosition = {
  x: number;
  z: number;
};

export type PresenceEntry = {
  playerName: string;
  currentRoom: RoomId;
  solvedIds: PuzzleId[];
  score: number;
  runCompleted: boolean;
  position?: PresencePosition;
  lastSeen: string;
};
