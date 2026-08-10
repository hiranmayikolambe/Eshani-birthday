# ambient/

Optional home for looping ambient background layers you'd like to mix
underneath the main music tracks — e.g. soft forest birds for the Food
Forest, page-turning/library hush for the UPSC Library, distant festival
chatter for Bengal Festival, or a gentle night breeze for the Cloud Dream
World.

Nothing in the game references this folder automatically. To wire one up:

```ts
// e.g. inside src/worlds/World1FoodForest.tsx, alongside playMusic()
const ambient = new Audio('/src/assets/ambient/forest-birds.mp3');
ambient.loop = true;
ambient.volume = 0.25;
ambient.play().catch(() => {});
```

Remember to pause/stop it when the player leaves the world, the same way
`stopMusic()` is used for the main track.
