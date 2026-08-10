import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ConfettiPiece } from '@/assets/svg/Effects';

const COLORS = ['#F6C453', '#F2A3B8', '#9FD3F5', '#D9C6F2', '#8FCB84', '#FBD3A9'];

export const Confetti: React.FC<{ count?: number }> = ({ count = 40 }) => {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 3,
        size: 10 + Math.random() * 10,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.left}%`, width: p.size }}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0.8], rotate: 360 }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
        >
          <ConfettiPiece color={p.color} />
        </motion.div>
      ))}
    </div>
  );
};
