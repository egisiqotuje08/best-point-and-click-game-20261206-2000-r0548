# The Last Lighthouse Cat

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000-r0548/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000-r0548/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point-and-click adventure in the browser. You are **Nori**, the lighthouse cat.
At dusk the great lamp dies, Keeper Bram's knees will not climb, a gull has stolen the brass
key, and a ship is coming toward the rocks. Relight the lighthouse before full dark.

## How to play

- **Click** the ground to walk; **click a glowing hotspot** to talk, take, open or look.
- The paw cursor always names what will answer back ("Talk to Bram", "Give Fish to Gull").
- **Click an inventory item**, then click a hotspot to use it.
- Keyboard: arrow keys walk, Space/Enter advances dialogue.

## The story puzzles

1. Talk to Bram — the gull stole the key, and it loves something silver.
2. Look in the dock bucket, take the silver fish, and trade it to the gull for the brass key.
3. Take the oil can; unlock the lamp room.
4. Fill the lamp with oil, polish the salt-fogged lens with your rag, find the matches.
5. Light the lamp. Bram remembers everything you did — and says so.
6. Optional: read Bram's logbook in the lamp room. Its last entry hides a lucky button in the drawer — and Bram reacts to it in the ending.

## Run it

Static files, no build step, no network requests:

```
node serve.ts   # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

## Structure

- `game/js/main.js` — game loop, click-to-walk (double-click runs), verb cursor, screenshot modes
- `game/js/scene.js` — scene coordinator: picks the active scene painter
- `game/js/scene-harbor.js` — paints the harbor at dusk and its dock props
- `game/js/scene-lamp.js` — paints the lamp room: lens, telescope, drawer, logbook
- `game/js/scene-end.js` — paints the ending: lit beam, ship safe past the rocks
- `game/js/characters.js` — character painters: Nori, Keeper Bram, the gull
- `game/js/paint-kit.js` — shared paint helpers: sky, sea, lighthouse, shadows
- `game/js/dialogue.js` — dialogue box, 120 char/s typewriter
- `game/js/inventory.js` — inventory strip and item icons
- `game/js/npc-memory.js` — Bram's memory (`bramRemembers`), logbook entries, ending recap
- `game/js/puzzles.js` — named story puzzles (`feedGullForKey`, `lightTheLamp`, …) and hotspots
- `game/js/audio.js` — generated WebAudio sounds

Built for make.fun's best point and click game bounty. MIT licensed.
