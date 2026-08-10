import React from 'react';

export const Sparkle: React.FC<{ className?: string; color?: string }> = ({ className, color = '#F6C453' }) => (
  <svg viewBox="0 0 30 30" className={className} aria-hidden="true">
    <path d="M15 0 L18 12 L30 15 L18 18 L15 30 L12 18 L0 15 L12 12 Z" fill={color} />
  </svg>
);

export const HeartShape: React.FC<{ className?: string; color?: string }> = ({ className, color = '#F2A3B8' }) => (
  <svg viewBox="0 0 32 28" className={className} aria-hidden="true">
    <path
      d="M16 28 C-6 14 2 -2 16 8 C30 -2 38 14 16 28 Z"
      fill={color}
    />
  </svg>
);

export const ConfettiPiece: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#F2A3B8',
}) => (
  <svg viewBox="0 0 14 14" className={className} aria-hidden="true">
    <rect x="0" y="0" width="14" height="6" rx="2" fill={color} />
  </svg>
);

export const FireworkBurst: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#F6C453',
}) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    {Array.from({ length: 10 }).map((_, i) => {
      const angle = (i / 10) * Math.PI * 2;
      const x = 50 + Math.cos(angle) * 40;
      const y = 50 + Math.sin(angle) * 40;
      return <line key={i} x1="50" y1="50" x2={x} y2={y} stroke={color} strokeWidth="3" strokeLinecap="round" />;
    })}
    <circle cx="50" cy="50" r="6" fill="#fff" />
  </svg>
);
