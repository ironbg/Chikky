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

## Classic rules (current)

The game now runs with only the original design's systems: 18 items (Gear, Boosts, Track) with the original unlock levels and prices, 4 slots (head, back, feet, tail), 7 lives, 15 levels and the 15 trials. Worlds, gems, daily rewards, gifts, the Weekly Cup, sets, the bag and missions are switched off in `src/items.js` (block "Classic rules"); the code for them is still there.

## What's new in the Bird Brain edition

| Feature | Details |
| --- | --- |
| **Obstacles** | Apple trees and little grain silos stand between the bounce pads. Hit a trunk or silo low and you bonk, get dizzy and tumble down. Brushing a tree's leafy top only slows you and pops you up. |
| **Farm Shop** | 118 hand-drawn items in 5 tabs (LAUNCH, FLIGHT, GEAR, BOOSTS, STYLE), 6 per page. Gear goes in 5 slots (head, face, neck, back, feet) and is drawn on the chicken. Consumables go in a 3-slot bag and one of each is used per flight. Rare items cost gems. Item data lives in `src/items.js`, art in `src/art.js` and `src/art2.js`. |
| **Sets** | 6 sets (Pirate, Party, Super, Steam, Winter, Royal). Wear all 3 pieces for a bonus. |
| **Worlds** | Farm, City, Winter, Beach, Steamworks and Space, unlocked by level. Each has its own sky, colours, obstacles and coin bonus (Space has low gravity). |
| **Obstacles** | Trees, silos, combines, trash cans, hydrants, snowmen, sandcastles, cogs, pipes, flocks of birds, asteroids and UFOs. Trampolines, beach balls and steam vents throw you up. |
| **Gems, hearts, gifts** | Gems from pickups, missions, level-ups and the cup. 5 hearts, one per flight, one back every 8 minutes (or refill for 5 gems). Gift boxes give coins, gems, boosts or hearts. |
| **Daily rewards** | 7-day login calendar. |
| **Weekly Cup** | Local weekly leaderboard against 9 farm bots; top places pay gems and gifts. |
| **Levels** | XP from every flight. Each level pays coins, 2 gems and a gift and unlocks items and worlds. |
| **Missions** | 33 goals, 3 active at a time. |
| **Flick to kick** | Besides pulling back, you can flick forward from the chicken: the swipe speed and direction set the launch. |
| **Ground hazards** | Banana peels make you slide far, manholes end the flight on the spot, golden super pads throw you high. Dynamite gives a one-shot BLAST button. |
| **Tail slot** | Pants worn on the tail: Cracker Pants (1 BLAST), Gassy Pants (3 farts), Turbo Pants (5 stronger farts). |
| **Helmets** | Hard Hat and Steel Helmet absorb 5 and 7 crashes per flight; the Beanie Copter cuts gravity by about 29%. |
| **TRACK tab** | Buy route helpers that add banana peels, steam geysers, whirlwinds (lift you up) and super pads to every world. |
| **Trials** | 15 tiered goals (5 each for height, speed and distance) that pay coins and gems once. |
| **Belly skid** | A fast, shallow landing skids along the ground instead of bouncing. |
| **Altitude camera** | The camera zooms out further the higher you fly. |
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
