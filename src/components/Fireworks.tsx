import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FireworkBurst } from '@/assets/svg/Effects';

const COLORS = ['#F6C453', '#F2A3B8', '#9FD3F5', '#D9C6F2', '#8FCB84'];

export const Fireworks: React.FC<{ count?: number }> = ({ count = 6 }) => {
  const bursts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: 10 + Math.random() * 80,
        top: 10 + Math.random() * 55,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 2.2,
        size: 90 + Math.random() * 70,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bursts.map((b) => (
        <motion.div
          key={b.id}
          className="absolute"
          style={{ left: `${b.left}%`, top: `${b.top}%`, width: b.size, height: b.size }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 1, 0], scale: [0.2, 1.15, 1.3] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: b.delay, repeatDelay: 1.8 }}
        >
          <FireworkBurst color={b.color} />
        </motion.div>
      ))}
    </div>
  );
};
