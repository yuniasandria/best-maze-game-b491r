# best-maze-game-b491r

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/yuniasandria/best-maze-game-b491r/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/yuniasandria/best-maze-game-b491r/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

Lanterndeep — a maze game built for the make.fun bounty "Make the best maze
game". Three seeded depths of recursive-backtracker maze with loop holes,
explored by lantern light that shrinks as you descend. Ember keys unseal the
labelled EXIT gate, gold vaults glow through the dark from dead-ends (+250),
time vents add +5s, and BFS wardens — red eyes visible in the darkness — cost
a heart on contact. The side map fills in as you explore; every frame shows
TIME / MOVES / KEYS / HEARTS / SCORE / VAULTS. Clear the third depth for a
win card with an S/A/B/C grade.

## Run it

```sh
node main.ts        # writes game/, screenshots/ and dossier.json to out/ (or /output in the grader)
```

Then open `game/index.html` in a desktop browser. WASD / arrow keys walk,
clicking a corridor pathfinds to it, R restarts. Add `?shot=1` … `?shot=4`
to view the deterministic auto-walked states used for the screenshots.

---

<sub>Entered on [make.fun](https://make.fun) for the best-maze-game bounty.</sub>
