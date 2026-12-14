// Tideglass hands in its own static game and browser captures. Node's standard library
// copies the reviewed files and builds the canonical make.fun dossier for this exact output.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
mkdirSync(destination, { recursive: true });
cpSync(join(root, 'game'), join(destination, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(destination, 'screenshots'), { recursive: true });
const dossier = buildDossier(destination, caps);
writeFileSync(join(destination, 'dossier.json'), dossier);
console.log('Tideglass dossier built: ' + dossier.byteLength + ' bytes');
