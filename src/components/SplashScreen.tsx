import React from 'react';
import { motion } from 'framer-motion';
import { Eshani } from '@/characters/Eshani';
import { CloudShape, Butterfly, FlowerPatch } from '@/assets/svg/Nature';
import { sfxClick } from '@/utils/sound';

interface SplashScreenProps {
  hasSave: boolean;
  onStart: (fresh: boolean) => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ hasSave, onStart }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-skyLight via-blush to-peach">
      <motion.div
        className="absolute top-10 left-[8%] w-40"
        animate={{ x: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
      >
        <CloudShape />
      </motion.div>
      <motion.div
        className="absolute top-24 right-[10%] w-32"
        animate={{ x: [0, -24, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
      >
        <CloudShape />
      </motion.div>
      <motion.div
        className="absolute top-1/3 left-1/4 w-8"
        animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      >
        <Butterfly />
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-40 bg-leaf/70" />
      <div className="absolute bottom-24 left-10 w-20">
        <FlowerPatch />
      </div>
      <div className="absolute bottom-24 right-10 w-20">
        <FlowerPatch hue="#F6C453" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
        >
          <Eshani direction="down" isMoving={false} size={140} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl text-cocoa mt-4 drop-shadow-sm"
        >
          Eshani's Birthday Adventure
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-cocoaLight mt-2 max-w-md"
        >
          A tiny, cozy journey through five magical worlds, collecting Birthday Memories along the way. 🎁
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-col sm:flex-row gap-3"
        >
          <button
            className="btn-cute bg-blushDark text-white text-lg px-8 py-3"
            onClick={() => {
              sfxClick();
              onStart(!hasSave);
            }}
          >
            {hasSave ? '🌟 Continue Adventure' : '🎈 Start Adventure'}
          </button>
          {hasSave && (
            <button
              className="btn-cute bg-white/80 text-cocoa text-base px-6 py-3"
              onClick={() => {
                sfxClick();
                onStart(true);
              }}
            >
              🔄 New Adventure
            </button>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-xs text-cocoaLight mt-6"
        >
          Move with WASD / Arrow Keys, or the on-screen buttons on mobile 💫
        </motion.p>
      </div>
    </div>
  );
};
