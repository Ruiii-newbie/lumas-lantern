// Luma's Lantern — the entrypoint: hand the game in.
// Copies game/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Node 22, standard library only; run twice, it writes the same bytes twice.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const REPO_DIR = new URL('.', import.meta.url).pathname;

function copyTree(name: string): void {
  const from = join(REPO_DIR, name);
  const to = join(OUTPUT_DIR, name);
  if (!existsSync(from)) throw new Error(`main.ts: no ${name}/ in the repository`);
  cpSync(from, to, { recursive: true });
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// A clean output every run, so two runs write identical bytes.
rmSync(join(OUTPUT_DIR, 'game'), { recursive: true, force: true });
rmSync(join(OUTPUT_DIR, 'screenshots'), { recursive: true, force: true });
rmSync(join(OUTPUT_DIR, 'dossier.json'), { force: true });

// The game and its screenshots are the entry; the dossier describes them.
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(OUTPUT_DIR, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);
