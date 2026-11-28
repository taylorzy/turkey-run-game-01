# Gravy Break

[![Competition](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Rank](https://make.fun/badge/turkey-run-game-01/taylorzy/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Reward](https://make.fun/badge/turkey-run-game-01/taylorzy/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

A Thanksgiving chase through the Pumpkin Yard, Carving Room, and River Gate. Reach the river with at least one feather.

Run from the repository root with Node 22.

```cmd
node serve.ts
```

Open http://127.0.0.1:8080 in desktop Chrome. The game loads from local static files and needs no build step. Any local static server rooted at `game` also works.

- Press Enter or click Start Run.
- Move with Up and Down, W and S, or click a lane.
- Press Space or click your current lane to jump. Jump hay and carving knives. Change lanes for ovens.
- Pick up cranberries and clear carving knives for points. Each hit costs a feather and lets the farmer close in.
- Press R to restart, or press Enter or click Run Again after a run. Press M to toggle sound.

Game code, procedural artwork, and synthesized sounds are licensed under MIT. Phaser 3.90.0 is included with its upstream license at `game/vendor/PHASER-LICENSE.md`. The competition dossier library and local server are from the Make.fun starter kit.
