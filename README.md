# Luma's Lantern

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Ruiii-newbie/lumas-lantern/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Ruiii-newbie/lumas-lantern/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure that plays offline in a desktop
browser from its own files — no network requests, no build step.

## The story

Tonight is the first night Luma must light the lighthouse alone: her
grandmother, the keeper, is ill. The lamp is dark, the wick is dry, the oil is
locked in the shed, and old Bram the fisherman has lost his lucky lure. Help
Bram, earn the key, oil the lamp, strike a match — and bring the light back.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). Click a place to walk there; click a person or object to use it.
Click an inventory item to hold it, then click a place to use it there.
Keys `1`–`6` pick inventory items, `Esc` puts an item away, `M` mutes.

Puzzles are solved from the story, never by trying everything on everything:
find Bram's silver lure in the tide pool, return it (Bram remembers), unlock
the shed with his brass key, oil the lamp, and light it with a match. Bram's
dialogue changes at every stage of the night.

## Layout

- `game/` — the playable game (canvas, no assets but code)
  - `index.html` — page shell
  - `src/config.js` — canvas size, items, hotspots
  - `src/state.js` — flags, satchel, dialogue, Luma's walk
  - `src/dialogue.js` — every spoken line, and Bram's memory
  - `src/puzzles.js` — story-driven puzzle logic
  - `src/audio.js` — tiny WebAudio sounds, no files
  - `src/art.js` — the painted dusk cliff, lighthouse, people
  - `src/render.js` — frame: scene, glow, dialogue bar, inventory
  - `src/input.js` — mouse, cursor feedback, keyboard
  - `src/shots.js` — screenshot presets (`?shot=1..4`)
  - `src/main.js` — bootstrap and game loop
- `screenshots/` — real renders of the game in a browser
- `main.ts` — the entrypoint: copies `game/` + `screenshots/` to `/output` and
  writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — make.fun's dossier library, copied unchanged

## License

MIT — see `LICENSE`.
