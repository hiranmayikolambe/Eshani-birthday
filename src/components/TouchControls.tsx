import React from 'react';
import type { KeyState } from '@/hooks/useKeyboard';

interface TouchControlsProps {
  keys: React.MutableRefObject<KeyState>;
}

/**
 * Simple on-screen D-pad for touch devices. Writes directly into the same
 * ref the keyboard hook uses, so the movement loop doesn't need to know
 * whether input came from a key or a finger.
 */
export const TouchControls: React.FC<TouchControlsProps> = ({ keys }) => {
  const bind = (dir: keyof KeyState) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      keys.current[dir] = true;
    },
    onPointerUp: (e: React.PointerEvent) => {
      e.preventDefault();
      keys.current[dir] = false;
    },
    onPointerLeave: () => {
      keys.current[dir] = false;
    },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });

  const btnClass =
    'select-none flex items-center justify-center w-14 h-14 rounded-full bg-white/85 shadow-soft text-2xl text-cocoa active:scale-90 transition-transform touch-none';

  return (
    <div className="fixed bottom-4 left-4 z-30 sm:hidden">
      <div className="grid grid-cols-3 grid-rows-3 gap-2 w-[9.5rem]">
        <div />
        <button {...bind('up')} className={btnClass} aria-label="Move up">
          ⬆️
        </button>
        <div />
        <button {...bind('left')} className={btnClass} aria-label="Move left">
          ⬅️
        </button>
        <div />
        <button {...bind('right')} className={btnClass} aria-label="Move right">
          ➡️
        </button>
        <div />
        <button {...bind('down')} className={btnClass} aria-label="Move down">
          ⬇️
        </button>
        <div />
      </div>
    </div>
  );
};
