import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-skyLight to-blush">
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
      transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
      className="text-6xl mb-4"
    >
      🎂
    </motion.div>
    <p className="font-display text-xl text-cocoa">Baking your adventure…</p>
    <div className="mt-4 flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2.5 h-2.5 rounded-full bg-blushDark"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
        />
      ))}
    </div>
  </div>
);
