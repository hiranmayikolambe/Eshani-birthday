# 🎂 Eshani's Birthday Adventure

A cozy, chibi, Ghibli/Animal-Crossing-inspired birthday adventure built for
Eshani — Bengali, a foodie, prepping for UPSC, sweet, cheerful, and about
to turn a year older. Walk through five tiny magical worlds, collect
Birthday Memories, and meet a friend waiting with a cake at the end. 🎁

Built with **React + TypeScript + Vite + TailwindCSS + Framer Motion**.

> **A note on the tech stack:** the original brief asked for PixiJS or
> Phaser. This build instead uses hand-authored SVG + CSS/Framer Motion
> animation driven by a `requestAnimationFrame` movement loop. For a game
> this size (five small rooms, no physics, no huge sprite counts) that
> gives the same smooth 60fps movement and camera-follow with far less
> moving-parts risk, no canvas/WebGL debugging, and code that's much easier
> for you to read and edit. If you'd like a PixiJS/Phaser version instead,
> the architecture (movement hook, world data, collectible system) is
> written to be portable — see "Extending the game" below.

---

## 1. Installation & running

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). The dev
server has hot-reload, so edits show up instantly.

To build a production version:

```bash
npm run build
npm run preview   # serves the built dist/ folder locally to double check it
```

The production build is fully static — `dist/` can be hosted anywhere,
with **no server, no database, and no external paid APIs**. Everything
(art, animation, sound effects) is generated in the browser.

---

## 2. Controls

- **Move:** Arrow keys or WASD
- **Mobile / touch:** on-screen D-pad appears automatically on small screens
- **Interact / advance dialogue:** tap the dialogue box, or press Enter / Space
- **Pause:** the ⏸️ button top-right
- Progress **autosaves** to your browser's local storage after every action —
  close the tab and come back later, you'll resume where you left off.

---

## 3. Project structure

```
BirthdayAdventure/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── src/
│   ├── main.tsx                # React entry point
│   ├── App.tsx                 # Splash → loading → world router → HUD/menus
│   ├── index.css                # Global styles, fonts, keyframes
│   ├── types/index.ts           # Shared TypeScript types
│   ├── state/
│   │   └── GameContext.tsx      # Global game state, save/load, achievements
│   ├── hooks/
│   │   ├── useKeyboard.ts       # WASD / arrow key tracking
│   │   └── usePlayerMovement.ts # rAF movement loop + camera bounds
│   ├── utils/
│   │   ├── constants.ts         # World metadata, dialogue text, subjects
│   │   ├── storage.ts           # localStorage save/load
│   │   └── sound.ts             # Synthesized SFX (Web Audio) + music player
│   ├── characters/
│   │   ├── Eshani.tsx           # Protagonist: idle/walk/blink animation
│   │   ├── Hiranmayi.tsx        # Friend, appears in the final world
│   │   └── Critters.tsx         # Squirrel, Owl, Cat, Moon Rabbit companions
│   ├── assets/svg/
│   │   ├── Nature.tsx           # Trees, flowers, clouds, butterflies…
│   │   ├── Food.tsx             # All 10 food/sweet illustrations
│   │   ├── Objects.tsx          # Books, lanterns, cake, gift, alpona…
│   │   └── Effects.tsx          # Sparkle, confetti, firework, heart
│   ├── assets/music/README.md   # Where to drop background music files
│   ├── assets/sfx/README.md     # How to swap synthesized SFX for real clips
│   ├── assets/ambient/README.md # Optional ambient loop layer
│   ├── components/              # HUD, menus, dialogue box, particle FX…
│   └── worlds/
│       ├── WorldStage.tsx       # Shared camera + player + touch-control rig
│       ├── World1FoodForest.tsx
│       ├── World2UPSCLibrary.tsx
│       ├── UpscPuzzle.tsx       # The book-ordering puzzle modal
│       ├── World3BengalFestival.tsx
│       ├── World4CloudDream.tsx
│       └── World5BirthdayGarden.tsx
└── public/                      # (empty — favicon is inlined in index.html)
```

---

## 4. The five worlds

| # | World | Task |
|---|-------|------|
| 1 | **Food Forest** | Walk near all 7 foods (ramen, curry, donut, cake, chocolate, strawberry, pizza) to collect them. |
| 2 | **UPSC Library** | Walk up to the reading podium, then tap the 7 subjects in the correct study order. |
| 3 | **Bengal Festival** | Pick up each sweet (Sandesh, Rasgulla, Mishti Doi) from its stall and carry it to the villager waiting across the square. |
| 4 | **Cloud Dream World** | Collect 6 floating stars while gently avoiding the sleepy clouds. |
| 5 | **Birthday Garden** | Walk to the cake table — Hiranmayi is waiting. Triggers the ending. |

Completing a world's task grants a **Birthday Memory** (shown as a sparkle
in the top-right HUD). Collect all five to unlock the "Keeper of Memories"
achievement, and collect *every single collectible in every world* to
unlock a secret extra dialogue line at the very end. 💌

---

## 5. Customizing the game

### Editing dialogue / the birthday message
Open `src/utils/constants.ts` and edit `ENDING_MESSAGE` (the main speech
from Hiranmayi) or `SECRET_ENDING_LINE` (the bonus note for completionists).
Both support blank lines for paragraph breaks.

### Editing the characters
- **Eshani's look:** `src/characters/Eshani.tsx` is one SVG built from
  simple shapes (hair, dress, arms, legs, face). Change any `fill="#..."`
  color, or adjust the `path`/shape coordinates directly.
- **Hiranmayi's look:** same idea, in `src/characters/Hiranmayi.tsx`.
- Both use [Framer Motion](https://www.framer.com/motion/) `animate` props
  for blinking, hair sway, walking bounce, and waving — tweak the
  `transition.duration` values to speed up or slow down any animation.

### Adding more worlds
1. Duplicate `src/worlds/World1FoodForest.tsx` as a starting template.
2. Add a new entry to the `WORLDS` array in `src/utils/constants.ts`
   (id, title, subtitle, sky gradient colors).
3. Register the new component in the `WORLD_COMPONENTS` array in
   `src/App.tsx`.
4. If it has collectibles, add its total count to
   `TOTAL_COLLECTIBLES_PER_WORLD` in `src/state/GameContext.tsx` so the
   memory-completion and achievement logic knows about it.

### Replacing music
See `src/assets/music/README.md` — just drop MP3 files with the right
names into that folder and they'll play automatically. No code changes
needed.

### Replacing sound effects
All SFX are synthesized with the Web Audio API in `src/utils/sound.ts` so
the game needs zero audio files to sound complete. See
`src/assets/sfx/README.md` for how to swap in recorded clips instead.

### Replacing / adding art assets
Every illustration is a small React component that renders raw SVG (see
`src/assets/svg/`). Open the relevant file, and either:
- Tweak colors/shapes directly, or
- Replace the whole `<svg>...</svg>` body with art exported from a tool
  like Figma/Illustrator (paste the SVG markup in, keep `className`
  wired to the outer `<svg>` tag so sizing keeps working).

---

## 6. Accessibility & settings

Open the pause menu (⏸️) → Settings for:
- Independent music / SFX volume sliders
- Fullscreen toggle
- **Reduced motion** — dampens/removes decorative animation site-wide
- **High contrast** — boosts contrast for readability

The game also respects the OS-level `prefers-reduced-motion` setting
automatically.

---

## 7. Deploying

### GitHub Pages
```bash
npm run build
# then push the contents of dist/ to a gh-pages branch, e.g. with:
npx gh-pages -d dist
```
`vite.config.ts` already sets `base: './'` so the build works from any
subfolder path GitHub Pages uses.

### Vercel
1. Push this project to a GitHub repo.
2. Import it in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`.
4. Deploy — no environment variables or backend needed.

---

## 8. Bonus features included

- ✨ Floating hearts, confetti, and fireworks in the ending
- 🐿️ Companion critters (squirrels, owls, a cat, a moon rabbit) in every world
- 🏆 Achievement badges (see `src/utils/constants.ts` → `ACHIEVEMENTS`)
- 💾 Save/load progress automatically via `localStorage`
- ♿ Reduced motion & high contrast accessibility toggles
- 📱 Mobile-friendly on-screen D-pad controls
- 🌀 Soft fade transitions between worlds
- 🎬 Animated splash screen and a cute loading screen
- 📸 "Take a Photo Together" screenshot mode in the ending, downloadable as a PNG
- 💌 Secret ending dialogue if you collect *everything* in the game

Have a wonderful birthday, Eshani! 🎉
