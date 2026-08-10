import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { HeartShape } from '@/assets/svg/Effects';

export const FloatingHearts: React.FC<{ count?: number }> = ({ count = 12 }) => {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 6 + Math.random() * 4,
        size: 14 + Math.random() * 16,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-0"
          style={{ left: `${h.left}%`, width: h.size }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-110vh', opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: h.duration, repeat: Infinity, delay: h.delay, ease: 'easeInOut' }}
        >
          <HeartShape />
        </motion.div>
      ))}
    </div>
  );
};
