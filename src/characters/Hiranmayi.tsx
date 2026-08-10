import React from 'react';
import { motion } from 'framer-motion';
import { BirthdayCake, GiftBox } from '@/assets/svg/Objects';

interface HiranmayiProps {
  size?: number;
  waving?: boolean;
}

/**
 * Hiranmayi — appears only in the final world, standing with a cake and a
 * gift, waving warmly as Eshani approaches.
 */
export const Hiranmayi: React.FC<HiranmayiProps> = ({ size = 90, waving = true }) => {
  return (
    <div className="relative flex items-end gap-2" style={{ width: size * 2.6, height: size * 1.3 }}>
      <div style={{ width: size * 0.6 }}>
        <GiftBox className="w-full drop-shadow-md" />
      </div>

      <motion.div
        style={{ width: size, height: size }}
        animate={{ y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        className="relative"
      >
        <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-md">
          <ellipse cx="50" cy="114" rx="22" ry="5" fill="#5B4438" opacity="0.15" />

          {/* legs */}
          <rect x="38" y="92" width="10" height="18" rx="4" fill="#5B4438" />
          <rect x="52" y="92" width="10" height="18" rx="4" fill="#5B4438" />

          {/* dress */}
          <path d="M30 58 Q50 48 70 58 L76 96 Q50 106 24 96 Z" fill="#D9C6F2" />
          <path d="M30 58 Q50 48 70 58 L72 70 Q50 78 28 70 Z" fill="#C9B0EE" />

          {/* left arm resting */}
          <rect x="20" y="64" width="9" height="22" rx="4" fill="#D9C6F2" />

          {/* waving right arm */}
          <motion.g
            style={{ originX: '74px', originY: '64px' }}
            animate={waving ? { rotate: [0, -40, 0, -40, 0] } : { rotate: -20 }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <rect x="69" y="46" width="9" height="30" rx="4" fill="#D9C6F2" />
          </motion.g>

          {/* head */}
          <circle cx="50" cy="38" r="26" fill="#E7B98C" />

          {/* hair */}
          <path d="M22 34 Q18 66 34 74 Q28 46 36 30 Z" fill="#241A14" />
          <path d="M78 34 Q82 66 66 74 Q72 46 64 30 Z" fill="#241A14" />
          <path
            d="M22 32 Q24 4 50 6 Q76 4 78 32 Q66 16 50 18 Q34 16 22 32 Z"
            fill="#241A14"
          />

          {/* cheeks */}
          <circle cx="34" cy="42" r="5" fill="#F2A3B8" opacity="0.6" />
          <circle cx="66" cy="42" r="5" fill="#F2A3B8" opacity="0.6" />

          {/* eyes */}
          <ellipse cx="38" cy="38" rx="5.5" ry="7.5" fill="#2B2350" />
          <circle cx="40" cy="35" r="1.8" fill="#fff" />
          <ellipse cx="62" cy="38" rx="5.5" ry="7.5" fill="#2B2350" />
          <circle cx="64" cy="35" r="1.8" fill="#fff" />

          {/* warm smile */}
          <path d="M40 50 Q50 58 60 50" stroke="#8A5A2E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>

      <div style={{ width: size * 0.9 }} className="mb-1">
        <BirthdayCake className="w-full drop-shadow-md" />
      </div>
    </div>
  );
};
