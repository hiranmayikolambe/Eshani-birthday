import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/state/GameContext';
import { WORLDS } from '@/utils/constants';
import { sfxClick } from '@/utils/sound';

export const HUD: React.FC = () => {
  const { totalMemories, setPaused, currentWorld } = useGame();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between p-3 sm:p-5">
      <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/80 backdrop-blur px-4 py-2 shadow-soft">
        <span className="font-display text-lg">🎀</span>
        <div className="flex flex-col leading-tight">
          <span className="font-display text-sm text-cocoa">{currentWorld.title}</span>
          <span className="text-[11px] text-cocoaLight">{currentWorld.subtitle}</span>
        </div>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-full bg-white/80 backdrop-blur px-3 py-2 shadow-soft">
          {WORLDS.map((w, i) => (
            <motion.span
              key={w.id}
              className="text-lg"
              animate={i < totalMemories ? { scale: [1, 1.25, 1] } : {}}
              transition={{ duration: 0.4 }}
              title={w.title}
            >
              {i < totalMemories ? '✨' : '◌'}
            </motion.span>
          ))}
        </div>
        <button
          aria-label="Pause"
          onClick={() => {
            sfxClick();
            setPaused(true);
          }}
          className="btn-cute bg-blush text-cocoa px-3 py-2 text-lg"
        >
          ⏸️
        </button>
      </div>
    </div>
  );
};
