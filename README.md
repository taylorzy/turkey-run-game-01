# Operation: No Dinner

[![Competition](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Rank](https://make.fun/badge/turkey-run-game-01/taylorzy/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Reward](https://make.fun/badge/turkey-run-game-01/taylorzy/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

**One turkey. One farm. No intention of becoming dinner.**

A handcrafted, single-map stealth puzzle adventure on a late-autumn Thanksgiving farm. Carry real objects, peck rope fastenings, push crates, and use gobbles to lead the farmer away. Every solved mechanism changes the same farm permanently for the rest of the escape.

Run from the repository root with Node 22.

```cmd
node serve.ts
```

Open http://127.0.0.1:8080 in desktop Chrome. The game loads from local static files and needs no build step. Any local static server rooted at `game` also works.

- Enter or **Enter the Farm** starts. WASD / arrow keys walk; clicking the ground walks around obstacles.
- Space picks up or drops one nearby object. Carrying slows you down; heavy objects slow you further.
- E pecks rope or pushes a nearby crate. G gobbles, attracting the farmer to that location, with a five-second cooldown.
- The **Carry**, **Peck**, and **Gobble** buttons offer the same actions with the mouse.
- Sage patches hide you. Fences and hay block sight. The farmer's lantern cone, suspicion bar, and question/exclamation marks show his intent.
- Z, the **Inspect** label, or the mouse wheel switches between overview and a closer view. M or the sound label toggles local synthesized effects.
- R restarts at any time. Enter or the ending's button restarts after capture or escape.

Three signature puzzles connect ten objectives: free and weight the coop gate; arrange a pumpkin, bucket, and pan-rack catastrophe to shake down the kitchen key; then bridge and clear a rolling-pumpkin track that drops a counterweight and lifts the exit barrier. The key lock is independent of that barrier. The nearby shed reuses the weight mechanism with a different object. Explore in either order where the physical prerequisites allow it.

The glowing oven floor is dangerous while hot; the moving carving blade is always dangerous on contact. Taking an upper route avoids both. The farmer patrols, investigates sound, pursues on confirmed sight, searches after losing you, and resumes patrol. Capture ends the attempt immediately. Puzzle objects can be dropped and recovered; a restart restores everything.

The art is original procedural Canvas illustration: layered autumn trees, wood grain, straw, harvest props, expressive animated characters, falling leaves, warm lighting, and animated mechanisms. Phaser 3.90.0 supplies the scene, input, timing, and desktop scaling. All assets and audio remain local. No installation, network, mobile controls, or paid services are required.

`game/src/farm.js` owns movement, pathfinding, stealth, hazards and persistent puzzles. `storybook.js` contains the approved A2 drawing primitives and cached scenery. `art.js` paints state-driven objects, animated characters and the cream interface. `audio.js` synthesizes effects. `stage.js` connects Phaser input and rendering. `main.ts` packages the exact game and four unedited browser screenshots, then calls the unchanged official dossier builder. Node 22 is required only for the local server and competition packaging; the game itself runs in desktop Chrome.

V3 visually remasters V2 using the approved Vibrant Golden Autumn Storybook direction: organic maple-red, burnt-orange and golden foliage, olive grass, natural path margins, clustered fallen leaves, layered timber and roofs, contact shadows, vivid characters, and matching parchment title/HUD/endings. V2 simulation, controls, map, collision, puzzle prerequisites and farmer behavior are unchanged. Static scenery is drawn once; only actors, mechanisms, drifting leaves, smoke and subtle water glints animate. V2 replaces the earlier runner concept. The accepted V1 commit remains in this repository's history. The V2 build was checked with a full input-driven browser escape, focused hazard/stealth scenarios, deterministic object recovery tests, multiple desktop sizes, and repeatable packaging. A practiced route is short; discovery time depends on the player. There is no save system or procedural level generation.

Game code, procedural artwork, and synthesized sounds are licensed under MIT. Phaser 3.90.0 is included with its upstream license at `game/vendor/PHASER-LICENSE.md`. The unchanged competition dossier library and local server are from the Make.fun starter kit.
