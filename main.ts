// Lanterndeep entrypoint (Node 22, program/v1).
// The grader runs this file with the repository read-only and an empty
// writable /output; it must write game/, screenshots/ and dossier.json
// there, byte-identical across two runs. Locally (no /output) it writes
// ./out next to this file instead. Paths are resolved from this file's
// own location, never from the working directory.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(repoDir, "out");

function copyTree(src: string, dst: string): string[] {
  const written: string[] = [];
  mkdirSync(dst, { recursive: true });
  for (const name of readdirSync(src).sort()) {
    const from = join(src, name);
    const to = join(dst, name);
    if (statSync(from).isDirectory()) {
      written.push(...copyTree(from, to));
    } else {
      // write fresh bytes (never copyFileSync: source files may be
      // read-only in the grader and the copy would inherit that mode)
      cpSync(from, to);
      written.push(to);
    }
  }
  return written;
}

const gameFiles = copyTree(join(repoDir, "game"), join(outDir, "game"));
const shotFiles = copyTree(join(repoDir, "screenshots"), join(outDir, "screenshots"));

const dossier = {
  title: "Lanterndeep — ember keys, gold vaults and wardens in the dark",
  summary:
    "A three-depth maze game. Each seeded depth is a recursive-backtracker " +
    "maze with loop holes, explored by lantern light that shrinks as you " +
    "descend while remembered corridors stay dimly visible. Ember keys " +
    "unseal a labelled EXIT gate (LOCKED to OPEN), gold vaults worth +250 " +
    "glow through the darkness from dead-ends, time vents add +5s, and " +
    "wardens pathfind to you by BFS — their red eyes visible in the dark — " +
    "costing a heart on contact. The side map fills in as you explore, " +
    "with explored percentage, and every frame carries a HUD of time, " +
    "moves, keys, hearts, score and vaults. Clearing the third depth " +
    "shows a win card with an S/A/B/C grade.",
  features: [
    "3 seeded depths (29x13, 33x15, 37x17), each its own palette",
    "Recursive-backtracker maze generation with loop holes for escapes",
    "Lantern light radius shrinking per depth over remembered corridors",
    "Ember keys unseal the labelled EXIT (LOCKED -> OPEN pill)",
    "Gold vaults in dead-ends glow through the dark, +250 each, HUD count",
    "BFS wardens with red eyes visible in darkness, -1 heart on contact",
    "Time vents +5s, minimap that fills with explored percentage",
    "Timed and counted run: TIME / MOVES / KEYS / HEARTS / SCORE / VAULTS HUD",
    "Keyboard (WASD/arrows) and click-to-pathfind mouse control",
    "Win card with GRADE S/A/B/C after the third depth",
  ],
  controls: "WASD / arrow keys to walk; click a corridor to pathfind; R restarts.",
  screenshots: shotFiles.map((f) => f.split("/").pop()).sort(),
  game_files: gameFiles.map((f) => "game/" + f.split("/game/").pop()).sort(),
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(
  "Lanterndeep: wrote " + gameFiles.length + " game file(s), " +
    shotFiles.length + " screenshot(s) and dossier.json to " + outDir,
);
