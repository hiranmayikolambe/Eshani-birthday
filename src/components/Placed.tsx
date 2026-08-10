import React from 'react';

interface PlacedProps {
  x: number;
  y: number;
  width?: number;
  z?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/** Positions a decorative element at an absolute (x, y) in world space. */
export const Placed: React.FC<PlacedProps> = ({ x, y, width = 100, z = 1, className = '', style, children }) => (
  <div className={`absolute ${className}`} style={{ left: x, top: y, width, zIndex: z, ...style }}>
    {children}
  </div>
);
