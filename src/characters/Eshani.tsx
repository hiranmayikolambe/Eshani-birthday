import React from 'react';
import { motion } from 'framer-motion';
import type { Direction } from '@/types';

interface EshaniProps {
  direction: Direction;
  isMoving: boolean;
  size?: number;
}

/**
 * Eshani — our chibi protagonist. Big expressive eyes, round cheeks, a
 * little backpack, and hair that sways with a spring so it feels alive
 * even standing still. Facing left/right is done with a horizontal flip
 * rather than a redraw, so the art stays perfectly consistent.
 */
export const Eshani: React.FC<EshaniProps> = ({ direction, isMoving, size = 84 }) => {
  const facingLeft = direction === 'left';

  return (
    <motion.div
      style={{ width: size, height: size }}
      animate={isMoving ? { y: [0, -4, 0] } : { y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: isMoving ? 0.45 : 2.6, ease: 'easeInOut' }}
      className="relative select-none"
    >
      <motion.svg
        viewBox="0 0 100 120"
        className="w-full h-full drop-shadow-md"
        style={{ transform: facingLeft ? 'scaleX(-1)' : 'none' }}
      >
        {/* shadow */}
        <ellipse cx="50" cy="114" rx="22" ry="5" fill="#5B4438" opacity="0.15" />

        {/* backpack peeking out */}
        <rect x="66" y="58" width="16" height="24" rx="6" fill="#F2A3B8" />

        {/* legs */}
        <motion.rect
          x="38"
          y="92"
          width="10"
          height="18"
          rx="4"
          fill="#8A6F5E"
          animate={isMoving ? { rotate: [0, -18, 0] } : { rotate: 0 }}
          transition={{ repeat: Infinity, duration: 0.45 }}
          style={{ originX: '43px', originY: '92px' }}
        />
        <motion.rect
          x="52"
          y="92"
          width="10"
          height="18"
          rx="4"
          fill="#8A6F5E"
          animate={isMoving ? { rotate: [0, 18, 0] } : { rotate: 0 }}
          transition={{ repeat: Infinity, duration: 0.45 }}
          style={{ originX: '57px', originY: '92px' }}
        />

        {/* dress / body */}
        <path d="M32 58 Q50 48 68 58 L74 96 Q50 106 26 96 Z" fill="#F9C6D4" />
        <path d="M32 58 Q50 48 68 58 L70 70 Q50 78 30 70 Z" fill="#F2A3B8" />

        {/* arms */}
        <motion.rect
          x="22"
          y="62"
          width="9"
          height="22"
          rx="4"
          fill="#F9C6D4"
          animate={isMoving ? { rotate: [0, 22, 0] } : { rotate: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: isMoving ? 0.45 : 2.4 }}
          style={{ originX: '26px', originY: '64px' }}
        />
        <motion.rect
          x="69"
          y="62"
          width="9"
          height="22"
          rx="4"
          fill="#F9C6D4"
          animate={isMoving ? { rotate: [0, -22, 0] } : { rotate: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: isMoving ? 0.45 : 2.4 }}
          style={{ originX: '74px', originY: '64px' }}
        />

        {/* neck + head */}
        <circle cx="50" cy="38" r="26" fill="#F3C9A0" />

        {/* hair back */}
        <path d="M22 34 Q20 60 30 70 Q26 44 34 30 Z" fill="#3B2A21" />
        <path d="M78 34 Q80 60 70 70 Q74 44 66 30 Z" fill="#3B2A21" />

        {/* hair front + sway */}
        <motion.path
          d="M24 32 Q26 6 50 8 Q74 6 76 32 Q66 18 50 20 Q34 18 24 32 Z"
          fill="#3B2A21"
          animate={{ rotate: isMoving ? [-2, 2, -2] : [-1.5, 1.5, -1.5] }}
          transition={{ repeat: Infinity, duration: isMoving ? 0.6 : 3.4, ease: 'easeInOut' }}
          style={{ originX: '50px', originY: '10px' }}
        />

        {/* twin buns */}
        <circle cx="20" cy="26" r="7" fill="#3B2A21" />
        <circle cx="80" cy="26" r="7" fill="#3B2A21" />

        {/* cheeks */}
        <circle cx="34" cy="42" r="5" fill="#F2A3B8" opacity="0.7" />
        <circle cx="66" cy="42" r="5" fill="#F2A3B8" opacity="0.7" />

        {/* eyes — the blink animation lives in tailwind's `animate-blink` keyframe */}
        <g className="animate-blink" style={{ transformOrigin: '38px 38px' }}>
          <ellipse cx="38" cy="38" rx="6" ry="8" fill="#2B2350" />
          <circle cx="40" cy="35" r="2" fill="#fff" />
        </g>
        <g className="animate-blink" style={{ transformOrigin: '62px 38px' }}>
          <ellipse cx="62" cy="38" rx="6" ry="8" fill="#2B2350" />
          <circle cx="64" cy="35" r="2" fill="#fff" />
        </g>

        {/* eyebrows */}
        <path d="M32 27 Q38 24 44 27" stroke="#3B2A21" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M56 27 Q62 24 68 27" stroke="#3B2A21" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* smile */}
        <path d="M42 50 Q50 56 58 50" stroke="#B9773F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  );
};
