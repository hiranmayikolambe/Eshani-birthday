import React from 'react';

export const FloatingBook: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#D9C6F2',
}) => (
  <svg viewBox="0 0 60 46" className={className} aria-hidden="true">
    <path d="M4 6 Q30 -2 30 8 L30 40 Q30 30 4 38 Z" fill={color} />
    <path d="M56 6 Q30 -2 30 8 L30 40 Q30 30 56 38 Z" fill={color} opacity="0.85" />
    <line x1="30" y1="8" x2="30" y2="40" stroke="#5B4438" strokeWidth="1" opacity="0.3" />
  </svg>
);

export const DeskLamp: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 70" className={className} aria-hidden="true">
    <ellipse cx="30" cy="66" rx="18" ry="4" fill="#5B4438" opacity="0.2" />
    <rect x="26" y="30" width="8" height="34" rx="3" fill="#8A6F5E" />
    <circle cx="30" cy="26" r="6" fill="#8A6F5E" />
    <path d="M8 8 L52 8 L40 26 L20 26 Z" fill="#F6C453" />
    <ellipse cx="30" cy="34" rx="24" ry="6" fill="#FDE7A8" opacity="0.5" />
  </svg>
);

export const OwlSmall: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <ellipse cx="30" cy="34" rx="22" ry="24" fill="#B9A8E8" />
    <circle cx="20" cy="28" r="9" fill="#fff" />
    <circle cx="40" cy="28" r="9" fill="#fff" />
    <circle cx="20" cy="28" r="4" fill="#2B2350" />
    <circle cx="40" cy="28" r="4" fill="#2B2350" />
    <path d="M30 32 L26 40 L34 40 Z" fill="#F6C453" />
    <path d="M10 14 L20 22 L14 24 Z" fill="#8A79C4" />
    <path d="M50 14 L40 22 L46 24 Z" fill="#8A79C4" />
  </svg>
);

export const LanternGlow: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#F6C453',
}) => (
  <svg viewBox="0 0 40 60" className={className} aria-hidden="true">
    <line x1="20" y1="0" x2="20" y2="10" stroke="#5B4438" strokeWidth="1.5" />
    <ellipse cx="20" cy="12" rx="8" ry="3" fill="#8A6F5E" />
    <path d="M6 14 Q6 44 20 50 Q34 44 34 14 Z" fill={color} />
    <ellipse cx="20" cy="52" rx="6" ry="2.5" fill="#8A6F5E" />
    <path d="M6 14 Q6 44 20 50 Q34 44 34 14 Z" fill="#fff" opacity="0.15" />
  </svg>
);

export const AlponaMotif: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="none" stroke="#F2A3B8" strokeWidth="2" strokeDasharray="4 6" />
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <ellipse
        key={deg}
        cx="50"
        cy="18"
        rx="7"
        ry="14"
        fill="#F6C453"
        opacity="0.8"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="10" fill="#D97757" />
  </svg>
);

export const StarShape: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#F6C453',
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path
      d="M20 2 L24.5 15 L38 15 L27 23.5 L31 37 L20 28.5 L9 37 L13 23.5 L2 15 L15.5 15 Z"
      fill={color}
    />
  </svg>
);

export const BirthdayCake: React.FC<{ className?: string; litCandles?: boolean }> = ({
  className,
  litCandles = true,
}) => (
  <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
    <ellipse cx="70" cy="128" rx="52" ry="8" fill="#5B4438" opacity="0.12" />
    <rect x="24" y="80" width="92" height="40" rx="8" fill="#F9C6D4" />
    <rect x="24" y="80" width="92" height="14" rx="6" fill="#F2A3B8" />
    <rect x="34" y="54" width="72" height="30" rx="8" fill="#FBD3A9" />
    <rect x="34" y="54" width="72" height="12" rx="5" fill="#F6C453" />
    <rect x="46" y="34" width="48" height="24" rx="8" fill="#FFF3DA" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${58 + i * 12} 12)`}>
        <rect x="-2" y="0" width="4" height="20" rx="2" fill="#F2A3B8" />
        {litCandles && (
          <ellipse cx="0" cy="-4" rx="3.4" ry="6" fill="#F6C453" className="animate-sparkle" />
        )}
      </g>
    ))}
  </svg>
);

export const GiftBox: React.FC<{ className?: string; color?: string }> = ({ className, color = '#D9C6F2' }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <rect x="8" y="24" width="44" height="30" rx="4" fill={color} />
    <rect x="8" y="24" width="44" height="10" fill="#F2A3B8" />
    <rect x="26" y="10" width="8" height="44" fill="#F2A3B8" />
    <path d="M18 10 Q10 -4 24 6 Q30 10 30 14 Q30 10 36 6 Q50 -4 42 10 Z" fill="#F6C453" />
  </svg>
);

export const SquirrelChar: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <path d="M40 40 Q58 30 46 14 Q54 24 40 30 Z" fill="#D97757" />
    <ellipse cx="26" cy="34" rx="16" ry="14" fill="#E8A05F" />
    <circle cx="18" cy="26" r="9" fill="#E8A05F" />
    <circle cx="15" cy="24" r="2" fill="#2B2350" />
    <ellipse cx="26" cy="38" rx="6" ry="5" fill="#FFF3DA" />
    <path d="M10 18 L14 10 L18 18 Z" fill="#D97757" />
  </svg>
);

export const CatChar: React.FC<{ className?: string; color?: string }> = ({ className, color = '#8A6F5E' }) => (
  <svg viewBox="0 0 60 50" className={className} aria-hidden="true">
    <ellipse cx="30" cy="32" rx="20" ry="14" fill={color} />
    <circle cx="18" cy="20" r="10" fill={color} />
    <path d="M10 12 L14 4 L18 14 Z" fill={color} />
    <path d="M18 12 L22 3 L26 13 Z" fill={color} />
    <circle cx="15" cy="20" r="1.6" fill="#2B2350" />
    <circle cx="21" cy="20" r="1.6" fill="#2B2350" />
    <path d="M40 30 Q54 24 52 12" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
);

export const Backpack: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 40 44" className={className} aria-hidden="true">
    <rect x="4" y="10" width="32" height="30" rx="10" fill="#F2A3B8" />
    <rect x="12" y="0" width="16" height="14" rx="6" fill="#F2A3B8" />
    <rect x="14" y="18" width="12" height="10" rx="3" fill="#F6C453" />
  </svg>
);
