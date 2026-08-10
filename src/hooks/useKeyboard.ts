import { useEffect, useRef } from 'react';

export interface KeyState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

const UP_KEYS = ['ArrowUp', 'KeyW'];
const DOWN_KEYS = ['ArrowDown', 'KeyS'];
const LEFT_KEYS = ['ArrowLeft', 'KeyA'];
const RIGHT_KEYS = ['ArrowRight', 'KeyD'];

/**
 * Tracks WASD / Arrow key state in a ref (not React state) so the game
 * loop can read it every animation frame without triggering re-renders.
 */
export function useKeyboard() {
  const keys = useRef<KeyState>({ up: false, down: false, left: false, right: false });

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (UP_KEYS.includes(e.code)) keys.current.up = true;
      if (DOWN_KEYS.includes(e.code)) keys.current.down = true;
      if (LEFT_KEYS.includes(e.code)) keys.current.left = true;
      if (RIGHT_KEYS.includes(e.code)) keys.current.right = true;
    };
    const onUp = (e: KeyboardEvent) => {
      if (UP_KEYS.includes(e.code)) keys.current.up = false;
      if (DOWN_KEYS.includes(e.code)) keys.current.down = false;
      if (LEFT_KEYS.includes(e.code)) keys.current.left = false;
      if (RIGHT_KEYS.includes(e.code)) keys.current.right = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  return keys;
}
