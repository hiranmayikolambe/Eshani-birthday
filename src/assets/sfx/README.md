# sfx/

All gameplay sound effects (footsteps, item pickups, puzzle success/fail,
UI clicks, the ending celebration chime) are generated on the fly with the
Web Audio API in `src/utils/sound.ts` — no files needed here at all.

This folder exists for you if you'd rather use **recorded** sound effects
instead of the synthesized ones. To use a real audio file for, say, the
collect sound:

1. Drop a short `.mp3` or `.wav` file in this folder, e.g. `collect.mp3`.
2. In `src/utils/sound.ts`, replace the body of `sfxCollect()` with:
   ```ts
   export function sfxCollect() {
     const audio = new Audio('/src/assets/sfx/collect.mp3');
     audio.volume = getSfxVolume();
     audio.play().catch(() => {});
   }
   ```
3. Repeat for any other sfx function you'd like to swap.

Keep clips short (under 1 second) so they feel snappy.
