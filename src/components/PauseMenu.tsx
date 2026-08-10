import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/state/GameContext';
import { sfxClick } from '@/utils/sound';

export const PauseMenu: React.FC = () => {
  const { isPaused, setPaused, setShowSettings, resetGame } = useGame();

  return (
    <AnimatePresence>
      {isPaused && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-cocoa/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            className="w-[min(90vw,360px)] rounded-3xl bg-cream p-6 text-center shadow-soft"
          >
            <h2 className="font-display text-2xl text-cocoa mb-1">Taking a break?</h2>
            <p className="text-sm text-cocoaLight mb-5">Your progress is saved automatically 🌸</p>

            <div className="flex flex-col gap-3">
              <button
                className="btn-cute bg-leaf text-cocoa"
                onClick={() => {
                  sfxClick();
                  setPaused(false);
                }}
              >
                ▶️ Resume
              </button>
              <button
                className="btn-cute bg-blush text-cocoa"
                onClick={() => {
                  sfxClick();
                  setShowSettings(true);
                }}
              >
                ⚙️ Settings
              </button>
              <button
                className="btn-cute bg-peach text-cocoa"
                onClick={() => {
                  if (confirm('Restart the whole adventure from the beginning?')) {
                    sfxClick();
                    resetGame();
                    setPaused(false);
                  }
                }}
              >
                🔄 Restart Adventure
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
