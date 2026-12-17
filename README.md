# Cluck & Launch — Bird Brain Edition

A distance-launch mobile web game: fire Buttercup the chicken out of the Eggspress
slingshot, flap and glide over the farm, bounce off springs, hay and cows, and try not to
smack into trees and silos. Spend the coins you earn on silly upgrades and beat missions.

Inspired by the "launch a dumb bird as far as you can" genre (kick, fly, crash, upgrade,
repeat), built on top of the original Cluck & Launch Golden Farm build.

## Play

```sh
python3 build.py          # writes dist/index.html (single self-contained file)
open dist/index.html      # any browser with WebGL 2; play in landscape on phones
```

## What's new in the Bird Brain edition

| Feature | Details |
| --- | --- |
| **Obstacles** | Apple trees and little grain silos stand between the bounce pads. Hit a trunk or silo low and you bonk, get dizzy and tumble down. Brushing a tree's leafy top only slows you and pops you up. |
| **Farm Shop** | 18 hand-drawn items in 5 tabs (LAUNCH, FLIGHT, GEAR, BOOSTS, STYLE). Gear goes in 4 slots (head, back, feet, style) and is drawn on the chicken in the shop and in flight. Tap a slot to take an item off. |
| **Items** | Launch: Super Slingshot, Hot Chili (one-shot super launch), Lucky Horseshoe (+coins). Flight: Big Wings, Aviator Goggles, Party Balloon, Propeller Cap. Gear: Bucket Helmet, Roller Skates, Spring Boots. Boosts: Bean Burrito, Coin Magnet, Bottle Rocket, Butter-Churn Jetpack. Style: moustache, bow tie, hero cape, gold chain. |
| **Levels** | XP from every flight (distance, coins, eggs). Levelling up pays coins and unlocks better items. |
| **Missions** | 18 goals, 3 active at a time, shown on the title screen. |
| **HUD** | Speed (km/h) and height, level badge with XP bar. |
| **Fart boost** | Tap the FART button (or `Q`) for a burst forward and up. Charges per flight = Burrito level. |
| **Bottle Rocket** | Hold the rocket button (or `R` / `Shift`) to burn fuel and climb. |
| **Missions** | 14 goals with coin rewards ("Bonk into a tree", "Use a fart boost", "Fly 1000 m"...). |
| **Silly feedback** | Crash quips ("WHO PUT A TREE THERE?", "SILO SMOOCH!"), dizzy stars, procedural fart/bonk/whoosh sounds. |

## Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Aim and launch | Drag back, release | `Space` |
| Flap / glide | Tap / hold anywhere | `Space` |
| Dive | DIVE button | `↓` / `S` |
| Egg dash | DASH button (after grabbing an egg) | `B` |
| Fart boost | FART button | `Q` |
| Rocket | Hold rocket button | hold `R` / `Shift` |
| Pause | Pause button | `Esc` / `P` |

## Project layout

- `src/engine.js` — bundled three.js renderer (unchanged from the original build)
- `src/game.js` — game rules, drawing and HUD (this is where gameplay lives)
- `src/boot.js` — rendering setup, input, audio and save data
- `src/shell.html` — page shell; `assets/` — meshes, textures, sounds, font
- `build.py` — inlines everything into `dist/index.html`

Append `#qa` to the URL to expose `window.test` for automated checks.
