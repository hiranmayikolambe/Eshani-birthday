// Original hand-authored SVG illustrations for the game's nature elements.
// Kept as React components so they can be recolored / animated with props.
import React from 'react';

export const TreeRound: React.FC<{ className?: string; leafColor?: string }> = ({
  className,
  leafColor = '#8FCB84',
}) => (
  <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
    <ellipse cx="60" cy="140" rx="28" ry="7" fill="#5B4438" opacity="0.15" />
    <rect x="52" y="80" width="16" height="55" rx="6" fill="#B98A63" />
    <circle cx="60" cy="55" r="48" fill={leafColor} />
    <circle cx="34" cy="70" r="30" fill={leafColor} />
    <circle cx="86" cy="70" r="30" fill={leafColor} />
    <circle cx="45" cy="40" r="10" fill="#ffffff" opacity="0.25" />
  </svg>
);

export const TreeTall: React.FC<{ className?: string; leafColor?: string }> = ({
  className,
  leafColor = '#7BB876',
}) => (
  <svg viewBox="0 0 100 180" className={className} aria-hidden="true">
    <ellipse cx="50" cy="172" rx="22" ry="6" fill="#5B4438" opacity="0.15" />
    <rect x="44" y="100" width="12" height="72" rx="5" fill="#A97A54" />
    <path d="M50 10 L85 75 H15 Z" fill={leafColor} />
    <path d="M50 40 L92 105 H8 Z" fill={leafColor} />
    <path d="M50 70 L98 135 H2 Z" fill={leafColor} />
  </svg>
);

export const Bush: React.FC<{ className?: string; color?: string }> = ({ className, color = '#9ED993' }) => (
  <svg viewBox="0 0 90 50" className={className} aria-hidden="true">
    <circle cx="20" cy="35" r="18" fill={color} />
    <circle cx="45" cy="24" r="24" fill={color} />
    <circle cx="70" cy="35" r="18" fill={color} />
  </svg>
);

export const FlowerPatch: React.FC<{ className?: string; hue?: string }> = ({ className, hue = '#F7B6C2' }) => (
  <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
    {[10, 28, 46].map((x, i) => (
      <g key={i} transform={`translate(${x} ${i % 2 === 0 ? 24 : 30})`}>
        <line x1="0" y1="0" x2="0" y2="10" stroke="#7BB876" strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-6"
            rx="4"
            ry="6"
            fill={hue}
            transform={`rotate(${deg})`}
            opacity="0.95"
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="#F6C453" />
      </g>
    ))}
  </svg>
);

export const CloudShape: React.FC<{ className?: string; color?: string }> = ({ className, color = '#ffffff' }) => (
  <svg viewBox="0 0 140 70" className={className} aria-hidden="true">
    <ellipse cx="40" cy="45" rx="35" ry="24" fill={color} />
    <ellipse cx="80" cy="35" rx="42" ry="30" fill={color} />
    <ellipse cx="112" cy="48" rx="26" ry="18" fill={color} />
  </svg>
);

export const SleepyCloud: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 140 90" className={className} aria-hidden="true">
    <ellipse cx="40" cy="55" rx="35" ry="24" fill="#B9A8E8" />
    <ellipse cx="80" cy="45" rx="42" ry="30" fill="#B9A8E8" />
    <ellipse cx="112" cy="58" rx="26" ry="18" fill="#B9A8E8" />
    {/* closed sleepy eyes */}
    <path d="M60 48 q6 6 12 0" stroke="#5B4438" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M90 46 q6 6 12 0" stroke="#5B4438" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <text x="105" y="20" fontSize="16" fill="#5B4438" opacity="0.6">z</text>
    <text x="118" y="8" fontSize="11" fill="#5B4438" opacity="0.5">z</text>
  </svg>
);

export const Butterfly: React.FC<{ className?: string; color?: string }> = ({ className, color = '#F7B6C2' }) => (
  <svg viewBox="0 0 40 32" className={className} aria-hidden="true">
    <line x1="20" y1="6" x2="20" y2="26" stroke="#5B4438" strokeWidth="1.5" />
    <path d="M20 8 C8 -2 -2 10 10 16 C2 20 8 30 20 22 Z" fill={color} />
    <path d="M20 8 C32 -2 42 10 30 16 C38 20 32 30 20 22 Z" fill={color} opacity="0.85" />
  </svg>
);

export const GrassTuft: React.FC<{ className?: string; color?: string }> = ({ className, color = '#7BB876' }) => (
  <svg viewBox="0 0 40 24" className={className} aria-hidden="true">
    <path d="M4 24 Q4 10 10 2" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M14 24 Q16 6 20 0" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M24 24 Q26 10 32 3" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

export const Petal: React.FC<{ className?: string; color?: string }> = ({ className, color = '#F7B6C2' }) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
    <ellipse cx="10" cy="10" rx="9" ry="5" fill={color} transform="rotate(30 10 10)" />
  </svg>
);

export const MoonRabbit: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <circle cx="40" cy="45" r="26" fill="#F5F1FF" />
    <ellipse cx="26" cy="16" rx="6" ry="18" fill="#F5F1FF" transform="rotate(-12 26 16)" />
    <ellipse cx="46" cy="14" rx="6" ry="18" fill="#F5F1FF" transform="rotate(10 46 14)" />
    <ellipse cx="26" cy="18" rx="2.6" ry="10" fill="#F2A3B8" transform="rotate(-12 26 18)" />
    <ellipse cx="46" cy="16" rx="2.6" ry="10" fill="#F2A3B8" transform="rotate(10 46 16)" />
    <circle cx="32" cy="45" r="2.6" fill="#2B2350" />
    <circle cx="48" cy="45" r="2.6" fill="#2B2350" />
    <ellipse cx="40" cy="53" rx="3" ry="2" fill="#F2A3B8" />
  </svg>
);
