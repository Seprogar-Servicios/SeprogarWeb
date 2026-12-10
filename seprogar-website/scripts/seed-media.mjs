/**
 * Sube fotos al bucket Storage `catalogo`.
 * Preferí el catálogo completo: node scripts/seed-catalogo-promocion.mjs
 *
 * Uso: node scripts/seed-media.mjs
 */
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = resolve(__dirname, 'seed-catalogo-promocion.mjs');

console.log('Delegando a seed-catalogo-promocion.mjs…');
const result = spawnSync(process.execPath, [target], {
  stdio: 'inherit',
  env: process.env,
});
process.exit(result.status ?? 1);
