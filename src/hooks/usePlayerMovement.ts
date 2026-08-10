import { useEffect, useRef, useState } from 'react';
import type { KeyState } from './useKeyboard';
import type { Direction, Vector2 } from '@/types';
import { PLAYER_SPEED } from '@/utils/constants';

interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface UsePlayerMovementArgs {
  keys: React.MutableRefObject<KeyState>;
  bounds: Bounds;
  initial?: Vector2;
  active: boolean; // false while paused / dialogue / menus open
  onStep?: () => void;
}

/**
 * Drives a player's position using a requestAnimationFrame loop so motion
 * stays smooth (60fps) regardless of React re-render cost. Position is
 * still surfaced as React state — the game world is small enough that this
 * is cheap, and it keeps every consumer component simple.
 */
export function usePlayerMovement({ keys, bounds, initial, active, onStep }: UsePlayerMovementArgs) {
  const [position, setPosition] = useState<Vector2>(initial ?? { x: bounds.minX, y: bounds.minY });
  const [direction, setDirection] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState(false);
  const posRef = useRef<Vector2>(position);
  const lastStepSfx = useRef(0);
  const rafRef = useRef<number>();
  const lastTime = useRef<number | null>(null);

  useEffect(() => {
    posRef.current = position;
  }, []); // only sync once on mount for initial

  useEffect(() => {
    const loop = (t: number) => {
      if (lastTime.current === null) lastTime.current = t;
      const dt = Math.min((t - lastTime.current) / 1000, 0.05);
      lastTime.current = t;

      if (active) {
        let dx = 0;
        let dy = 0;
        if (keys.current.up) dy -= 1;
        if (keys.current.down) dy += 1;
        if (keys.current.left) dx -= 1;
        if (keys.current.right) dx += 1;

        const moving = dx !== 0 || dy !== 0;
        if (moving) {
          const len = Math.sqrt(dx * dx + dy * dy) || 1;
          dx /= len;
          dy /= len;
          const next = {
            x: Math.min(bounds.maxX, Math.max(bounds.minX, posRef.current.x + dx * PLAYER_SPEED * dt)),
            y: Math.min(bounds.maxY, Math.max(bounds.minY, posRef.current.y + dy * PLAYER_SPEED * dt)),
          };
          posRef.current = next;
          setPosition(next);

          if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 'right' : 'left');
          else if (dy !== 0) setDirection(dy > 0 ? 'down' : 'up');

          if (onStep && t - lastStepSfx.current > 260) {
            lastStepSfx.current = t;
            onStep();
          }
        }
        setIsMoving(moving);
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTime.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY]);

  return { position, direction, isMoving, setPosition: (p: Vector2) => { posRef.current = p; setPosition(p); } };
}
