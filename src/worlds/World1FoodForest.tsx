import React, { useMemo } from 'react';
import { WorldStage } from './WorldStage';
import { Collectible } from '@/components/Collectible';
import { WorldCompletePrompt } from '@/components/WorldCompletePrompt';
import { Placed } from '@/components/Placed';
import { TreeRound, TreeTall, Bush, FlowerPatch, Butterfly, GrassTuft } from '@/assets/svg/Nature';
import { RamenBowl, CurryBowl, Donut, CakeSlice, ChocolateBar, Strawberry, PizzaSlice } from '@/assets/svg/Food';
import { Squirrel } from '@/characters/Critters';
import { useGame } from '@/state/GameContext';
import { WORLDS } from '@/utils/constants';

const WORLD_W = 1900;
const WORLD_H = 1150;
const MEMORY_TITLE = 'A Feast of Favorites';

const FOOD_ITEMS = [
  { id: 'ramen', pos: { x: 260, y: 300 }, icon: <RamenBowl className="w-full drop-shadow" /> },
  { id: 'curry', pos: { x: 620, y: 180 }, icon: <CurryBowl className="w-full drop-shadow" /> },
  { id: 'donut', pos: { x: 980, y: 340 }, icon: <Donut className="w-full drop-shadow" /> },
  { id: 'cake', pos: { x: 1350, y: 220 }, icon: <CakeSlice className="w-full drop-shadow" /> },
  { id: 'chocolate', pos: { x: 1620, y: 480 }, icon: <ChocolateBar className="w-full drop-shadow" /> },
  { id: 'strawberry', pos: { x: 1200, y: 700 }, icon: <Strawberry className="w-full drop-shadow" /> },
  { id: 'pizza', pos: { x: 480, y: 820 }, icon: <PizzaSlice className="w-full drop-shadow" /> },
];

export const World1FoodForest: React.FC = () => {
  const { save, collectItem, isItemCollected, goToWorld } = useGame();
  const collectedCount = save.worldCollectibles.foodForest?.length ?? 0;
  const complete = save.memoriesCollected.includes('foodForest');

  const decor = useMemo(
    () => (
      <>
        <Placed x={100} y={120} width={112}><TreeRound /></Placed>
        <Placed x={420} y={60} width={96}><TreeTall /></Placed>
        <Placed x={760} y={100} width={128}><TreeRound /></Placed>
        <Placed x={1080} y={140} width={96}><TreeTall /></Placed>
        <Placed x={1450} y={90} width={112}><TreeRound /></Placed>
        <Placed x={1720} y={160} width={112}><TreeTall /></Placed>
        <Placed x={200} y={700} width={96}><TreeRound /></Placed>
        <Placed x={900} y={900} width={96}><TreeTall /></Placed>
        <Placed x={1550} y={850} width={112}><TreeRound /></Placed>

        <Placed x={340} y={380} width={80}><Bush /></Placed>
        <Placed x={860} y={520} width={80}><Bush /></Placed>
        <Placed x={1400} y={640} width={80}><Bush /></Placed>
        <Placed x={600} y={950} width={80}><Bush /></Placed>

        <Placed x={160} y={500} width={64}><FlowerPatch /></Placed>
        <Placed x={700} y={320} width={64}><FlowerPatch hue="#F6C453" /></Placed>
        <Placed x={1050} y={600} width={64}><FlowerPatch /></Placed>
        <Placed x={1500} y={400} width={64}><FlowerPatch hue="#9FD3F5" /></Placed>

        {Array.from({ length: 10 }).map((_, i) => (
          <Placed key={i} x={(i * 190 + 40) % WORLD_W} y={950 + (i % 3) * 30} width={32} className="opacity-80">
            <GrassTuft />
          </Placed>
        ))}

        <Placed x={500} y={250} width={46}><Squirrel /></Placed>
        <Placed x={1150} y={500} width={46}><Squirrel flip delay={0.4} /></Placed>
        <Placed x={1600} y={750} width={46}><Squirrel delay={0.8} /></Placed>

        <Placed x={750} y={460} width={32}><Butterfly /></Placed>
        <Placed x={1300} y={350} width={32}><Butterfly color="#F6C453" /></Placed>
      </>
    ),
    []
  );

  return (
    <>
      <WorldStage
        meta={WORLDS[0]}
        worldWidth={WORLD_W}
        worldHeight={WORLD_H}
        initialPosition={{ x: 120, y: 950 }}
        active={!complete}
        musicTrack="food-forest"
        background={decor}
      >
        {({ position }) =>
          FOOD_ITEMS.map((item) => (
            <Collectible
              key={item.id}
              id={item.id}
              position={item.pos}
              playerPosition={position}
              collected={isItemCollected('foodForest', item.id)}
              onCollect={(id) => collectItem('foodForest', id, FOOD_ITEMS.length)}
              icon={item.icon}
            />
          ))
        }
      </WorldStage>

      {!complete && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-white/85 backdrop-blur rounded-full px-4 py-1.5 text-sm font-semibold text-cocoa shadow-soft">
          🍽️ {collectedCount}/{FOOD_ITEMS.length} treats found
        </div>
      )}

      <WorldCompletePrompt
        visible={complete}
        memoryName={MEMORY_TITLE}
        nextLabel="Head to the Library"
        onContinue={() => goToWorld(1)}
      />
    </>
  );
};
