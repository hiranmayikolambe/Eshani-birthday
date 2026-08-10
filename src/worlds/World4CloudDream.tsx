import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorldStage } from './WorldStage';
import { Collectible } from '@/components/Collectible';
import { WorldCompletePrompt } from '@/components/WorldCompletePrompt';
import { Placed } from '@/components/Placed';
import { CloudShape, SleepyCloud, MoonRabbit } from '@/assets/svg/Nature';
import { StarShape } from '@/assets/svg/Objects';
import { RabbitCompanion } from '@/characters/Critters';
import { useGame } from '@/state/GameContext';
import { WORLDS } from '@/utils/constants';
import type { Vector2 } from '@/types';
import { sfxOops } from '@/utils/sound';

const WORLD_W = 2000;
const WORLD_H = 1150;
const MEMORY_TITLE = 'A Sky Full of Wishes';

const STARS = [
  { id: 'star1', pos: { x: 260, y: 260 } },
  { id: 'star2', pos: { x: 620, y: 480 } },
  { id: 'star3', pos: { x: 980, y: 220 } },
  { id: 'star4', pos: { x: 1350, y: 500 } },
  { id: 'star5', pos: { x: 1680, y: 280 } },
  { id: 'star6', pos: { x: 1050, y: 850 } },
];

const SLEEPY_CLOUDS: Vector2[] = [
  { x: 460, y: 700 },
  { x: 900, y: 620 },
  { x: 1480, y: 780 },
];

const ISLANDS = [
  { x: 60, y: 850, w: 260 },
  { x: 480, y: 900, w: 220 },
  { x: 900, y: 950, w: 260 },
  { x: 1350, y: 900, w: 220 },
  { x: 1720, y: 850, w: 240 },
  { x: 200, y: 350, w: 180 },
  { x: 1600, y: 380, w: 180 },
];

export const World4CloudDream: React.FC = () => {
  const { save, collectItem, isItemCollected, goToWorld } = useGame();
  const collectedCount = save.worldCollectibles.cloudDream?.length ?? 0;
  const complete = save.memoriesCollected.includes('cloudDream');
  const [showNudge, setShowNudge] = useState(false);
  const lastNudgeRef = React.useRef(0);

  const triggerNudge = () => {
    const now = Date.now();
    if (now - lastNudgeRef.current < 900) return;
    lastNudgeRef.current = now;
    sfxOops();
    setTimeout(() => setShowNudge(true), 0);
  };

  useEffect(() => {
    if (!showNudge) return;
    const t = setTimeout(() => setShowNudge(false), 1400);
    return () => clearTimeout(t);
  }, [showNudge]);

  const decor = useMemo(
    () => (
      <>
        {/* starfield */}
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-sparkle"
            style={{
              left: (i * 137) % WORLD_W,
              top: (i * 97) % (WORLD_H - 200),
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              animationDelay: `${(i % 10) * 0.2}s`,
            }}
          />
        ))}

        {ISLANDS.map((isl, i) => (
          <Placed key={i} x={isl.x} y={isl.y} width={isl.w} z={2}>
            <div
              className="rounded-blob bg-lavender/80 shadow-soft"
              style={{ height: isl.w * 0.35 }}
            />
          </Placed>
        ))}

        {/* rainbow bridges between a couple islands, purely decorative */}
        <Placed x={280} y={780} width={260} z={1} className="opacity-60">
          <div
            style={{
              height: 10,
              borderRadius: 10,
              background: 'linear-gradient(90deg,#F2A3B8,#F6C453,#8FCB84,#9FD3F5,#D9C6F2)',
            }}
          />
        </Placed>
        <Placed x={1120} y={820} width={260} z={1} className="opacity-60">
          <div
            style={{
              height: 10,
              borderRadius: 10,
              background: 'linear-gradient(90deg,#F2A3B8,#F6C453,#8FCB84,#9FD3F5,#D9C6F2)',
            }}
          />
        </Placed>

        <Placed x={120} y={150} width={140} className="opacity-90"><CloudShape /></Placed>
        <Placed x={1500} y={120} width={160} className="opacity-90"><CloudShape /></Placed>
        <Placed x={800} y={80} width={120} className="opacity-80"><CloudShape /></Placed>

        {SLEEPY_CLOUDS.map((c, i) => (
          <Placed key={i} x={c.x} y={c.y} width={140} z={8}>
            <SleepyCloud />
          </Placed>
        ))}

        <Placed x={1750} y={150} width={70}><MoonRabbit /></Placed>
        <Placed x={150} y={550} width={50}><RabbitCompanion delay={0.4} /></Placed>
      </>
    ),
    []
  );

  return (
    <>
      <WorldStage
        meta={WORLDS[3]}
        worldWidth={WORLD_W}
        worldHeight={WORLD_H}
        initialPosition={{ x: 160, y: 950 }}
        active={!complete}
        musicTrack="cloud-dream"
        background={decor}
      >
        {({ position }) => (
          <>
            {STARS.map((s) => (
              <Collectible
                key={s.id}
                id={s.id}
                position={s.pos}
                playerPosition={position}
                collected={isItemCollected('cloudDream', s.id)}
                onCollect={(id) => collectItem('cloudDream', id, STARS.length)}
                icon={<StarShape className="w-full drop-shadow" />}
              />
            ))}
            {SLEEPY_CLOUDS.map((c, i) => {
              const dx = position.x - c.x;
              const dy = position.y - c.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 60) {
                triggerNudge();
              }
              return null;
            })}
          </>
        )}
      </WorldStage>

      {!complete && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-white/85 backdrop-blur rounded-full px-4 py-1.5 text-sm font-semibold text-cocoa shadow-soft">
          ⭐ {collectedCount}/{STARS.length} stars · gently drift around the sleepy clouds 💤
        </div>
      )}

      <AnimatePresence>
        {showNudge && (
          <motion.div
            key="cloud-nudge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-30 bg-white/90 rounded-full px-4 py-1.5 text-xs text-cocoa shadow-soft"
          >
            Shh... that cloud is sleeping. Tip-toe around it 🌙
          </motion.div>
        )}
      </AnimatePresence>

      <WorldCompletePrompt
        visible={complete}
        memoryName={MEMORY_TITLE}
        nextLabel="Enter the Garden"
        onContinue={() => goToWorld(4)}
      />
    </>
  );
};
