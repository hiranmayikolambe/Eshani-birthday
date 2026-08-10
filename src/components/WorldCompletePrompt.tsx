import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sfxClick, sfxTransition } from '@/utils/sound';

interface WorldCompletePromptProps {
  visible: boolean;
  memoryName: string;
  nextLabel: string;
  onContinue: () => void;
}

export const WorldCompletePrompt: React.FC<WorldCompletePromptProps> = ({
  visible,
  memoryName,
  nextLabel,
  onContinue,
}) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-4"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
      >
        <div className="bg-white/95 backdrop-blur rounded-3xl shadow-soft px-6 py-4 flex flex-col sm:flex-row items-center gap-4 border-2 border-gold">
          <div className="text-center sm:text-left">
            <p className="font-display text-cocoa text-lg">✨ Memory Collected!</p>
            <p className="text-sm text-cocoaLight">{memoryName}</p>
          </div>
          <button
            className="btn-cute bg-blushDark text-white whitespace-nowrap"
            onClick={() => {
              sfxClick();
              sfxTransition();
              onContinue();
            }}
          >
            {nextLabel} ▸
          </button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
