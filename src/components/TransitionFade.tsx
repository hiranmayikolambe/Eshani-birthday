import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransitionFadeProps {
  transitionKey: string | number;
  children: React.ReactNode;
}

/**
 * Wraps world content so switching `transitionKey` (e.g. world id) plays a
 * soft cross-fade + scale, instead of an abrupt cut.
 */
export const TransitionFade: React.FC<TransitionFadeProps> = ({ transitionKey, children }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={transitionKey}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  </AnimatePresence>
);
