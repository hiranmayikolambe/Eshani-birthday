# music/

This folder is where you drop **background music tracks** for the game.

The game already works perfectly without any files here — footsteps, pickups,
puzzle success/fail sounds, and the ending chime are all synthesized live
with the Web Audio API (see `src/utils/sound.ts`), so there is nothing to
download and nothing that can go stale or break offline.

Background music is optional polish. If a track is missing, `playMusic()`
fails silently and the game just plays without music for that scene.

## Expected filenames

Drop **MP3** files with these exact names to have them play automatically
in each world:

| World              | Expected file                  |
|---------------------|---------------------------------|
| Food Forest          | `food-forest.mp3`              |
| UPSC Library          | `upsc-library.mp3`             |
| Bengal Festival       | `bengal-festival.mp3`          |
| Cloud Dream World     | `cloud-dream.mp3`              |
| Birthday Garden       | `birthday-garden.mp3`          |

## Where to find royalty-free music

Good sources for royalty-free / Creative-Commons background music:
- https://freesound.org
- https://pixabay.com/music/
- https://incompetech.com (Kevin MacLeod, CC-BY)
- https://opengameart.org

Pick something soft and cheerful for worlds 1–3, more emotional/ambient for
World 4, and warm/triumphant for World 5's ending. Keep files under a few
MB each so the game loads quickly.

## Changing the track name a world uses

Each world component passes a `musicTrack` prop to `<WorldStage>`, e.g. in
`src/worlds/World1FoodForest.tsx`:

```tsx
<WorldStage musicTrack="food-forest" ... />
```

Change the string to match whatever filename (without `.mp3`) you've placed
in this folder.
