# Double Take — Spot the Difference

▶ **Play online:** https://lordsutan.github.io/double-take-spot-the-difference/

A complete, original spot-the-difference game that runs fully offline in the desktop browser. Every scene is drawn procedurally with Canvas code — no image assets, no fonts, no network requests.

![Sunny Park gameplay](screenshots/1-cover.jpg)

## Levels

1. **Sunny Park** — 7 differences, 3:00, 3 hints
2. **Seaside** — 9 differences, 3:30, 3 hints
3. **Night Fair** — 10 differences, 4:00, 2 hints

## Features

- Two near-identical panels side by side; click either panel to mark a difference
- Green ring markers with check badges on both panels, pop animation
- Big "differences left" counter, progress bar and dots
- Timer with urgency pulse, score with combo multiplier (x1-x5)
- Limited hints (pulsing ring), wrong-click penalty (-5s, -25 pts)
- Pause, synthesized WebAudio sound effects with mute
- Win overlay with 1-3 stars, time bonus and confetti; lose overlay
- Full keyboard play: arrow keys move the ring, Enter marks, H hint, R restart, P pause, 1-3 switch level

## Run it

Open the root `index.html` in any modern desktop browser — that's it. It is a single self-contained file (CSS+JS inlined), so it works straight from disk (`file://`), no build step, no server needed. The modular source lives in `game/`; that version uses ES modules, so serve it over HTTP (e.g. `npx serve game`) instead of opening it from disk.

Optional screenshot poses: `index.html?shot=cover|play|fair|win` freezes a mid-game state.

## Structure

- `game/index.html`, `game/style.css` — page and layout
- `game/src/scenes.js` — the three procedural scenes and their differences
- `game/src/paint.js` — canvas drawing helpers
- `game/src/game.js` — game state, scoring, timer, hints
- `game/src/main.js` — input (mouse + keyboard), rendering loop, overlays
- `game/src/audio.js` — synthesized sound effects
- `game/src/rng.js` — seeded random for deterministic scenes
- `screenshots/` — gameplay screenshots

## License

MIT — see [LICENSE](LICENSE).
