// Cute food illustrations. Emoji are used as a lightweight, dependable
// fallback layer inside game logic, but these SVGs are the "real" hand
// drawn assets referenced by the brief.
import React from 'react';

export const RamenBowl: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <ellipse cx="30" cy="42" rx="24" ry="12" fill="#F2A3B8" />
    <path d="M6 42 Q30 58 54 42 L50 34 Q30 46 10 34 Z" fill="#E88BA3" />
    <ellipse cx="30" cy="34" rx="20" ry="9" fill="#FBD3A9" />
    <circle cx="22" cy="32" r="4" fill="#F6C453" />
    <circle cx="36" cy="30" r="4" fill="#8FCB84" />
    <path d="M18 24 q4 -8 0 -14" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
    <path d="M30 22 q4 -8 0 -14" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
  </svg>
);

export const CurryBowl: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <ellipse cx="30" cy="44" rx="22" ry="10" fill="#E8A93C" />
    <ellipse cx="30" cy="36" rx="19" ry="9" fill="#F6C453" />
    <ellipse cx="30" cy="34" rx="14" ry="6" fill="#D97757" />
    <circle cx="24" cy="33" r="2.4" fill="#8FCB84" />
    <circle cx="34" cy="35" r="2.4" fill="#F2A3B8" />
  </svg>
);

export const Donut: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <circle cx="30" cy="30" r="22" fill="#F2A3B8" />
    <circle cx="30" cy="30" r="8" fill="#FFF8EF" />
    <circle cx="18" cy="20" r="2.4" fill="#F6C453" />
    <circle cx="40" cy="18" r="2.4" fill="#8FCB84" />
    <circle cx="44" cy="34" r="2.4" fill="#D9C6F2" />
    <circle cx="24" cy="42" r="2.4" fill="#F6C453" />
    <circle cx="14" cy="32" r="2.4" fill="#9FD3F5" />
  </svg>
);

export const CakeSlice: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <path d="M10 50 L30 12 L50 50 Z" fill="#FBD3A9" />
    <path d="M10 50 L30 12 L50 50 Z" fill="url(#cakeStripes)" opacity="0.5" />
    <path d="M14 38 L46 38 L44 50 L16 50 Z" fill="#F2A3B8" />
    <circle cx="30" cy="12" r="4" fill="#F2A3B8" />
    <defs>
      <linearGradient id="cakeStripes" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

export const ChocolateBar: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
    <rect x="4" y="4" width="52" height="32" rx="4" fill="#8A5A3B" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={10 + i * 12} y="10" width="8" height="20" rx="2" fill="#6E4429" />
    ))}
  </svg>
);

export const Strawberry: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 40 44" className={className} aria-hidden="true">
    <path d="M20 44 C6 44 4 24 20 16 C36 24 34 44 20 44 Z" fill="#F26D7D" />
    <path d="M10 8 L20 16 L30 8 L20 12 Z" fill="#7BB876" />
    <circle cx="14" cy="26" r="1.4" fill="#FFF8EF" />
    <circle cx="22" cy="22" r="1.4" fill="#FFF8EF" />
    <circle cx="24" cy="32" r="1.4" fill="#FFF8EF" />
    <circle cx="16" cy="34" r="1.4" fill="#FFF8EF" />
  </svg>
);

export const PizzaSlice: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <path d="M30 6 L54 52 Q30 62 6 52 Z" fill="#F6C453" />
    <path d="M30 6 L54 52 Q30 62 6 52 Z" fill="#E8A93C" opacity="0.25" />
    <circle cx="26" cy="30" r="4" fill="#D9534F" />
    <circle cx="38" cy="38" r="4" fill="#D9534F" />
    <circle cx="30" cy="46" r="3.4" fill="#7BB876" />
  </svg>
);

export const Sandesh: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 50 50" className={className} aria-hidden="true">
    <rect x="10" y="16" width="30" height="24" rx="4" fill="#FFF3DA" />
    <rect x="10" y="16" width="30" height="24" rx="4" fill="none" stroke="#E8A93C" strokeWidth="1.5" />
    <circle cx="25" cy="14" r="5" fill="#F6C453" />
  </svg>
);

export const Rasgulla: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 50 50" className={className} aria-hidden="true">
    <ellipse cx="25" cy="30" rx="26" ry="14" fill="#CFEBFF" opacity="0.6" />
    <circle cx="25" cy="26" r="16" fill="#FFF8EF" stroke="#F0E4CF" strokeWidth="1.5" />
  </svg>
);

export const MishtiDoi: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 50 56" className={className} aria-hidden="true">
    <path d="M12 14 L38 14 L34 48 Q25 54 16 48 Z" fill="#B9773F" />
    <ellipse cx="25" cy="14" rx="13" ry="4" fill="#8A5A2E" />
    <ellipse cx="25" cy="24" rx="9" ry="3" fill="#FFF3DA" opacity="0.8" />
  </svg>
);
