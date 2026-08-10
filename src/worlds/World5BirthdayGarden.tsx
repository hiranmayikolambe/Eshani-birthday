import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { WorldStage } from './WorldStage';
import { EndingScreen } from '@/components/EndingScreen';
import { Placed } from '@/components/Placed';
import { TreeRound, FlowerPatch, Butterfly, GrassTuft } from '@/assets/svg/Nature';
import { LanternGlow } from '@/assets/svg/Objects';
import { Hiranmayi } from '@/characters/Hiranmayi';
import { useGame } from '@/state/GameContext';
import { WORLDS } from '@/utils/constants';
import type { Vector2 } from '@/types';

const WORLD_W = 1500;
const WORLD_H = 950;
const HIRANMAYI_POS: Vector2 = { x: 750, y: 420 };

export const World5BirthdayGarden: React.FC = () => {
  const { markIntroPlayed } = useGame();
  const [endingTriggered, setEndingTriggered] = useState(false);

  const decor = useMemo(
    () => (
      <>
        {Array.from({ length: 12 }).map((_, i) => (
          <Placed
            key={i}
            x={(i * 220 + 60) % WORLD_W}
            y={80 + ((i * 73) % 700)}
            width={56}
            className="opacity-90"
          >
            <FlowerPatch hue={['#F7B6C2', '#F6C453', '#9FD3F5', '#D9C6F2'][i % 4]} />
          </Placed>
        ))}

        <Placed x={80} y={120} width={110}><TreeRound /></Placed>
        <Placed x={1300} y={140} width={110}><TreeRound leafColor="#9ED993" /></Placed>
        <Placed x={80} y={700} width={100}><TreeRound /></Placed>
        <Placed x={1330} y={680} width={100}><TreeRound leafColor="#9ED993" /></Placed>

        {Array.from({ length: 10 }).map((_, i) => (
          <Placed key={`lantern-${i}`} x={140 + i * 130} y={40} width={30} className="animate-sway" style={{ animationDelay: `${i * 0.15}s` }}>
            <LanternGlow color={i % 2 === 0 ? '#F6C453' : '#F2A3B8'} />
          </Placed>
        ))}

        <Placed x={300} y={500} width={30}><Butterfly /></Placed>
        <Placed x={950} y={300} width={30}><Butterfly color="#9FD3F5" /></Placed>
        <Placed x={600} y={650} width={30}><Butterfly color="#F6C453" /></Placed>

        {Array.from({ length: 8 }).map((_, i) => (
          <Placed key={`grass-${i}`} x={(i * 190 + 40) % WORLD_W} y={860} width={32}>
            <GrassTuft />
          </Placed>
        ))}

        {/* cake table area marker */}
        <Placed x={HIRANMAYI_POS.x - 160} y={HIRANMAYI_POS.y - 40} width={320} z={5}>
          <div className="rounded-blob bg-white/40 h-40" />
        </Placed>
      </>
    ),
    []
  );

  return (
    <>
      <WorldStage
        meta={WORLDS[4]}
        worldWidth={WORLD_W}
        worldHeight={WORLD_H}
        initialPosition={{ x: 120, y: 850 }}
        active={!endingTriggered}
        musicTrack="birthday-garden"
        background={decor}
      >
        {({ position }) => {
          const dx = position.x - HIRANMAYI_POS.x;
          const dy = position.y - HIRANMAYI_POS.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90 && !endingTriggered) {
            setTimeout(() => {
              markIntroPlayed();
              setEndingTriggered(true);
            }, 0);
          }
          return (
            <Placed x={HIRANMAYI_POS.x - 140} y={HIRANMAYI_POS.y - 60} width={280} z={9}>
              <Hiranmayi />
            </Placed>
          );
        }}
      </WorldStage>

      {!endingTriggered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-white/85 backdrop-blur rounded-full px-4 py-1.5 text-sm font-semibold text-cocoa shadow-soft"
        >
          🎂 Someone is waiting for you at the cake table…
        </motion.div>
      )}

      {endingTriggered && <EndingScreen />}
    </>
  );
};
