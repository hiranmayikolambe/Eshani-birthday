import React, { useEffect } from 'react';
import { Eshani } from '@/characters/Eshani';
import { useKeyboard } from '@/hooks/useKeyboard';
import { usePlayerMovement } from '@/hooks/usePlayerMovement';
import { TouchControls } from '@/components/TouchControls';
import type { Direction, Vector2, WorldMeta } from '@/types';
import { sfxStep, playMusic } from '@/utils/sound';
import { useGame } from '@/state/GameContext';

interface WorldStageProps {
  meta: WorldMeta;
  worldWidth: number;
  worldHeight: number;
  initialPosition?: Vector2;
  active: boolean; // false while a dialogue/puzzle modal owns input
  musicTrack?: string;
  background: React.ReactNode; // absolutely positioned decor, in world space
  foreground?: React.ReactNode; // renders above the player (e.g. tall grass)
  children?: (state: { position: Vector2; direction: Direction; isMoving: boolean }) => React.ReactNode;
}

const VIEWPORT_PADDING = 0; // world edges are allowed to touch viewport edges

export const WorldStage: React.FC<WorldStageProps> = ({
  meta,
  worldWidth,
  worldHeight,
  initialPosition,
  active,
  musicTrack,
  background,
  foreground,
  children,
}) => {
  const { isPaused, showSettings } = useGame();
  const keys = useKeyboard();
  const playerSize = 84;

  const { position, direction, isMoving } = usePlayerMovement({
    keys,
    bounds: {
      minX: playerSize / 2,
      maxX: worldWidth - playerSize / 2,
      minY: playerSize / 2,
      maxY: worldHeight - playerSize / 2,
    },
    initial: initialPosition ?? { x: worldWidth / 2, y: worldHeight / 2 },
    active: active && !isPaused && !showSettings,
    onStep: sfxStep,
  });

  useEffect(() => {
    if (musicTrack) playMusic(musicTrack);
  }, [musicTrack]);

  // Camera math is done with plain numbers (not CSS %) so it stays crisp at
  // any viewport size, and clamped so we never scroll past world edges.
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const camX = Math.min(
    Math.max(position.x - vw / 2, VIEWPORT_PADDING),
    Math.max(worldWidth - vw, VIEWPORT_PADDING)
  );
  const camY = Math.min(
    Math.max(position.y - vh / 2, VIEWPORT_PADDING),
    Math.max(worldHeight - vh, VIEWPORT_PADDING)
  );

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${meta.skyFrom}, ${meta.skyTo})` }}
    >
      <div
        className="absolute"
        style={{
          width: worldWidth,
          height: worldHeight,
          transform: `translate3d(${-camX}px, ${-camY}px, 0)`,
        }}
      >
        {background}

        {/* player */}
        <div
          className="absolute z-20"
          style={{ left: position.x - playerSize / 2, top: position.y - playerSize / 2 }}
        >
          <Eshani direction={direction} isMoving={isMoving} size={playerSize} />
        </div>

        {children?.({ position, direction, isMoving })}

        {foreground}
      </div>

      <TouchControls keys={keys} />
    </div>
  );
};
