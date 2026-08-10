import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/state/GameContext';
import { ACHIEVEMENTS } from '@/utils/constants';

export const AchievementToast: React.FC = () => {
  const { newlyUnlockedAchievement, dismissAchievementToast } = useGame();
  const achievement = ACHIEVEMENTS.find((a) => a.id === newlyUnlockedAchievement);

  useEffect(() => {
    if (!achievement) return;
    const t = setTimeout(dismissAchievementToast, 3600);
    return () => clearTimeout(t);
  }, [achievement, dismissAchievementToast]);

  return (
    <div className="pointer-events-none fixed top-20 inset-x-0 z-50 flex justify-center">
      <AnimatePresence>
        {achievement && (
          <motion.div
            initial={{ y: -30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.9 }}
            className="flex items-center gap-3 rounded-2xl bg-white shadow-soft border-2 border-gold px-4 py-3"
          >
            <span className="text-3xl">{achievement.icon}</span>
            <div className="text-left">
              <p className="text-[11px] font-bold text-goldDeep uppercase tracking-wide">Achievement Unlocked</p>
              <p className="font-display text-cocoa">{achievement.title}</p>
              <p className="text-xs text-cocoaLight">{achievement.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
