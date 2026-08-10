import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingBook } from '@/assets/svg/Objects';
import { UPSC_SUBJECTS } from '@/utils/constants';
import { sfxOops, sfxSuccess, sfxClick } from '@/utils/sound';

interface UpscPuzzleProps {
  onSolved: () => void;
  onClose: () => void;
}

function shuffled<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const BOOK_COLORS = ['#D9C6F2', '#F2A3B8', '#F6C453', '#9FD3F5', '#8FCB84', '#FBD3A9', '#C9B0EE'];

export const UpscPuzzle: React.FC<UpscPuzzleProps> = ({ onSolved, onClose }) => {
  const options = useMemo(() => shuffled(UPSC_SUBJECTS), []);
  const [placed, setPlaced] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);

  const nextExpected = UPSC_SUBJECTS[placed.length];

  const handleTap = (subject: string) => {
    if (placed.includes(subject) || solved) return;
    if (subject === nextExpected) {
      sfxClick();
      const next = [...placed, subject];
      setPlaced(next);
      if (next.length === UPSC_SUBJECTS.length) {
        sfxSuccess();
        setSolved(true);
        setTimeout(onSolved, 1400);
      }
    } else {
      sfxOops();
      setShakeId(subject);
      setTimeout(() => setShakeId(null), 420);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-lavender/50 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-xl rounded-3xl bg-cream p-6 shadow-soft relative"
      >
        <button
          className="absolute top-4 right-4 text-cocoaLight hover:text-cocoa text-xl"
          onClick={onClose}
          aria-label="Close puzzle"
        >
          ✕
        </button>

        <h2 className="font-display text-2xl text-cocoa text-center mb-1">📚 Arrange the Shelf</h2>
        <p className="text-sm text-cocoaLight text-center mb-5">
          Tap the subjects in the order Eshani studies them — one step at a time.
        </p>

        {/* Shelf showing progress */}
        <div className="flex flex-wrap gap-2 justify-center mb-6 min-h-[3.5rem] bg-white/60 rounded-2xl p-3">
          {UPSC_SUBJECTS.map((s, i) => (
            <div
              key={s}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 ${
                placed.includes(s) ? 'bg-leaf/60 border-leafDeep text-cocoa' : 'border-dashed border-cocoaLight/40 text-cocoaLight/50'
              }`}
            >
              {i + 1}. {placed.includes(s) ? s : '?????'}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {options.map((subject, i) => {
            const isPlaced = placed.includes(subject);
            return (
              <AnimatePresence key={subject} mode="popLayout">
                {!isPlaced && (
                  <motion.button
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={
                      shakeId === subject
                        ? { x: [0, -8, 8, -8, 8, 0], opacity: 1, y: 0 }
                        : { opacity: 1, y: 0 }
                    }
                    exit={{ opacity: 0, scale: 0.6, y: -30 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => handleTap(subject)}
                    className="flex flex-col items-center gap-1 rounded-2xl bg-white p-3 shadow-soft hover:-translate-y-1 transition-transform"
                  >
                    <FloatingBook className="w-12" color={BOOK_COLORS[i % BOOK_COLORS.length]} />
                    <span className="text-xs font-semibold text-cocoa">{subject}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            );
          })}
        </div>

        {solved && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-4 font-display text-leafDeep text-lg"
          >
            Perfectly arranged! The little owls are so proud. 🦉✨
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};
