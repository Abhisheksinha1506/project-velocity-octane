# Project Velocity "Octane" Tribute

![Concept art: Japanese sports cars sweep along a sunlit Los Angeles coast road above the surf.](docs/concept-art.svg)

An arcade circuit-racing game for the browser, built as a tribute to **Project Velocity "Octane"** — the 2006 PC racing title by Project Velocity (the studio later known for Evolution's racing games). This project reverse-engineers the *spirit* of that debug beta into a self-contained HTML5 canvas racer.

> **Unofficial fan tribute.** Not affiliated with or endorsed by Project Velocity, Electronic Arts, or any rights holder. All code and art are original; vehicle names and statistics are factual data used for homage. See [Credits & Disclaimer](#credits--disclaimer).

## Overview

This repository contains a complete, playable browser racing game: a top-down circuit racer built as a fan tribute to Project Velocity "Octane" (2006). It ships 27 cars with real performance statistics, two circuits, three AI rivals, and a full race flow from car select through countdown to finish classification — all in dependency-free HTML5 canvas JavaScript.

## Project Structure

```
game/
  index.html        entry point
  js/data.js        car roster (real stats) + track definitions
  js/sim.js         race simulation: physics, AI, laps, positions
  js/render.js      canvas renderer: track, cars, HUD
  js/game.js        input handling and scene flow
  tests/smoke.js    headless Node smoke test (20 checks)
wiki/               project wiki pages
docs/               build plan, known issues, playtest notes
reports/            pipeline verification logs (repo root)
```

## Background

Project Velocity "Octane" shipped as a PC racing game in the mid-2000s, aimed at Japanese domestic-market (JDM) tuner culture — think RX-7s, Supras, NSXs, Silvias and Vipers threading tight circuits. The supplied source archive contains a **debug beta's configuration data**: over 1.1 GB of media plus the text configs that defined each car's mass, power, top speed, drivetrain, and gear ratios, plus a track list naming venues like LA Coast and London and race formats from Circuit to Drag.

Rather than emulating the original 3D engine, this tribute extracts the *data soul* of the beta — the real car roster and real handling numbers — and rebuilds the gameplay as a fast, readable top-down racer that runs anywhere a browser does.

## Features

- **27 drivable cars** with authentic stats lifted from the original `CarData.cfg` / `Handling.cfg`: mass in kg, power in bhp, top speed in mph, and drivetrain (FWD / RWD / 4WD / FR). From featherweight MX-5s to 520 bhp Vipers, the roster rewards different driving styles.
- **Two circuits** honoring the real track names — **LA Coast** (fast coastal sweepers) and **London** (tight technical streets) — each a 2-lap race against 3 AI rivals.
- **Arcade-sim physics**: power-to-weight acceleration, speed-sensitive steering, drag, and a heavy off-track slowdown that punishes cutting corners across the grass.
- **AI rivals** that follow the racing line at varying pace, so every race has a genuine fight for position.
- **Countdown starts, live position tracking, and a finish classification** screen with your race time.
- **100% dependency-free**: plain HTML5 canvas + vanilla JavaScript. No build tools, no frameworks, no assets to download.

## Getting Started

No installation is required.

```bash
# Option 1 — open directly
open game/index.html          # macOS
xdg-open game/index.html      # Linux

# Option 2 — serve locally (recommended)
cd game
python3 -m http.server 8000
# then visit http://localhost:8000
```

Any modern browser (Chrome, Firefox, Safari, Edge) works.

## How to Play

- **Title screen**: use `←`/`→` or keys `1`–`9` to pick your car, `Tab` to toggle between LA Coast and London, then press `Enter` (or click) to race.
- **Driving**: `W`/`↑` throttle, `S`/`↓` brake, `A`/`D` or `←`/`→` steer.
- **After the finish**: press `R` to race again, `Esc`/`Enter` for the title screen.

### Driving tips

- Stay on the tarmac — the grass slowdown is brutal.
- Brake *before* corners; light FR cars (MX-5, S2000, Silvia) rotate faster, while heavy RWD cars (Viper, Supra) reward carrying speed down straights.
- Watch the minimap-style position indicator and the gap to the car ahead.

## Game Content

| Track | Character | Best suited to |
|---|---|---|
| LA Coast | Fast sweepers, long straights | High-power RWD/AWD cars |
| London | Tight hairpins and technical sections | Light, nimble FR/RWD cars |

The car roster spans the JDM and American tuner scenes represented in the original configs — RX-7, Supra, NSX, Skyline, Silvia, RX-8, S2000, MX-5, Celica, Lancer Evolution, C2 Corvette, Viper, and more. Each car's acceleration and top speed derive directly from its real power-to-weight and top-speed figures.

## Roadmap / Known Issues

This is a tribute slice, not a full recreation. Known limitations:

- **2D top-down view** — the original was a 3D game; this is an interpretive remake, not a visual replica.
- **Original track geometry** — venue names are honored but layouts are invented.
- **Circuit races only** — the Sprint, Cruise, and Drag formats listed in `tracks.ini` are not implemented.
- **Simple AI** — rivals use a lookahead racing line rather than the original racing AI.
- **No audio** — engine sound is not synthesized.

See `docs/KNOWN_ISSUES.md` for the full list and `docs/BUILD_PLAN.md` for the design rationale.

## License

The game code and artwork in this repository are released under the MIT License — see `LICENSE`. Vehicle names, performance figures, and track names are factual references to the original game and remain the property of their respective rights holders; this project claims no ownership of them.

## Credits

- **Game code, art, and design**: created for this project (Game Factory pipeline).
- **Vehicle names and performance statistics**: factual data derived from Project Velocity "Octane" configuration files preserved in the supplied archive.
- **Track names** (LA Coast, London): referenced from the original game's `tracks.ini`.

## Disclaimer

This is an **unofficial, non-commercial fan tribute** created for preservation and study. It is not affiliated with, endorsed by, or connected to Project Velocity, Electronic Arts, Codemasters, or any other rights holder. "Project Velocity" and "Octane" are trademarks of their respective owners and are used here only to identify the subject of the tribute. All game code and artwork in this repository are original works.
