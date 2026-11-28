import { cpSync, mkdirSync, readdirSync, lstatSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Package the playable farm and its genuine browser captures in stable path order.
const sourceRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
if (outputRoot === sourceRoot || outputRoot.startsWith(join(sourceRoot, 'game')))
  throw new Error('Choose an output directory outside the playable source tree.');
const screenshots = readdirSync(join(sourceRoot, 'screenshots')).filter(name => !name.startsWith('.'));
if (screenshots.length < 3 || screenshots.length > 4 || screenshots.some(name => !/\.(png|jpe?g)$/i.test(name)))
  throw new Error('Package three or four genuine browser screenshots.');
function copyTree(source: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  for (const name of readdirSync(source).sort()) {
    const input = join(source, name), output = join(destination, name);
    const info = lstatSync(input);
    if (info.isSymbolicLink()) throw new Error('Deliverables must be plain files: ' + name);
    if (info.isDirectory()) copyTree(input, output);
    else if (info.isFile()) cpSync(input, output);
    else throw new Error('Unsupported deliverable: ' + name);
  }
}
for (const folder of ['game', 'screenshots']) copyTree(join(sourceRoot, folder), join(outputRoot, folder));
const limits = { text_max_bytes: 160 * 1024, screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993, game_max_bytes: 48 * 1024 * 1024, game_path_max_bytes: 1000 };
writeFileSync(join(outputRoot, 'dossier.json'), buildDossier(outputRoot, limits));
