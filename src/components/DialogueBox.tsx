import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sfxClick } from '@/utils/sound';

interface DialogueBoxProps {
  speaker: string;
  lines: string[];
  onComplete: () => void;
  avatarEmoji?: string;
}

/**
 * A gentle typewriter-style dialogue box. Advances line-by-line on click /
 * tap / Enter / Space, and calls onComplete after the final line.
 */
export const DialogueBox: React.FC<DialogueBoxProps> = ({ speaker, lines, onComplete, avatarEmoji = '💬' }) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const currentLine = lines[lineIndex] ?? '';

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setDisplayedText(currentLine.slice(0, i));
      if (i >= currentLine.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [lineIndex, currentLine]);

  const advance = () => {
    sfxClick();
    if (displayedText.length < currentLine.length) {
      setDisplayedText(currentLine);
      return;
    }
    if (lineIndex < lines.length - 1) {
      setLineIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') advance();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 sm:p-6">
      <motion.button
        onClick={advance}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-2xl rounded-3xl bg-white/95 backdrop-blur shadow-soft p-5 text-left cursor-pointer border-2 border-blush"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{avatarEmoji}</span>
          <span className="font-display text-cocoa text-lg">{speaker}</span>
        </div>
        <p className="whitespace-pre-line text-cocoa text-base leading-relaxed min-h-[3.5em]">{displayedText}</p>
        <div className="text-right text-xs text-cocoaLight mt-2">
          {displayedText.length < currentLine.length ? 'tap to skip' : 'tap to continue ▸'}
        </div>
      </motion.button>
    </div>
  );
};
