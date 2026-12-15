# spot-the-difference-twin-lanterns

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zhou-bit0724/spot-the-difference-twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zhou-bit0724/spot-the-difference-twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — a cozy spot-the-difference hunt. Five storybook scenes (a lantern-lit
night market, a cat's sunny windowsill, a forest tea party, a harbor at dusk, and a
wizard's desk) are each painted twice in code, with charming differences hidden in the
twin picture: a lantern that changed colour, a missing sweet jar, an owl that woke up,
a lighthouse lamp that went out, a potion that turned purple. 45 differences in all,
rising from 7 per scene to 11, each scene busier and subtler than the last.

## How to play

- Compare the **Original** and **The Twin** side by side. Your cursor casts a mirrored
  ring on the other panel, so you can line the two pictures up point by point.
- **Click either picture** where they differ. A golden ring stamps both panels, sparkles
  burst, and a chime climbs a pentatonic ladder as you chain finds into a combo.
- Wrong clicks cost **5 seconds** and break your combo, so trust your eyes.
- Stuck? The **Hint** button (3 per scene, −40 points) sends a lantern spirit to circle
  the neighbourhood of a hiding difference — close, but never exact.
- Beat the timer for a time bonus and up to **3 stars** per scene; run out of time and
  you can peek at where the remaining differences were hiding, then retry.
- Keys: `H` hint, `P` pause, `R` restart, `M` sound, `1`–`5` pick a scene.

Every pixel is drawn with canvas code and every sound is synthesized with WebAudio —
no images, fonts, libraries or network requests. The game runs offline from plain
static files.

## Run it

```sh
# play it: serve the game folder with any static server, e.g.
python3 -m http.server 8080 --directory game
# then open http://localhost:8080

# hand it in (Node 22): copies game/ + screenshots/ and writes dossier.json
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page and storybook chrome
- `game/src/main.js` — game state, input, HUD, screens, render loop
- `game/src/scenes.js` — the five levels and their hidden differences
- `game/src/scene-*.js` — one code-painted scene per file
- `game/src/paint.js` — shared painting primitives (lanterns, cats, glow…)
- `game/src/effects.js` — find rings, sparkle bursts, hint pulses
- `game/src/audio.js` — WebAudio chimes and music-box loop
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — make.fun's dossier library

---

<sub>Entered on [make.fun](https://make.fun/?ref=hcgjx3ht&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
