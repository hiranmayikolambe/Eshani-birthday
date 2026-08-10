import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/state/GameContext';
import { sfxClick } from '@/utils/sound';

function toggleFullscreen(next: boolean) {
  if (next) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

export const SettingsMenu: React.FC = () => {
  const { showSettings, setShowSettings, save, updateSettings } = useGame();
  const { settings } = save;

  return (
    <AnimatePresence>
      {showSettings && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            className="w-[min(92vw,400px)] rounded-3xl bg-cream p-6 shadow-soft"
          >
            <h2 className="font-display text-2xl text-cocoa mb-4 text-center">Settings ⚙️</h2>

            <label className="block mb-4">
              <span className="text-sm font-semibold text-cocoa">🎵 Music Volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.musicVolume}
                onChange={(e) => updateSettings({ musicVolume: parseFloat(e.target.value) })}
                className="w-full accent-blushDark mt-1"
              />
            </label>

            <label className="block mb-4">
              <span className="text-sm font-semibold text-cocoa">🔔 Sound Effects</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.sfxVolume}
                onChange={(e) => updateSettings({ sfxVolume: parseFloat(e.target.value) })}
                className="w-full accent-blushDark mt-1"
              />
            </label>

            <label className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-cocoa">🖥️ Fullscreen</span>
              <input
                type="checkbox"
                checked={settings.fullscreen}
                onChange={(e) => {
                  updateSettings({ fullscreen: e.target.checked });
                  toggleFullscreen(e.target.checked);
                }}
                className="w-5 h-5 accent-blushDark"
              />
            </label>

            <label className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-cocoa">🌿 Reduced Motion</span>
              <input
                type="checkbox"
                checked={settings.reducedMotion}
                onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
                className="w-5 h-5 accent-blushDark"
              />
            </label>

            <label className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-cocoa">🌗 High Contrast</span>
              <input
                type="checkbox"
                checked={settings.highContrast}
                onChange={(e) => updateSettings({ highContrast: e.target.checked })}
                className="w-5 h-5 accent-blushDark"
              />
            </label>

            <button
              className="btn-cute bg-leaf text-cocoa w-full"
              onClick={() => {
                sfxClick();
                setShowSettings(false);
              }}
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
