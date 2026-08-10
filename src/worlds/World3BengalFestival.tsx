import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorldStage } from './WorldStage';
import { WorldCompletePrompt } from '@/components/WorldCompletePrompt';
import { Placed } from '@/components/Placed';
import { Collectible } from '@/components/Collectible';
import { LanternGlow, AlponaMotif } from '@/assets/svg/Objects';
import { Sandesh, Rasgulla, MishtiDoi } from '@/assets/svg/Food';
import { Cat } from '@/characters/Critters';
import { useGame } from '@/state/GameContext';
import { WORLDS, SWEETS } from '@/utils/constants';
import type { Vector2 } from '@/types';
import { sfxCollect, sfxSuccess } from '@/utils/sound';

const WORLD_W = 1750;
const WORLD_H = 1050;
const MEMORY_TITLE = 'Sweets & Celebration';

interface SweetDef {
  id: (typeof SWEETS)[number];
  shop: Vector2;
  villager: Vector2;
  icon: React.ReactNode;
}

const SWEET_DEFS: SweetDef[] = [
  { id: 'Sandesh', shop: { x: 300, y: 260 }, villager: { x: 1400, y: 260 }, icon: <Sandesh className="w-full drop-shadow" /> },
  { id: 'Rasgulla', shop: { x: 300, y: 600 }, villager: { x: 1400, y: 600 }, icon: <Rasgulla className="w-full drop-shadow" /> },
  { id: 'Mishti Doi', shop: { x: 300, y: 900 }, villager: { x: 1400, y: 900 }, icon: <MishtiDoi className="w-full drop-shadow" /> },
];

export const World3BengalFestival: React.FC = () => {
  const { save, collectItem, isItemCollected, goToWorld } = useGame();
  const complete = save.memoriesCollected.includes('bengalFestival');
  const [carrying, setCarrying] = useState<string | null>(null);
  const deliveringRef = React.useRef<string | null>(null);

  const decor = useMemo(
    () => (
      <>
        {Array.from({ length: 8 }).map((_, i) => (
          <Placed key={i} x={120 + i * 210} y={40} width={40} className="animate-sway" style={{ animationDelay: `${i * 0.2}s` }}>
            <LanternGlow color={['#F6C453', '#F2A3B8', '#D97757'][i % 3]} />
          </Placed>
        ))}
        <Placed x={700} y={480} width={140} className="opacity-70"><AlponaMotif /></Placed>
        <Placed x={1000} y={750} width={100} className="opacity-60"><AlponaMotif /></Placed>
        <Placed x={400} y={780} width={90} className="opacity-60"><AlponaMotif /></Placed>

        <Placed x={620} y={950} width={44}><Cat /></Placed>
        <Placed x={950} y={200} width={44}><Cat flip delay={0.5} /></Placed>

        {SWEET_DEFS.map((s) => (
          <Placed key={`label-${s.id}`} x={s.shop.x - 40} y={s.shop.y - 60} width={120} className="text-center">
            <span className="text-xs font-display bg-white/80 rounded-full px-2 py-1 shadow-soft">{s.id} shop</span>
          </Placed>
        ))}
        {SWEET_DEFS.map((s) => (
          <Placed key={`villager-${s.id}`} x={s.villager.x - 22} y={s.villager.y - 20} width={44}>
            <div className="text-4xl">🧑🏾‍🤝‍🧑🏾</div>
          </Placed>
        ))}
      </>
    ),
    []
  );

  const handleShopPickup = (sweet: SweetDef) => {
    if (carrying || isItemCollected('bengalFestival', sweet.id)) return;
    sfxCollect();
    setCarrying(sweet.id);
  };

  return (
    <>
      <WorldStage
        meta={WORLDS[2]}
        worldWidth={WORLD_W}
        worldHeight={WORLD_H}
        initialPosition={{ x: 120, y: 500 }}
        active={!complete}
        musicTrack="bengal-festival"
        background={decor}
      >
        {({ position }) => (
          <>
            {SWEET_DEFS.map((sweet) => {
              const delivered = isItemCollected('bengalFestival', sweet.id);
              const dxShop = position.x - sweet.shop.x;
              const dyShop = position.y - sweet.shop.y;
              const nearShop = Math.sqrt(dxShop * dxShop + dyShop * dyShop) < 60;
              const dxV = position.x - sweet.villager.x;
              const dyV = position.y - sweet.villager.y;
              const nearVillager = Math.sqrt(dxV * dxV + dyV * dyV) < 70;

              if (nearVillager && carrying === sweet.id && !delivered && deliveringRef.current !== sweet.id) {
                deliveringRef.current = sweet.id;
                setTimeout(() => {
                  sfxSuccess();
                  collectItem('bengalFestival', sweet.id, SWEET_DEFS.length);
                  setCarrying(null);
                  deliveringRef.current = null;
                }, 0);
              }

              return (
                <React.Fragment key={sweet.id}>
                  {!delivered && (
                    <Placed x={sweet.shop.x - 25} y={sweet.shop.y - 25} width={50} z={10}>
                      <motion.button
                        onClick={() => handleShopPickup(sweet)}
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ repeat: Infinity, duration: 1.4 }}
                        className="w-full"
                        disabled={!!carrying}
                        aria-label={`Pick up ${sweet.id}`}
                      >
                        {sweet.icon}
                      </motion.button>
                    </Placed>
                  )}
                  {delivered && (
                    <Placed x={sweet.villager.x - 25} y={sweet.villager.y - 90} width={50} z={10}>
                      <div className="text-2xl text-center animate-floaty">💖</div>
                    </Placed>
                  )}
                </React.Fragment>
              );
            })}
          </>
        )}
      </WorldStage>

      <AnimatePresence>
        {carrying && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-30 bg-white/90 backdrop-blur rounded-full px-4 py-1.5 text-sm font-semibold text-cocoa shadow-soft"
          >
            🎁 Carrying {carrying} — find the villager waiting for it!
          </motion.div>
        )}
      </AnimatePresence>

      <WorldCompletePrompt
        visible={complete}
        memoryName={MEMORY_TITLE}
        nextLabel="Drift to the Clouds"
        onContinue={() => goToWorld(3)}
      />
    </>
  );
};
