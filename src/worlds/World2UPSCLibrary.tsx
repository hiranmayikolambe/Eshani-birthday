import React, { useMemo, useState } from 'react';
import { WorldStage } from './WorldStage';
import { UpscPuzzle } from './UpscPuzzle';
import { WorldCompletePrompt } from '@/components/WorldCompletePrompt';
import { Placed } from '@/components/Placed';
import { FloatingBook, DeskLamp } from '@/assets/svg/Objects';
import { Owl } from '@/characters/Critters';
import { useGame } from '@/state/GameContext';
import { WORLDS } from '@/utils/constants';
import type { Vector2 } from '@/types';

const WORLD_W = 1700;
const WORLD_H = 1050;
const MEMORY_TITLE = 'Focused & Fearless';
const PODIUM: Vector2 = { x: 850, y: 520 };

export const World2UPSCLibrary: React.FC = () => {
  const { save, solvePuzzle, goToWorld } = useGame();
  const complete = save.worldPuzzleSolved.upscLibrary;
  const [puzzleOpen, setPuzzleOpen] = useState(false);

  const decor = useMemo(
    () => (
      <>
        {[
          { x: 200, y: 150 }, { x: 500, y: 90 }, { x: 900, y: 140 }, { x: 1250, y: 90 },
          { x: 1500, y: 220 }, { x: 320, y: 420 }, { x: 1100, y: 380 }, { x: 1450, y: 560 },
          { x: 150, y: 700 }, { x: 700, y: 780 }, { x: 1300, y: 780 },
        ].map((p, i) => (
          <Placed key={i} x={p.x} y={p.y} width={64} className="animate-floaty" style={{ animationDelay: `${(i % 5) * 0.3}s` }}>
            <FloatingBook color={['#D9C6F2', '#F2A3B8', '#9FD3F5', '#F6C453'][i % 4]} />
          </Placed>
        ))}

        <Placed x={100} y={900} width={70}><DeskLamp /></Placed>
        <Placed x={1550} y={900} width={70}><DeskLamp /></Placed>
        <Placed x={820} y={900} width={70}><DeskLamp /></Placed>

        <Placed x={260} y={300} width={48}><Owl delay={0.2} /></Placed>
        <Placed x={1200} y={260} width={48}><Owl delay={0.6} /></Placed>
        <Placed x={1500} y={650} width={48}><Owl delay={1} /></Placed>

        {/* reading podium marker */}
        <Placed x={PODIUM.x - 70} y={PODIUM.y - 20} width={140} z={2}>
          <div className="rounded-3xl border-4 border-dashed border-lavender/70 bg-white/40 h-24 flex items-center justify-center text-3xl">
            📖
          </div>
        </Placed>
      </>
    ),
    []
  );

  return (
    <>
      <WorldStage
        meta={WORLDS[1]}
        worldWidth={WORLD_W}
        worldHeight={WORLD_H}
        initialPosition={{ x: 120, y: 950 }}
        active={!complete && !puzzleOpen}
        musicTrack="upsc-library"
        background={decor}
      >
        {({ position }) => {
          const dx = position.x - PODIUM.x;
          const dy = position.y - PODIUM.y;
          const near = Math.sqrt(dx * dx + dy * dy) < 90;
          if (near && !complete && !puzzleOpen) {
            // opening handled via effect-less trigger below through button prompt
          }
          return near && !complete ? (
            <Placed x={PODIUM.x - 90} y={PODIUM.y - 110} width={180} z={5}>
              <button
                className="btn-cute bg-lavender text-cocoa w-full animate-floaty"
                onClick={() => setPuzzleOpen(true)}
              >
                📚 Arrange the books
              </button>
            </Placed>
          ) : null;
        }}
      </WorldStage>

      {puzzleOpen && (
        <UpscPuzzle
          onSolved={() => {
            solvePuzzle('upscLibrary');
            setPuzzleOpen(false);
          }}
          onClose={() => setPuzzleOpen(false)}
        />
      )}

      <WorldCompletePrompt
        visible={!!complete}
        memoryName={MEMORY_TITLE}
        nextLabel="Off to the Festival"
        onContinue={() => goToWorld(2)}
      />
    </>
  );
};
