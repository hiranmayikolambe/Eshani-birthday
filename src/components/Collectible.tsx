import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Vector2 } from '@/types';
import { sfxCollect } from '@/utils/sound';

interface CollectibleProps {
  id: string;
  position: Vector2;
  playerPosition: Vector2;
  collected: boolean;
  onCollect: (id: string) => void;
  icon: React.ReactNode;
  radius?: number;
  size?: number;
}

/**
 * A world item that sparkles in place and gets picked up automatically
 * when Eshani walks close enough — no precise clicking required, which
 * keeps the game gentle and accessible.
 */
export const Collectible: React.FC<CollectibleProps> = ({
  id,
  position,
  playerPosition,
  collected,
  onCollect,
  icon,
  radius = 46,
  size = 46,
}) => {
  const collectedRef = useRef(collected);
  collectedRef.current = collected;

  useEffect(() => {
    if (collectedRef.current) return;
    const dx = playerPosition.x - position.x;
    const dy = playerPosition.y - position.y;
    if (Math.sqrt(dx * dx + dy * dy) < radius) {
      collectedRef.current = true;
      sfxCollect();
      onCollect(id);
    }
  }, [playerPosition, position, radius, id, onCollect]);

  return (
    <AnimatePresence>
      {!collected && (
        <motion.div
          className="absolute z-10"
          style={{ left: position.x - size / 2, top: position.y - size / 2, width: size, height: size }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: [1, 1.12, 1], y: [0, -6, 0] }}
          exit={{ opacity: 0, scale: 1.6, y: -30 }}
          transition={{ scale: { repeat: Infinity, duration: 1.6 }, y: { repeat: Infinity, duration: 1.6 } }}
        >
          {icon}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
