import { DEFAULT_SETTINGS, SAVE_KEY, SAVE_VERSION, WORLDS } from './constants';
import type { SaveData, WorldId } from '@/types';

/**
 * Builds an empty save file for a brand new player.
 */
export function createEmptySave(): SaveData {
  const worldCollectibles = {} as Record<WorldId, string[]>;
  const worldPuzzleSolved = {} as Record<WorldId, boolean>;
  WORLDS.forEach((w) => {
    worldCollectibles[w.id] = [];
    worldPuzzleSolved[w.id] = false;
  });

  return {
    version: SAVE_VERSION,
    currentWorldIndex: 0,
    memoriesCollected: [],
    worldCollectibles,
    worldPuzzleSolved,
    settings: { ...DEFAULT_SETTINGS },
    achievements: [],
    playedIntro: false,
  };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createEmptySave();
    const parsed = JSON.parse(raw) as SaveData;
    if (parsed.version !== SAVE_VERSION) return createEmptySave();
    return parsed;
  } catch {
    return createEmptySave();
  }
}

export function writeSave(data: SaveData) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Storage might be unavailable (private browsing, quota). Fail silently
    // — the game still works, it just won't remember progress next time.
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* noop */
  }
}
