# Gobble Dash — Thanksgiving Escape

[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Janetide/turkey-escape/rank.svg)](https://make.fun/c/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Janetide/turkey-escape/reward.svg)](https://make.fun/c/turkey-run-game-01)

You are the turkey. Thanksgiving dinner is at 6 PM, the oven is already hot, and the
farmer is right behind you. Run 1500m through the farmyard, the barn and the kitchen,
jump the ovens and hay bales, duck the swinging carving knives, dash away from the
farmer, and reach the forest gate — or become dinner.

## How to play

- **↑ / W / Space** — jump (over ovens and hay bales)
- **↓ / S** — duck (under the swinging carving knives)
- **Shift / Click** — dash (pull away from the farmer)
- **Enter / Click** — start · **R / Click** — play again
- **M** — mute

Grab corn (+50) and feathers (+100). Three lives. If the farmer closes the gap to
zero, or you lose all three lives, you are caught.

## Run it

Serve `game/` with any static server (`node serve.mjs` serves it on
http://localhost:8123) and open `game/index.html` in desktop Chrome. No network
requests, no build step, no libraries — plain Canvas 2D and synthesised WebAudio
sounds, all art drawn in code.

## Files

- `game/src/config.js` — every tuning number
- `game/src/random.js` — seeded random numbers
- `game/src/world.js` — stages, obstacles, pickups, collisions
- `game/src/turkey.js` — the player: jump, duck, dash, lives
- `game/src/farmer.js` — the chaser and the gap that decides "caught"
- `game/src/render.js` — all hand-drawn Canvas art and the HUD
- `game/src/audio.js` — synthesised sounds (gobble, jump, hit, win)
- `game/src/input.js` — keyboard and mouse
- `game/src/main.js` — game loop, states, screenshot presets, autoplay test

MIT licensed. Built for the make.fun turkey-run-game-01 bounty.
