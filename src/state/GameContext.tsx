import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { GameSettings, SaveData, WorldId } from '@/types';
import { createEmptySave, loadSave, writeSave, clearSave } from '@/utils/storage';
import { ACHIEVEMENTS, WORLDS } from '@/utils/constants';
import { setMusicVolume, setSfxVolume, sfxSuccess } from '@/utils/sound';

interface GameContextValue {
  save: SaveData;
  currentWorld: (typeof WORLDS)[number];
  isPaused: boolean;
  setPaused: (v: boolean) => void;
  showSettings: boolean;
  setShowSettings: (v: boolean) => void;
  goToWorld: (index: number) => void;
  collectItem: (worldId: WorldId, itemId: string, totalItems: number) => void;
  isItemCollected: (worldId: WorldId, itemId: string) => boolean;
  solvePuzzle: (worldId: WorldId) => void;
  updateSettings: (partial: Partial<GameSettings>) => void;
  totalMemories: number;
  newlyUnlockedAchievement: string | null;
  dismissAchievementToast: () => void;
  markIntroPlayed: () => void;
  resetGame: () => void;
  allCollectiblesEverCollected: boolean;
}

const GameContext = createContext<GameContextValue | null>(null);

const TOTAL_COLLECTIBLES_PER_WORLD: Record<WorldId, number> = {
  foodForest: 7,
  upscLibrary: 0, // library uses puzzle, not free collectibles
  bengalFestival: 3,
  cloudDream: 6,
  birthdayGarden: 0,
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [isPaused, setPaused] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newlyUnlockedAchievement, setNewlyUnlockedAchievement] = useState<string | null>(null);
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    writeSave(save);
  }, [save]);

  useEffect(() => {
    setSfxVolume(save.settings.sfxVolume);
    setMusicVolume(save.settings.musicVolume);
  }, [save.settings.sfxVolume, save.settings.musicVolume]);

  const unlockAchievement = useCallback((id: string) => {
    setSave((prev) => {
      if (prev.achievements.includes(id)) return prev;
      setNewlyUnlockedAchievement(id);
      sfxSuccess();
      return { ...prev, achievements: [...prev.achievements, id] };
    });
  }, []);

  const goToWorld = useCallback((index: number) => {
    setSave((prev) => ({ ...prev, currentWorldIndex: index }));
  }, []);

  const collectItem = useCallback(
    (worldId: WorldId, itemId: string, totalItems: number) => {
      setSave((prev) => {
        const existing = prev.worldCollectibles[worldId] ?? [];
        if (existing.includes(itemId)) return prev;
        const updated = [...existing, itemId];
        const next: SaveData = {
          ...prev,
          worldCollectibles: { ...prev.worldCollectibles, [worldId]: updated },
        };
        if (updated.length === 1 && prev.achievements.length === 0) {
          setTimeout(() => unlockAchievement('first-memory'), 50);
        }
        if (updated.length >= totalItems && totalItems > 0) {
          if (worldId === 'foodForest') setTimeout(() => unlockAchievement('foodie'), 50);
          if (worldId === 'bengalFestival') setTimeout(() => unlockAchievement('sweet-tooth'), 50);
          if (worldId === 'cloudDream') setTimeout(() => unlockAchievement('stargazer'), 50);
        }
        return next;
      });
    },
    [unlockAchievement]
  );

  const isItemCollected = useCallback(
    (worldId: WorldId, itemId: string) => {
      return (save.worldCollectibles[worldId] ?? []).includes(itemId);
    },
    [save.worldCollectibles]
  );

  const solvePuzzle = useCallback(
    (worldId: WorldId) => {
      setSave((prev) => {
        if (prev.worldPuzzleSolved[worldId]) return prev;
        const next = {
          ...prev,
          worldPuzzleSolved: { ...prev.worldPuzzleSolved, [worldId]: true },
          memoriesCollected: prev.memoriesCollected.includes(worldId)
            ? prev.memoriesCollected
            : [...prev.memoriesCollected, worldId],
        };
        if (worldId === 'upscLibrary') setTimeout(() => unlockAchievement('topper'), 50);
        if (next.memoriesCollected.length >= WORLDS.length) {
          setTimeout(() => unlockAchievement('all-memories'), 200);
        }
        return next;
      });
    },
    [unlockAchievement]
  );

  // Worlds that are collectible-based (food forest, festival, cloud dream)
  // "complete" once all items are gathered — that's when we grant the memory.
  useEffect(() => {
    (Object.keys(TOTAL_COLLECTIBLES_PER_WORLD) as WorldId[]).forEach((worldId) => {
      const total = TOTAL_COLLECTIBLES_PER_WORLD[worldId];
      if (total === 0) return;
      const collected = save.worldCollectibles[worldId]?.length ?? 0;
      if (collected >= total && !save.memoriesCollected.includes(worldId)) {
        setSave((prev) => ({
          ...prev,
          memoriesCollected: [...prev.memoriesCollected, worldId],
        }));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [save.worldCollectibles]);

  const updateSettings = useCallback((partial: Partial<GameSettings>) => {
    setSave((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }));
  }, []);

  const markIntroPlayed = useCallback(() => {
    setSave((prev) => ({ ...prev, playedIntro: true }));
  }, []);

  const resetGame = useCallback(() => {
    clearSave();
    setSave(createEmptySave());
  }, []);

  const dismissAchievementToast = useCallback(() => setNewlyUnlockedAchievement(null), []);

  const allCollectiblesEverCollected = useMemo(() => {
    const totalNeeded = Object.values(TOTAL_COLLECTIBLES_PER_WORLD).reduce((a, b) => a + b, 0);
    const totalHave = Object.values(save.worldCollectibles).reduce((a, arr) => a + arr.length, 0);
    const bothPuzzles = save.worldPuzzleSolved.upscLibrary && save.worldPuzzleSolved.bengalFestival !== undefined;
    return totalHave >= totalNeeded && bothPuzzles;
  }, [save.worldCollectibles, save.worldPuzzleSolved]);

  useEffect(() => {
    if (allCollectiblesEverCollected) unlockAchievement('secret-friend');
  }, [allCollectiblesEverCollected, unlockAchievement]);

  const currentWorld = WORLDS[save.currentWorldIndex] ?? WORLDS[0];
  const totalMemories = save.memoriesCollected.length;

  const value: GameContextValue = {
    save,
    currentWorld,
    isPaused,
    setPaused,
    showSettings,
    setShowSettings,
    goToWorld,
    collectItem,
    isItemCollected,
    solvePuzzle,
    updateSettings,
    totalMemories,
    newlyUnlockedAchievement,
    dismissAchievementToast,
    markIntroPlayed,
    resetGame,
    allCollectiblesEverCollected,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

export { TOTAL_COLLECTIBLES_PER_WORLD };
