import React from 'react';
import { motion } from 'framer-motion';
import { SquirrelChar, OwlSmall, CatChar } from '@/assets/svg/Objects';
import { MoonRabbit } from '@/assets/svg/Nature';

interface CritterProps {
  size?: number;
  delay?: number;
  flip?: boolean;
}

const bobAnim = (delay = 0) => ({
  animate: { y: [0, -6, 0] },
  transition: { repeat: Infinity, duration: 2.2, delay, ease: 'easeInOut' as const },
});

export const Squirrel: React.FC<CritterProps> = ({ size = 46, delay = 0, flip }) => (
  <motion.div {...bobAnim(delay)} style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}>
    <SquirrelChar className="w-full drop-shadow" />
  </motion.div>
);

export const Owl: React.FC<CritterProps> = ({ size = 44, delay = 0 }) => (
  <motion.div {...bobAnim(delay)} style={{ width: size }}>
    <OwlSmall className="w-full drop-shadow" />
  </motion.div>
);

export const Cat: React.FC<CritterProps> = ({ size = 48, delay = 0, flip }) => (
  <motion.div {...bobAnim(delay)} style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}>
    <CatChar className="w-full drop-shadow" />
  </motion.div>
);

export const RabbitCompanion: React.FC<CritterProps> = ({ size = 50, delay = 0 }) => (
  <motion.div {...bobAnim(delay)} style={{ width: size }}>
    <MoonRabbit className="w-full drop-shadow" />
  </motion.div>
);
