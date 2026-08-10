// Central type definitions shared across the whole game.

export type WorldId =
  | 'foodForest'
  | 'upscLibrary'
  | 'bengalFestival'
  | 'cloudDream'
  | 'birthdayGarden';

export interface WorldMeta {
  id: WorldId;
  index: number; // 0-4, play order
  title: string;
  subtitle: string;
  skyFrom: string;
  skyTo: string;
  groundColor: string;
}

export interface Vector2 {
  x: number;
  y: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface CollectibleState {
  id: string;
  collected: boolean;
}

export interface PuzzleState {
  solved: boolean;
}

/** Everything that gets saved to localStorage for autosave / resume. */
export interface SaveData {
  version: number;
  currentWorldIndex: number;
  memoriesCollected: WorldId[];
  worldCollectibles: Record<WorldId, string[]>; // collected ids per world
  worldPuzzleSolved: Record<WorldId, boolean>;
  settings: GameSettings;
  achievements: string[];
  playedIntro: boolean;
}

export interface GameSettings {
  musicVolume: number; // 0-1
  sfxVolume: number; // 0-1
  fullscreen: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}
