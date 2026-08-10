/**
 * Lightweight sound engine.
 *
 * SFX are synthesized on the fly with the Web Audio API so the game has
 * charming little chimes and pops out of the box with zero audio files
 * and zero external requests — everything works fully offline.
 *
 * Background music instead expects real files dropped into
 * src/assets/music/ (see that folder's README). If a file isn't present,
 * playback simply fails silently and the game continues without music.
 */

let ctx: AudioContext | null = null;
let sfxVolume = 0.6;
let musicVolume = 0.5;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

export function setSfxVolume(v: number) {
  sfxVolume = v;
}
export function setMusicVolume(v: number) {
  musicVolume = v;
  if (currentMusic) currentMusic.volume = musicVolume;
}
export function getMusicVolume() {
  return musicVolume;
}
export function getSfxVolume() {
  return sfxVolume;
}

interface ChimeOptions {
  frequencies: number[];
  duration?: number;
  type?: OscillatorType;
  gain?: number;
}

function playChime({ frequencies, duration = 0.18, type = 'sine', gain = 0.18 }: ChimeOptions) {
  const audioCtx = getCtx();
  if (!audioCtx || sfxVolume <= 0) return;
  // Resume in case the browser suspended it before first user gesture.
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

  frequencies.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const start = audioCtx.currentTime + i * (duration * 0.55);
    gainNode.gain.setValueAtTime(0, start);
    gainNode.gain.linearRampToValueAtTime(gain * sfxVolume, start + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gainNode).connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  });
}

/** A soft two-note pickup sound for collectibles. */
export function sfxCollect() {
  playChime({ frequencies: [660, 990], duration: 0.16, gain: 0.16 });
}

/** A bright ascending arpeggio for solving a puzzle / winning a memory. */
export function sfxSuccess() {
  playChime({ frequencies: [523.25, 659.25, 783.99, 1046.5], duration: 0.14, gain: 0.15 });
}

/** A gentle "boop" for wrong answers — never harsh, always kind. */
export function sfxOops() {
  playChime({ frequencies: [300, 250], duration: 0.16, type: 'triangle', gain: 0.14 });
}

/** UI click / button tap. */
export function sfxClick() {
  playChime({ frequencies: [440], duration: 0.07, type: 'square', gain: 0.08 });
}

/** Footstep-ish soft tick, used sparingly (throttled by caller). */
export function sfxStep() {
  playChime({ frequencies: [180], duration: 0.05, type: 'sine', gain: 0.05 });
}

/** World transition whoosh (rising sweep approximated with a short chord). */
export function sfxTransition() {
  playChime({ frequencies: [392, 523.25, 659.25], duration: 0.3, gain: 0.12 });
}

/** Big warm chord for the ending. */
export function sfxCelebrate() {
  playChime({ frequencies: [523.25, 659.25, 783.99, 1046.5, 1318.5], duration: 0.5, gain: 0.14 });
}

let currentMusic: HTMLAudioElement | null = null;

/**
 * Attempts to play a background track for a given world. Expects a file at
 * /src/assets/music/<trackName>.mp3 (see src/assets/music/README.md).
 * Silently no-ops if the file is missing so the game never breaks.
 */
export function playMusic(trackName: string) {
  try {
    if (currentMusic) {
      currentMusic.pause();
      currentMusic = null;
    }
    const audio = new Audio(`/src/assets/music/${trackName}.mp3`);
    audio.loop = true;
    audio.volume = musicVolume;
    audio.play().catch(() => {
      /* file not present yet — silent by design */
    });
    currentMusic = audio;
  } catch {
    /* noop */
  }
}

export function stopMusic() {
  if (currentMusic) {
    currentMusic.pause();
    currentMusic = null;
  }
}
