import React, { Suspense, useEffect, useState } from 'react';
import { GameProvider, useGame } from '@/state/GameContext';
import { SplashScreen } from '@/components/SplashScreen';
import { LoadingScreen } from '@/components/LoadingScreen';
import { HUD } from '@/components/HUD';
import { PauseMenu } from '@/components/PauseMenu';
import { SettingsMenu } from '@/components/SettingsMenu';
import { AchievementToast } from '@/components/AchievementToast';
import { TransitionFade } from '@/components/TransitionFade';
import { World1FoodForest } from '@/worlds/World1FoodForest';
import { World2UPSCLibrary } from '@/worlds/World2UPSCLibrary';
import { World3BengalFestival } from '@/worlds/World3BengalFestival';
import { World4CloudDream } from '@/worlds/World4CloudDream';
import { World5BirthdayGarden } from '@/worlds/World5BirthdayGarden';

const WORLD_COMPONENTS = [
  World1FoodForest,
  World2UPSCLibrary,
  World3BengalFestival,
  World4CloudDream,
  World5BirthdayGarden,
];

const GameShell: React.FC = () => {
  const { save } = useGame();
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (save.settings.reducedMotion) {
      document.body.classList.add('reduced-motion');
    } else {
      document.body.classList.remove('reduced-motion');
    }
    if (save.settings.highContrast) {
      document.body.classList.add('contrast-125');
    } else {
      document.body.classList.remove('contrast-125');
    }
  }, [save.settings.reducedMotion, save.settings.highContrast]);

  const handleStart = (fresh: boolean) => {
    setLoading(true);
    setTimeout(
      () => {
        setLoading(false);
        setStarted(true);
        if (fresh) {
          // A brand new game already starts at world 0 by default via
          // GameProvider's initial state / createEmptySave.
        }
      },
      900
    );
  };

  if (!started) {
    if (loading) return <LoadingScreen />;
    return <SplashScreen hasSave={save.memoriesCollected.length > 0} onStart={handleStart} />;
  }

  const CurrentWorld = WORLD_COMPONENTS[save.currentWorldIndex] ?? World1FoodForest;

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden font-body">
      <TransitionFade transitionKey={save.currentWorldIndex}>
        <CurrentWorld />
      </TransitionFade>
      <HUD />
      <PauseMenu />
      <SettingsMenu />
      <AchievementToast />
    </div>
  );
};

const App: React.FC = () => (
  <GameProvider>
    <Suspense fallback={<LoadingScreen />}>
      <GameShell />
    </Suspense>
  </GameProvider>
);

export default App;
