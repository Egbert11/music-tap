import { SONG_MAP, type SongConfig, type SongId, type SongStep } from './songs';

export const STARS_STORAGE_KEY = 'music_tap_stars_v1';
export const STARS_PER_SONG_COMPLETION = 3;

export interface FollowGameState {
  songId: SongId;
  stepIndex: number;
  totalSteps: number;
  completed: boolean;
  earnedStars: number;
  lastAttemptMatched: boolean | null;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function getSongConfig(songId: SongId): SongConfig {
  return SONG_MAP[songId];
}

export function createFollowState(songId: SongId): FollowGameState {
  const song = getSongConfig(songId);
  return {
    songId,
    stepIndex: 0,
    totalSteps: song.steps.length,
    completed: false,
    earnedStars: 0,
    lastAttemptMatched: null,
  };
}

export function getCurrentTargetStep(state: FollowGameState): SongStep | null {
  if (state.completed) return null;
  const song = getSongConfig(state.songId);
  return song.steps[state.stepIndex] ?? null;
}

export function handleFollowNoteTap(
  state: FollowGameState,
  tappedNoteIndex: number,
): FollowGameState {
  if (state.completed) {
    return state;
  }

  const target = getCurrentTargetStep(state);
  if (!target) {
    return state;
  }

  if (tappedNoteIndex !== target.noteIndex) {
    return {
      ...state,
      lastAttemptMatched: false,
    };
  }

  const nextStepIndex = state.stepIndex + 1;
  const isNowCompleted = nextStepIndex >= state.totalSteps;

  return {
    ...state,
    stepIndex: nextStepIndex,
    completed: isNowCompleted,
    earnedStars: isNowCompleted ? STARS_PER_SONG_COMPLETION : state.earnedStars,
    lastAttemptMatched: true,
  };
}

export function getFollowProgressPercent(state: FollowGameState): number {
  if (state.totalSteps <= 0) return 100;
  return Math.min(100, Math.round((state.stepIndex / state.totalSteps) * 100));
}

export function computeDemoStepDelays(song: SongConfig): readonly number[] {
  const delays: number[] = [];
  let elapsed = 0;
  for (const step of song.steps) {
    delays.push(elapsed);
    elapsed += Math.round(step.durationBeats * song.tempoMs);
  }
  return delays;
}

export function loadSavedStars(storage?: StorageLike | null): number {
  const targetStorage =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!targetStorage) return 0;

  try {
    const raw = targetStorage.getItem(STARS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveStars(stars: number, storage?: StorageLike | null): number {
  const safeStars = Math.max(0, Math.floor(stars));
  const targetStorage =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;
  if (!targetStorage) return safeStars;

  try {
    targetStorage.setItem(STARS_STORAGE_KEY, String(safeStars));
  } catch {
    // Ignore storage quota or private browsing errors
  }
  return safeStars;
}
