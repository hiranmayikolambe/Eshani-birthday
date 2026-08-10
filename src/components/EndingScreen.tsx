import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DialogueBox } from './DialogueBox';
import { Confetti } from './Confetti';
import { Fireworks } from './Fireworks';
import { FloatingHearts } from './FloatingHearts';
import { Eshani } from '@/characters/Eshani';
import { Hiranmayi } from '@/characters/Hiranmayi';
import { ENDING_MESSAGE, SECRET_ENDING_LINE } from '@/utils/constants';
import { useGame } from '@/state/GameContext';
import { sfxCelebrate, sfxClick } from '@/utils/sound';

type Stage = 'dialogue' | 'secret' | 'celebration';

export const EndingScreen: React.FC = () => {
  const { allCollectiblesEverCollected } = useGame();
  const [stage, setStage] = useState<Stage>('dialogue');
  const captureRef = useRef<HTMLDivElement>(null);
  const [capturing, setCapturing] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const endingLines = ENDING_MESSAGE.split('\n\n');

  const handleDialogueComplete = () => {
    if (allCollectiblesEverCollected) {
      setStage('secret');
    } else {
      finishToCelebration();
    }
  };

  const finishToCelebration = () => {
    sfxCelebrate();
    setStage('celebration');
  };

  const takePhoto = async () => {
    if (!captureRef.current) return;
    setCapturing(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(captureRef.current, { backgroundColor: null, scale: 2 });
      setPhotoUrl(canvas.toDataURL('image/png'));
    } catch {
      // html2canvas may fail in some sandboxed environments — degrade gracefully.
      setPhotoUrl(null);
    } finally {
      setCapturing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-peach via-blush to-lavender overflow-hidden">
      {(stage === 'celebration') && (
        <>
          <Confetti />
          <Fireworks />
          <FloatingHearts />
        </>
      )}

      <div ref={captureRef} className="relative h-full w-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-end justify-center gap-2 mb-6"
        >
          <Eshani direction="right" isMoving={false} size={110} />
          <Hiranmayi size={92} waving={stage !== 'dialogue'} />
        </motion.div>

        {stage === 'celebration' && (
          <motion.div
            initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
            className="text-center"
          >
            <h1 className="font-display text-3xl sm:text-5xl text-blushDark drop-shadow-sm leading-tight">
              HAPPY BIRTHDAY
              <br />
              ESHANI 🎉
            </h1>
            <p className="text-cocoa mt-3 max-w-md mx-auto">
              Thank you for playing through every magical world. All five Birthday Memories are yours. 🎁
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                className="btn-cute bg-white/90 text-cocoa"
                disabled={capturing}
                onClick={() => {
                  sfxClick();
                  takePhoto();
                }}
              >
                {capturing ? '📸 Capturing…' : '📸 Take a Photo Together'}
              </button>
              <button
                className="btn-cute bg-blushDark text-white"
                onClick={() => {
                  sfxClick();
                  window.location.reload();
                }}
              >
                🔁 Play Again
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {stage === 'dialogue' && (
        <DialogueBox speaker="Hiranmayi" lines={endingLines} onComplete={handleDialogueComplete} avatarEmoji="🎂" />
      )}

      {stage === 'secret' && (
        <DialogueBox
          speaker="A Secret Note"
          lines={[SECRET_ENDING_LINE]}
          onComplete={finishToCelebration}
          avatarEmoji="💌"
        />
      )}

      {photoUrl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-[60] bg-cocoa/60 flex items-center justify-center p-6"
          onClick={() => setPhotoUrl(null)}
        >
          <div className="bg-white p-3 rounded-2xl shadow-soft max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <img src={photoUrl} alt="Your birthday adventure photo" className="rounded-xl w-full" />
            <a
              href={photoUrl}
              download="eshani-birthday-adventure.png"
              className="btn-cute bg-leaf text-cocoa w-full mt-3 block text-center"
            >
              💾 Save Photo
            </a>
            <button className="btn-cute bg-blush text-cocoa w-full mt-2" onClick={() => setPhotoUrl(null)}>
              Close
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
